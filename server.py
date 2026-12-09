#!/usr/bin/env python3
"""Local web server and SQLite API for the Présence attendance application."""

from __future__ import annotations

import json
import os
import re
import sqlite3
from contextlib import contextmanager
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parent
DEFAULT_DB = ROOT / "data" / "presence.sqlite3"
COLLECTIONS = (
    "departments",
    "programs",
    "modules",
    "elements",
    "teachers",
    "students",
    "groups",
    "assignments",
    "sessions",
    "absences",
    "regulations",
)


class APIError(Exception):
    def __init__(self, status: int, message: str):
        super().__init__(message)
        self.status = status


class Database:
    """Translate the browser's state shape to and from normalized SQLite tables."""

    def __init__(self, path: Path | str = DEFAULT_DB):
        self.path = Path(path)
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with self.connection() as connection:
            connection.executescript((ROOT / "schema.sql").read_text(encoding="utf-8"))

    def connect(self) -> sqlite3.Connection:
        connection = sqlite3.connect(self.path, timeout=10, isolation_level=None)
        connection.row_factory = sqlite3.Row
        connection.execute("PRAGMA foreign_keys = ON")
        connection.execute("PRAGMA busy_timeout = 10000")
        return connection

    @contextmanager
    def connection(self):
        db = self.connect()
        try:
            yield db
        finally:
            db.close()

    @staticmethod
    def _objects(rows: list[sqlite3.Row], names: tuple[str, ...]) -> list[dict[str, Any]]:
        return [{name: row[name] for name in names} for row in rows]

    def get_state(self) -> dict[str, Any]:
        with self.connection() as db:
            state = {
                "departments": self._objects(db.execute("SELECT id, name FROM departments ORDER BY rowid").fetchall(), ("id", "name")),
                "programs": self._objects(db.execute("SELECT id, name, department_id FROM programs ORDER BY rowid").fetchall(), ("id", "name", "department_id")),
                "modules": self._objects(db.execute("SELECT id, name, code, semester, program_id FROM modules ORDER BY rowid").fetchall(), ("id", "name", "code", "semester", "program_id")),
                "elements": self._objects(db.execute("SELECT id, name, module_id FROM elements ORDER BY rowid").fetchall(), ("id", "name", "module_id")),
                "teachers": self._objects(db.execute("SELECT id, first_name, last_name, email, department_id FROM teachers ORDER BY rowid").fetchall(), ("id", "first_name", "last_name", "email", "department_id")),
                "students": self._objects(db.execute("SELECT id, matricule, first_name, last_name, program_id, year FROM students ORDER BY rowid").fetchall(), ("id", "matricule", "first_name", "last_name", "program_id", "year")),
                "groups": self._objects(db.execute("SELECT id, name, type, program_id, year FROM groups_table ORDER BY rowid").fetchall(), ("id", "name", "type", "program_id", "year")),
                "assignments": self._objects(db.execute("SELECT id, teacher_id, element_id FROM assignments ORDER BY rowid").fetchall(), ("id", "teacher_id", "element_id")),
                "sessions": self._objects(db.execute("SELECT id, date, start_time, duration, element_id, group_id, teacher_id FROM sessions ORDER BY rowid").fetchall(), ("id", "date", "start_time", "duration", "element_id", "group_id", "teacher_id")),
                "absences": self._objects(db.execute("SELECT id, session_id, student_id, type FROM absences ORDER BY rowid").fetchall(), ("id", "session_id", "student_id", "type")),
                "regulations": self._objects(db.execute("SELECT id, department_id, threshold, unit FROM regulations ORDER BY rowid").fetchall(), ("id", "department_id", "threshold", "unit")),
            }
            for item in state["programs"]:
                item["departmentId"] = item.pop("department_id")
            for item in state["modules"]:
                item["programId"] = item.pop("program_id")
            for item in state["elements"]:
                item["moduleId"] = item.pop("module_id")
            for item in state["teachers"]:
                item["firstName"] = item.pop("first_name")
                item["lastName"] = item.pop("last_name")
                item["departmentId"] = item.pop("department_id")
            for item in state["students"]:
                item["firstName"] = item.pop("first_name")
                item["lastName"] = item.pop("last_name")
                item["programId"] = item.pop("program_id")
            for item in state["groups"]:
                item["programId"] = item.pop("program_id")
                item["studentIds"] = [
                    row["student_id"]
                    for row in db.execute("SELECT student_id FROM group_members WHERE group_id = ? ORDER BY rowid", (item["id"],))
                ]
            for item in state["assignments"]:
                item["teacherId"] = item.pop("teacher_id")
                item["elementId"] = item.pop("element_id")
            for item in state["sessions"]:
                item["startTime"] = item.pop("start_time")
                item["elementId"] = item.pop("element_id")
                item["groupId"] = item.pop("group_id")
                item["teacherId"] = item.pop("teacher_id")
            for item in state["absences"]:
                item["sessionId"] = item.pop("session_id")
                item["studentId"] = item.pop("student_id")
            for item in state["regulations"]:
                item["departmentId"] = item.pop("department_id")
            return {
                "data": state,
                "initialized": self._metadata(db, "initialized") == "1",
                "revision": int(self._metadata(db, "revision")),
            }

    @staticmethod
    def _metadata(db: sqlite3.Connection, key: str) -> str:
        row = db.execute("SELECT value FROM app_metadata WHERE key = ?", (key,)).fetchone()
        return row["value"] if row else "0"

    def replace_state(self, state: Any, expected_revision: Any) -> int:
        normalized = self._validate_state(state)
        try:
            with self.connection() as db:
                db.execute("BEGIN IMMEDIATE")
                current = int(self._metadata(db, "revision"))
                if expected_revision != current:
                    db.rollback()
                    raise APIError(409, "Les données ont été modifiées depuis leur chargement. Rechargez la page avant de réessayer.")
                for table in (
                    "absences", "sessions", "assignments", "group_members", "groups_table",
                    "students", "teachers", "elements", "modules", "programs", "regulations", "departments",
                ):
                    db.execute(f"DELETE FROM {table}")
                db.executemany("INSERT INTO departments (id, name) VALUES (:id, :name)", normalized["departments"])
                db.executemany("INSERT INTO programs (id, name, department_id) VALUES (:id, :name, :departmentId)", normalized["programs"])
                db.executemany(
                    "INSERT INTO modules (id, name, code, semester, program_id) VALUES (:id, :name, :code, :semester, :programId)",
                    normalized["modules"],
                )
                db.executemany("INSERT INTO elements (id, name, module_id) VALUES (:id, :name, :moduleId)", normalized["elements"])
                db.executemany(
                    "INSERT INTO teachers (id, first_name, last_name, email, department_id) VALUES (:id, :firstName, :lastName, :email, :departmentId)",
                    normalized["teachers"],
                )
                db.executemany(
                    "INSERT INTO students (id, matricule, first_name, last_name, program_id, year) VALUES (:id, :matricule, :firstName, :lastName, :programId, :year)",
                    normalized["students"],
                )
                db.executemany(
                    "INSERT INTO groups_table (id, name, type, program_id, year) VALUES (:id, :name, :type, :programId, :year)",
                    normalized["groups"],
                )
                for group in normalized["groups"]:
                    db.executemany(
                        "INSERT INTO group_members (group_id, student_id) VALUES (?, ?)",
                        [(group["id"], student_id) for student_id in group["studentIds"]],
                    )
                db.executemany(
                    "INSERT INTO assignments (id, teacher_id, element_id) VALUES (:id, :teacherId, :elementId)",
                    normalized["assignments"],
                )
                db.executemany(
                    """INSERT INTO sessions
                    (id, date, start_time, duration, element_id, group_id, teacher_id)
                    VALUES (:id, :date, :startTime, :duration, :elementId, :groupId, :teacherId)""",
                    normalized["sessions"],
                )
                db.executemany(
                    "INSERT INTO absences (id, session_id, student_id, type) VALUES (:id, :sessionId, :studentId, :type)",
                    normalized["absences"],
                )
                db.executemany(
                    "INSERT INTO regulations (id, department_id, threshold, unit) VALUES (:id, :departmentId, :threshold, :unit)",
                    normalized["regulations"],
                )
                new_revision = current + 1
                db.execute("UPDATE app_metadata SET value = '1' WHERE key = 'initialized'")
                db.execute("UPDATE app_metadata SET value = ? WHERE key = 'revision'", (str(new_revision),))
                db.commit()
                return new_revision
        except sqlite3.IntegrityError as error:
            raise APIError(400, f"Données incohérentes : {error}. Aucune modification n'a été enregistrée.") from error

    @staticmethod
    def _validate_state(state: Any) -> dict[str, list[dict[str, Any]]]:
        if not isinstance(state, dict):
            raise APIError(400, "Le corps doit contenir un objet data.")
        normalized: dict[str, list[dict[str, Any]]] = {}
        for collection in COLLECTIONS:
            items = state.get(collection)
            if not isinstance(items, list):
                raise APIError(400, f"La collection « {collection} » doit être une liste.")
            if len(items) > 100_000:
                raise APIError(413, f"La collection « {collection} » dépasse la limite autorisée.")
            if not all(isinstance(item, dict) for item in items):
                raise APIError(400, f"Chaque élément de « {collection} » doit être un objet.")
            normalized[collection] = items

        departments = {item.get("id"): item for item in normalized["departments"]}
        programs = {item.get("id"): item for item in normalized["programs"]}
        modules = {item.get("id"): item for item in normalized["modules"]}
        elements = {item.get("id"): item for item in normalized["elements"]}
        students = {item.get("id"): item for item in normalized["students"]}
        groups = {item.get("id"): item for item in normalized["groups"]}
        teachers = {item.get("id"): item for item in normalized["teachers"]}
        memberships: set[tuple[str, str]] = set()
        group_types: set[tuple[str, str, str]] = set()
        for group in normalized["groups"]:
            group_type = group.get("type")
            if group_type not in ("TD", "TP"):
                raise APIError(400, "Le type d'un groupe doit être TD ou TP.")
            group_year = group.get("year")
            if not isinstance(group_year, str):
                raise APIError(400, "L'année universitaire du groupe est invalide.")
            year_match = re.fullmatch(r"(\d{4})-(\d{4})", group_year)
            if not year_match or int(year_match.group(2)) != int(year_match.group(1)) + 1:
                raise APIError(400, "L'année universitaire du groupe doit avoir le format AAAA-AAAA.")
            student_ids = group.get("studentIds")
            if not isinstance(student_ids, list) or not all(isinstance(value, str) for value in student_ids):
                raise APIError(400, "Chaque groupe doit contenir une liste studentIds valide.")
            if len(student_ids) != len(set(student_ids)):
                raise APIError(400, "Un étudiant ne peut apparaître qu'une fois dans un groupe.")
            group_program = group.get("programId")
            program = programs.get(group_program)
            if not program or not departments.get(program.get("departmentId")):
                raise APIError(400, "La filière du groupe doit appartenir à un département existant.")
            for student_id in student_ids:
                student = students.get(student_id)
                if student and student.get("programId") != group_program:
                    raise APIError(400, "Les étudiants d'un groupe doivent appartenir à sa filière.")
                if student and student.get("year") != group_year:
                    raise APIError(400, "Tous les étudiants d'un groupe doivent appartenir à la même année universitaire.")
                memberships.add((group.get("id"), student_id))
            for student_id in student_ids:
                key = (student_id, group.get("type"), group.get("year"))
                if key in group_types:
                    raise APIError(400, "Un étudiant ne peut avoir qu'un groupe TD et un groupe TP par année.")
                group_types.add(key)

        assignments = {(item.get("teacherId"), item.get("elementId")) for item in normalized["assignments"]}
        for session in normalized["sessions"]:
            group = groups.get(session.get("groupId"))
            element = elements.get(session.get("elementId"))
            module = modules.get(element.get("moduleId")) if element else None
            if group and module and group.get("programId") != module.get("programId"):
                raise APIError(400, "Le groupe d'une séance doit appartenir à la filière de son module.")
            if normalized["assignments"] and (session.get("teacherId"), session.get("elementId")) not in assignments:
                raise APIError(400, "L'enseignant d'une séance doit être affecté à son élément de module.")
            teacher = teachers.get(session.get("teacherId"))
            department = teacher.get("departmentId") if teacher else None
            program = programs.get(module.get("programId")) if module else None
            if department and program and department != program.get("departmentId"):
                raise APIError(400, "L'enseignant d'une séance doit appartenir au département du module.")
        sessions = {item.get("id"): item for item in normalized["sessions"]}
        for absence in normalized["absences"]:
            session = sessions.get(absence.get("sessionId"))
            if session and (session.get("groupId"), absence.get("studentId")) not in memberships:
                raise APIError(400, "Une absence ne peut concerner qu'un étudiant du groupe de la séance.")
        return normalized


class PresenceHandler(SimpleHTTPRequestHandler):
    database: Database
    max_body_size = 10 * 1024 * 1024

    def log_message(self, fmt: str, *args: Any) -> None:
        print(f"[{self.log_date_time_string()}] {self.address_string()} {fmt % args}")

    def send_json(self, status: int, payload: dict[str, Any]) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        path = urlsplit(self.path).path
        if path == "/api/health":
            self.send_json(200, {"status": "ok", "database": "sqlite"})
        elif path == "/api/state":
            self.send_json(200, self.database.get_state())
        elif path.startswith("/api/"):
            self.send_json(404, {"error": "Route API introuvable."})
        else:
            super().do_GET()

    def do_PUT(self) -> None:
        if urlsplit(self.path).path != "/api/state":
            self.send_json(404, {"error": "Route API introuvable."})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length <= 0:
                raise APIError(400, "Le corps de la requête est vide.")
            if length > self.max_body_size:
                raise APIError(413, "La requête dépasse la taille maximale de 10 Mo.")
            try:
                payload = json.loads(self.rfile.read(length))
            except (json.JSONDecodeError, UnicodeDecodeError) as error:
                raise APIError(400, "Le corps doit être un JSON valide.") from error
            if not isinstance(payload, dict) or "revision" not in payload or "data" not in payload:
                raise APIError(400, "Le JSON doit contenir les champs revision et data.")
            revision = payload["revision"]
            if not isinstance(revision, int) or isinstance(revision, bool) or revision < 0:
                raise APIError(400, "La révision doit être un entier positif.")
            new_revision = self.database.replace_state(payload["data"], revision)
            self.send_json(200, {"ok": True, "revision": new_revision})
        except APIError as error:
            self.send_json(error.status, {"error": str(error)})
        except (BrokenPipeError, ConnectionResetError):
            return
        except Exception as error:
            print(f"Erreur API inattendue : {error}")
            self.send_json(500, {"error": "Erreur interne du serveur."})

    def do_POST(self) -> None:
        if urlsplit(self.path).path.startswith("/api/"):
            self.send_json(405, {"error": "Méthode non autorisée."})
            return
        self.send_error(405)

    def translate_path(self, path: str) -> str:
        self.directory = str(ROOT)
        translated = Path(super().translate_path(path)).resolve()
        private_directory = (ROOT / "data").resolve()
        if translated == private_directory or private_directory in translated.parents:
            return str(ROOT / "__private_data_not_found__")
        return str(translated)


def _configured_port() -> int:
    return int(os.environ.get("PRESENCE_PORT", os.environ.get("PORT", "8000")))


def main() -> None:
    host = os.environ.get("PRESENCE_HOST", "127.0.0.1")
    port = _configured_port()
    database_path = Path(os.environ.get("PRESENCE_DB", str(DEFAULT_DB)))
    PresenceHandler.database = Database(database_path)
    server = ThreadingHTTPServer((host, port), PresenceHandler)
    print(f"Présence démarré : http://{host}:{port}")
    print(f"Base SQLite : {database_path}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nArrêt du serveur.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
