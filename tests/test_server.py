import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from server import APIError, Database, _configured_port


class ServerConfigTests(unittest.TestCase):
    def test_platform_port_is_used_unless_legacy_setting_is_set(self):
        with patch.dict(os.environ, {"PORT": "9123"}, clear=True):
            self.assertEqual(_configured_port(), 9123)

        with patch.dict(os.environ, {"PORT": "9123", "PRESENCE_PORT": "8123"}, clear=True):
            self.assertEqual(_configured_port(), 8123)


class DatabaseTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.database = Database(Path(self.temp_dir.name) / "test.sqlite3")

    def tearDown(self):
        self.temp_dir.cleanup()

    def test_round_trip_normalizes_and_reconstructs_relations(self):
        state = {
            "departments": [{"id": "d1", "name": "Sciences"}],
            "programs": [{"id": "p1", "name": "Informatique", "departmentId": "d1"}],
            "modules": [{"id": "m1", "name": "Web", "code": "INF1", "semester": "S1", "programId": "p1"}],
            "elements": [{"id": "e1", "name": "HTML", "moduleId": "m1"}],
            "teachers": [{"id": "t1", "firstName": "Nadia", "lastName": "Test", "email": "", "departmentId": "d1"}],
            "students": [{"id": "s1", "matricule": "E1", "firstName": "Amine", "lastName": "Test", "programId": "p1", "year": "2026-2027"}],
            "groups": [{"id": "g1", "name": "TD 1", "type": "TD", "programId": "p1", "year": "2026-2027", "studentIds": ["s1"]}],
            "assignments": [{"id": "a1", "teacherId": "t1", "elementId": "e1"}],
            "sessions": [{"id": "se1", "date": "2026-12-01", "startTime": "08:30", "duration": 90, "elementId": "e1", "groupId": "g1", "teacherId": "t1"}],
            "absences": [{"id": "ab1", "sessionId": "se1", "studentId": "s1", "type": "JUSTIFIEE"}],
            "regulations": [{"id": "r1", "departmentId": "d1", "threshold": 5, "unit": "SEANCES"}],
        }

        self.assertEqual(self.database.replace_state(state, 0), 1)
        result = self.database.get_state()

        self.assertTrue(result["initialized"])
        self.assertEqual(result["revision"], 1)
        self.assertEqual(result["data"], state)

    def test_invalid_foreign_key_rolls_back_every_table(self):
        state = {
            "departments": [{"id": "d1", "name": "Sciences"}],
            "programs": [{"id": "p1", "name": "Informatique", "departmentId": "missing"}],
            "modules": [], "elements": [], "teachers": [], "students": [], "groups": [],
            "assignments": [], "sessions": [], "absences": [], "regulations": [],
        }

        with self.assertRaises(APIError):
            self.database.replace_state(state, 0)

        result = self.database.get_state()
        self.assertEqual(result["data"]["departments"], [])
        self.assertEqual(result["revision"], 0)
        self.assertFalse(result["initialized"])

    def test_stale_revision_is_rejected(self):
        empty_state = {collection: [] for collection in (
            "departments", "programs", "modules", "elements", "teachers", "students",
            "groups", "assignments", "sessions", "absences", "regulations",
        )}
        self.assertEqual(self.database.replace_state(empty_state, 0), 1)

        with self.assertRaisesRegex(APIError, "modifiées"):
            self.database.replace_state(empty_state, 0)

        self.assertEqual(self.database.get_state()["revision"], 1)

    def test_group_rejects_students_from_another_department_or_year(self):
        base_state = {
            "departments": [{"id": "d1", "name": "Sciences"}, {"id": "d2", "name": "Économie"}],
            "programs": [
                {"id": "p1", "name": "Informatique", "departmentId": "d1"},
                {"id": "p2", "name": "Gestion", "departmentId": "d2"},
            ],
            "modules": [], "elements": [],
            "teachers": [],
            "students": [
                {"id": "s1", "matricule": "E1", "firstName": "Amine", "lastName": "Test", "programId": "p1", "year": "2026-2027"},
                {"id": "s2", "matricule": "E2", "firstName": "Sara", "lastName": "Test", "programId": "p2", "year": "2026-2027"},
            ],
            "groups": [{"id": "g1", "name": "TD 1", "type": "TD", "programId": "p1", "year": "2026-2027", "studentIds": ["s1", "s2"]}],
            "assignments": [], "sessions": [], "absences": [], "regulations": [],
        }

        with self.assertRaisesRegex(APIError, "département|filière"):
            self.database.replace_state(base_state, 0)

        base_state["groups"][0]["studentIds"] = ["s1"]
        base_state["students"][0]["year"] = "2025-2026"
        base_state["groups"][0]["year"] = "2026-2027"
        with self.assertRaisesRegex(APIError, "même année universitaire"):
            self.database.replace_state(base_state, 0)

    def test_absence_must_belong_to_student_in_session_group(self):
        state = {
            "departments": [{"id": "d1", "name": "Sciences"}],
            "programs": [{"id": "p1", "name": "Informatique", "departmentId": "d1"}],
            "modules": [{"id": "m1", "name": "Web", "code": "INF1", "semester": "S1", "programId": "p1"}],
            "elements": [{"id": "e1", "name": "HTML", "moduleId": "m1"}],
            "teachers": [{"id": "t1", "firstName": "Nadia", "lastName": "Test", "email": "", "departmentId": "d1"}],
            "students": [{"id": "s1", "matricule": "E1", "firstName": "Amine", "lastName": "Test", "programId": "p1", "year": "2026-2027"}],
            "groups": [{"id": "g1", "name": "TD 1", "type": "TD", "programId": "p1", "year": "2026-2027", "studentIds": []}],
            "assignments": [],
            "sessions": [{"id": "se1", "date": "2026-12-01", "startTime": "08:30", "duration": 90, "elementId": "e1", "groupId": "g1", "teacherId": "t1"}],
            "absences": [{"id": "ab1", "sessionId": "se1", "studentId": "s1", "type": "JUSTIFIEE"}],
            "regulations": [],
        }

        with self.assertRaisesRegex(APIError, "étudiant du groupe"):
            self.database.replace_state(state, 0)

        self.assertEqual(self.database.get_state()["revision"], 0)


if __name__ == "__main__":
    unittest.main()
