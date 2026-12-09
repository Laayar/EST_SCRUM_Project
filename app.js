const MONTHS = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];
const pages = [
  { id: "dashboard", label: "Vue d'ensemble", icon: "⌂" },
  { section: "ADMINISTRATION" },
  { id: "departements", label: "Départements", icon: "▦" },
  { id: "filieres", label: "Filières", icon: "⌘" },
  { id: "modules", label: "Modules & éléments", icon: "▤" },
  { id: "enseignants", label: "Enseignants", icon: "♙" },
  { id: "etudiants", label: "Étudiants", icon: "♧" },
  { section: "SUIVI PÉDAGOGIQUE" },
  { id: "groupes", label: "Groupes TD / TP", icon: "◫" },
  { id: "seances", label: "Séances", icon: "◷" },
  { id: "absences", label: "Absences", icon: "◉" },
  { id: "rapports", label: "États & rapports", icon: "▥" },
  { id: "reglements", label: "Règlements", icon: "⚑" }
];

const initialData = {
  departments: [
    { id: "d1", name: "Sciences et Technologies" },
    { id: "d2", name: "Sciences Économiques" }
  ],
  programs: [
    { id: "p1", name: "Informatique", departmentId: "d1" },
    { id: "p2", name: "Génie électrique", departmentId: "d1" },
    { id: "p3", name: "Gestion", departmentId: "d2" }
  ],
  modules: [
    { id: "m1", name: "Développement Web", code: "INF301", semester: "S5", programId: "p1" },
    { id: "m2", name: "Bases de données", code: "INF302", semester: "S5", programId: "p1" },
    { id: "m3", name: "Réseaux informatiques", code: "INF303", semester: "S5", programId: "p1" }
  ],
  elements: [
    { id: "e1", name: "Programmation JavaScript", moduleId: "m1" },
    { id: "e2", name: "Développement Front-end", moduleId: "m1" },
    { id: "e3", name: "Modélisation et SQL", moduleId: "m2" },
    { id: "e4", name: "Réseaux locaux", moduleId: "m3" }
  ],
  teachers: [
    { id: "t1", firstName: "Nadia", lastName: "Bennani", email: "n.bennani@universite.ma", departmentId: "d1" },
    { id: "t2", firstName: "Youssef", lastName: "El Amrani", email: "y.elamrani@universite.ma", departmentId: "d1" },
    { id: "t3", firstName: "Salma", lastName: "Idrissi", email: "s.idrissi@universite.ma", departmentId: "d2" }
  ],
  students: [
    { id: "s1", matricule: "E2024001", firstName: "Amine", lastName: "Alaoui", programId: "p1", year: "2026-2027" },
    { id: "s2", matricule: "E2024002", firstName: "Sara", lastName: "Berrada", programId: "p1", year: "2026-2027" },
    { id: "s3", matricule: "E2024003", firstName: "Mehdi", lastName: "Chakir", programId: "p1", year: "2026-2027" },
    { id: "s4", matricule: "E2024004", firstName: "Lina", lastName: "Dahbi", programId: "p1", year: "2026-2027" },
    { id: "s5", matricule: "E2024005", firstName: "Omar", lastName: "Fassi", programId: "p1", year: "2026-2027" },
    { id: "s6", matricule: "E2024006", firstName: "Aya", lastName: "Ghazali", programId: "p1", year: "2026-2027" },
    { id: "s7", matricule: "E2024007", firstName: "Adam", lastName: "Haddad", programId: "p1", year: "2026-2027" },
    { id: "s8", matricule: "E2024008", firstName: "Meryem", lastName: "Jabri", programId: "p1", year: "2026-2027" }
  ],
  groups: [
    { id: "g1", name: "TD 1", type: "TD", programId: "p1", year: "2026-2027", studentIds: ["s1", "s2", "s3", "s4"] },
    { id: "g2", name: "TD 2", type: "TD", programId: "p1", year: "2026-2027", studentIds: ["s5", "s6", "s7", "s8"] },
    { id: "g3", name: "TP 1", type: "TP", programId: "p1", year: "2026-2027", studentIds: ["s1", "s2", "s5", "s6"] }
  ],
  assignments: [
    { id: "a1", teacherId: "t1", elementId: "e1" },
    { id: "a2", teacherId: "t2", elementId: "e2" },
    { id: "a3", teacherId: "t1", elementId: "e3" }
  ],
  sessions: [
    { id: "se1", date: daysAgo(1), startTime: "08:30", duration: 120, elementId: "e1", groupId: "g1", teacherId: "t1" },
    { id: "se2", date: daysAgo(3), startTime: "10:30", duration: 90, elementId: "e2", groupId: "g3", teacherId: "t2" },
    { id: "se3", date: daysAgo(8), startTime: "14:00", duration: 120, elementId: "e3", groupId: "g1", teacherId: "t1" },
    { id: "se4", date: daysAgo(17), startTime: "08:30", duration: 90, elementId: "e1", groupId: "g2", teacherId: "t1" }
  ],
  absences: [
    { id: "ab1", sessionId: "se1", studentId: "s3", type: "NON_JUSTIFIEE" },
    { id: "ab2", sessionId: "se1", studentId: "s4", type: "JUSTIFIEE" },
    { id: "ab3", sessionId: "se2", studentId: "s5", type: "NON_JUSTIFIEE" },
    { id: "ab4", sessionId: "se3", studentId: "s2", type: "NON_JUSTIFIEE" },
    { id: "ab5", sessionId: "se4", studentId: "s7", type: "JUSTIFIEE" }
  ],
  regulations: [
    { id: "r1", departmentId: "d1", threshold: 5, unit: "SEANCES" },
    { id: "r2", departmentId: "d2", threshold: 8, unit: "SEANCES" }
  ]
};

function daysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
}

let data = structuredClone(initialData);
let serverRevision = 0;
let serverReady = false;
let writeBlocked = false;
let saveQueue = Promise.resolve();
let activePage = "dashboard";
let dialogContext = null;
let toastTimer;
const pageContent = document.getElementById("page-content");
const dialog = document.getElementById("edit-dialog");
const form = document.getElementById("edit-form");

function persist() {
  if (!serverReady || writeBlocked) {
    showToast("Enregistrement bloqué. Rechargez la page pour vous reconnecter.");
    return false;
  }
  const snapshot = JSON.stringify(data);
  setStorageStatus("Enregistrement en cours…", false);
  saveQueue = saveQueue.catch(() => {}).then(async () => {
    if (writeBlocked) return;
    try {
      const response = await fetch("/api/state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ revision: serverRevision, data: JSON.parse(snapshot) })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "La sauvegarde a échoué.");
      serverRevision = result.revision;
      setStorageStatus("Base de données synchronisée", true);
    } catch (error) {
      writeBlocked = true;
      setStorageStatus("Erreur de synchronisation", false);
      console.error("Échec de la sauvegarde côté serveur.", error);
      showToast(error.message || "Impossible d'enregistrer les données sur le serveur.");
    }
  });
  return true;
}

function setStorageStatus(message, success) {
  const status = document.getElementById("storage-label");
  if (status) status.textContent = message;
  const pulse = document.querySelector(".status-pulse");
  if (pulse) pulse.style.background = success ? "#53c38f" : "#e5a84d";
}

function uid(prefix) {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function byId(collection, id) {
  return data[collection].find(item => item.id === id);
}

function label(collection, id, prop = "name") {
  const item = byId(collection, id);
  return item ? item[prop] : "—";
}

function fullName(person) {
  return person ? `${person.firstName} ${person.lastName}` : "—";
}

function departmentForProgram(programId) {
  const program = byId("programs", programId);
  return program ? program.departmentId : "";
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(`${value}T00:00:00`);
  return date.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
}

function buildNavigation() {
  const nav = document.getElementById("navigation");
  nav.innerHTML = pages.map(item => item.section
    ? `<div class="nav-section">${esc(item.section)}</div>`
    : `<button class="nav-item ${activePage === item.id ? "active" : ""}" data-page="${item.id}"><span class="nav-icon">${item.icon}</span>${esc(item.label)}</button>`
  ).join("");
  nav.querySelectorAll("[data-page]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.page)));
}

function navigate(page) {
  activePage = page;
  buildNavigation();
  document.getElementById("current-crumb").textContent = pages.find(item => item.id === page)?.label || "Gestion";
  renderPage();
}

function pageHeading(title, subtitle, actions = "") {
  return `<div class="page-heading"><div><p class="eyebrow">ESPACE DE GESTION</p><h1>${esc(title)}</h1><p class="page-subtitle">${esc(subtitle)}</p></div><div class="heading-actions">${actions}</div></div>`;
}

function statCard(title, value, foot, icon, color) {
  return `<div class="stat-card stat-${color}"><div class="stat-top"><span>${esc(title)}</span><span class="stat-icon">${icon}</span></div><strong class="stat-value">${esc(value)}</strong><small class="stat-foot">${esc(foot)}</small></div>`;
}

function renderPage() {
  const renderers = {
    dashboard: renderDashboard,
    departements: () => renderEntityPage("departments"),
    filieres: () => renderEntityPage("programs"),
    modules: renderModules,
    enseignants: renderTeachers,
    etudiants: renderStudents,
    groupes: renderGroups,
    seances: renderSessions,
    absences: renderAbsences,
    rapports: renderReports,
    reglements: () => renderEntityPage("regulations")
  };
  (renderers[activePage] || renderDashboard)();
}

function renderDashboard() {
  const thisMonth = new Date().toISOString().slice(0, 7);
  const monthAbsences = data.absences.filter(item => {
    const session = byId("sessions", item.sessionId);
    return session?.date.slice(0, 7) === thisMonth;
  });
  const monthNonJustified = monthAbsences.filter(item => item.type === "NON_JUSTIFIEE").length;
  const recent = [...data.sessions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const chart = renderChart();
  pageContent.innerHTML = `
    ${pageHeading("Vue d'ensemble", "Suivez l'activité pédagogique et les absences de votre établissement.")}
    <div class="stats-grid">
      ${statCard("Étudiants inscrits", data.students.length, "Toutes filières confondues", "♧", "blue")}
      ${statCard("Séances enregistrées", data.sessions.length, "Année universitaire en cours", "◷", "green")}
      ${statCard("Absences ce mois", monthAbsences.length, `${monthNonJustified} non justifiée${monthNonJustified > 1 ? "s" : ""}`, "◉", "orange")}
      ${statCard("Enseignants", data.teachers.length, "Rattachés aux départements", "♙", "red")}
    </div>
    <div class="dashboard-grid">
      <section class="panel"><div class="panel-heading"><div><h2>Évolution des absences</h2><p>Absences enregistrées sur les 6 derniers mois</p></div><span class="badge badge-blue">Cette année</span></div>${chart}<div class="legend"><span><i></i>Non justifiées</span><span><i class="legend-secondary"></i>Justifiées</span></div></section>
      <section class="panel"><div class="panel-heading"><div><h2>Accès rapides</h2><p>Les actions les plus utilisées</p></div></div><div class="quick-list">
        ${quickAction("◉", "Saisir des absences", "Choisir une séance et son groupe", "seances")}
        ${quickAction("♧", "Importer des étudiants", "Ajouter une liste depuis Excel ou CSV", "etudiants")}
        ${quickAction("▥", "Consulter les états", "Suivre les seuils et les absences", "rapports")}
      </div></section>
    </div>
    <div class="welcome-card"><div><h3>Bienvenue dans votre espace de suivi</h3><p>${data.programs.length} filières · ${data.modules.length} modules · ${data.groups.length} groupes actifs</p></div><span class="welcome-badge">ANNÉE ${esc(currentAcademicYear())}</span></div>
    <h2 class="section-title">Dernières séances</h2>
    <div class="table-card">${renderTable(["DATE", "ÉLÉMENT DE MODULE", "GROUPE", "ENSEIGNANT", "ABSENCES"], recent.map(session => {
      const count = data.absences.filter(item => item.sessionId === session.id).length;
      return [formatDate(session.date), label("elements", session.elementId), label("groups", session.groupId), fullName(byId("teachers", session.teacherId)), `${count} étudiant${count === 1 ? "" : "s"}`];
    }), "Aucune séance enregistrée.")}</div>`;
  pageContent.querySelectorAll("[data-quick]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.quick)));
}

function quickAction(icon, title, caption, page) {
  return `<button class="quick-item" data-quick="${page}"><span class="quick-icon">${icon}</span><span><strong>${esc(title)}</strong><small>${esc(caption)}</small></span><span class="quick-arrow">›</span></button>`;
}

function renderChart() {
  const months = [];
  const now = new Date();
  for (let offset = 5; offset >= 0; offset--) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const absences = data.absences.filter(item => byId("sessions", item.sessionId)?.date.startsWith(key));
    months.push({ name: MONTHS[date.getMonth()], justified: absences.filter(a => a.type === "JUSTIFIEE").length, unJustified: absences.filter(a => a.type === "NON_JUSTIFIEE").length });
  }
  const max = Math.max(1, ...months.map(month => month.justified + month.unJustified));
  return `<div class="chart-area">${months.map(month => `<div class="chart-column"><div class="chart-bars"><span class="chart-bar" style="height:${Math.max(3, month.unJustified / max * 100)}%"></span><span class="chart-bar secondary" style="height:${Math.max(3, month.justified / max * 100)}%"></span></div><span class="chart-label">${month.name}</span></div>`).join("")}</div>`;
}

const entityConfig = {
  departments: {
    title: "Départements", subtitle: "Organisez les départements de l'établissement.",
    singular: "Département", key: "department", prefix: "d",
    fields: [{ key: "name", label: "Nom du département", required: true }],
    columns: [["Département", item => `<span class="cell-primary">${esc(item.name)}</span>`], ["Filières", item => data.programs.filter(p => p.departmentId === item.id).length], ["Enseignants", item => data.teachers.filter(t => t.departmentId === item.id).length]]
  },
  programs: {
    title: "Filières", subtitle: "Gérez les filières et leur rattachement à un département.",
    singular: "Filière", key: "program", prefix: "p",
    fields: [{ key: "name", label: "Nom de la filière", required: true }, { key: "departmentId", label: "Département", type: "select", collection: "departments", required: true }],
    columns: [["Filière", item => `<span class="cell-primary">${esc(item.name)}</span>`], ["Département", item => esc(label("departments", item.departmentId))], ["Modules", item => data.modules.filter(m => m.programId === item.id).length], ["Étudiants", item => data.students.filter(s => s.programId === item.id).length]]
  },
  regulations: {
    title: "Règlements d'absence", subtitle: "Définissez les seuils de suivi appliqués aux états mensuels.",
    singular: "Règlement", key: "regulation", prefix: "r",
    fields: [{ key: "departmentId", label: "Département", type: "select", collection: "departments", required: true }, { key: "threshold", label: "Seuil d'absence", type: "number", min: 1, required: true }, { key: "unit", label: "Unité", type: "select", options: [["SEANCES", "Séances"], ["HEURES", "Heures"]], required: true }],
    columns: [["Département", item => `<span class="cell-primary">${esc(label("departments", item.departmentId))}</span>`], ["Seuil", item => `${esc(item.threshold)} ${item.unit === "HEURES" ? "heures" : "séances"}`], ["Calcul", () => "Toutes les absences"]]
  }
};

function renderEntityPage(collection) {
  const config = entityConfig[collection];
  const actions = `<button class="button button-primary" data-add="${collection}">＋ Ajouter ${config.singular.toLocaleLowerCase("fr")}</button>`;
  pageContent.innerHTML = `${pageHeading(config.title, config.subtitle, actions)}<div class="toolbar"><label class="search-box"><span class="search-symbol">⌕</span><input id="table-search" placeholder="Rechercher..." aria-label="Rechercher"></label></div><div class="table-card" id="entity-table">${renderEntityTable(collection)}</div>`;
  pageContent.querySelector("[data-add]").addEventListener("click", () => openEntityDialog(collection));
  setupSearch();
  setupEntityActions(collection);
}

function renderEntityTable(collection) {
  const config = entityConfig[collection];
  const rows = data[collection].map(item => {
    const cells = config.columns.map(([, render]) => render(item));
    return `<tr>${cells.map(value => `<td>${value}</td>`).join("")}<td class="actions-cell"><button class="button-icon" data-edit="${item.id}">Modifier</button><button class="button-icon" data-delete="${item.id}">Supprimer</button></td></tr>`;
  });
  return renderRawTable([...config.columns.map(([name]) => name.toUpperCase()), "ACTIONS"], rows, `Aucun élément. Utilisez « Ajouter ${config.singular.toLocaleLowerCase("fr")} » pour commencer.`);
}

function renderModules() {
  const rows = data.modules.map(module => {
    const children = data.elements.filter(element => element.moduleId === module.id);
    return `<tr><td><span class="cell-primary">${esc(module.name)}</span><span class="cell-secondary">${esc(module.code)}</span></td><td>${esc(label("programs", module.programId))}</td><td><span class="badge badge-blue">${esc(module.semester)}</span></td><td>${children.length} élément${children.length > 1 ? "s" : ""}</td><td class="actions-cell"><button class="button-icon" data-edit-module="${module.id}">Modifier</button><button class="button-icon" data-delete-module="${module.id}">Supprimer</button><button class="button-icon" data-add-element="${module.id}">＋ Élément</button></td></tr>${children.map(element => `<tr><td class="element-child">↳ ${esc(element.name)}</td><td>${esc(module.name)}</td><td>Élément</td><td>${data.assignments.filter(a => a.elementId === element.id).length} affectation(s)</td><td class="actions-cell"><button class="button-icon" data-edit-element="${element.id}">Modifier</button><button class="button-icon" data-delete-element="${element.id}">Supprimer</button></td></tr>`).join("")}`;
  });
  pageContent.innerHTML = `${pageHeading("Modules & éléments", "Structurez les enseignements par filière, module et élément de module.", `<button class="button button-primary" data-add-module>＋ Ajouter un module</button>`)}<div class="toolbar"><label class="search-box"><span class="search-symbol">⌕</span><input id="table-search" placeholder="Rechercher un module, un élément..." aria-label="Rechercher"></label></div><div class="table-card" id="module-table">${renderRawTable(["MODULE / ÉLÉMENT", "FILIÈRE / MODULE", "SEMESTRE", "CONTENU", "ACTIONS"], rows, "Aucun module enregistré.")}</div><h2 class="section-title">Affectations des enseignants</h2><div class="toolbar"><button class="button button-quiet" data-add-assignment>＋ Affecter un enseignant</button></div><div class="table-card">${renderAssignmentTable()}</div>`;
  pageContent.querySelector("[data-add-module]").addEventListener("click", () => openEntityDialog("modules"));
  pageContent.querySelector("[data-add-assignment]").addEventListener("click", () => openEntityDialog("assignments"));
  pageContent.querySelectorAll("[data-add-element]").forEach(button => button.addEventListener("click", () => openEntityDialog("elements", null, { moduleId: button.dataset.addElement })));
  pageContent.querySelectorAll("[data-edit-module]").forEach(button => button.addEventListener("click", () => openEntityDialog("modules", button.dataset.editModule)));
  pageContent.querySelectorAll("[data-edit-element]").forEach(button => button.addEventListener("click", () => openEntityDialog("elements", button.dataset.editElement)));
  pageContent.querySelectorAll("[data-delete-module]").forEach(button => button.addEventListener("click", () => deleteRecord("modules", button.dataset.deleteModule)));
  pageContent.querySelectorAll("[data-delete-element]").forEach(button => button.addEventListener("click", () => deleteRecord("elements", button.dataset.deleteElement)));
  pageContent.querySelectorAll("[data-edit-assignment]").forEach(button => button.addEventListener("click", () => openEntityDialog("assignments", button.dataset.editAssignment)));
  pageContent.querySelectorAll("[data-delete-assignment]").forEach(button => button.addEventListener("click", () => deleteRecord("assignments", button.dataset.deleteAssignment)));
  setupSearch();
}

function renderAssignmentTable() {
  const rows = data.assignments.map(item => `<tr><td><span class="cell-primary">${esc(fullName(byId("teachers", item.teacherId)))}</span></td><td>${esc(label("elements", item.elementId))}</td><td>${esc(label("modules", byId("elements", item.elementId)?.moduleId))}</td><td class="actions-cell"><button class="button-icon" data-edit-assignment="${item.id}">Modifier</button><button class="button-icon" data-delete-assignment="${item.id}">Supprimer</button></td></tr>`);
  return renderRawTable(["ENSEIGNANT", "ÉLÉMENT DE MODULE", "MODULE", "ACTIONS"], rows, "Aucune affectation enregistrée.");
}

function renderTeachers() {
  const rows = data.teachers.map(item => `<tr><td><span class="cell-primary">${esc(fullName(item))}</span><span class="cell-secondary">${esc(item.email)}</span></td><td>${esc(label("departments", item.departmentId))}</td><td>${data.assignments.filter(a => a.teacherId === item.id).length} éléments</td><td class="actions-cell"><button class="button-icon" data-edit="${item.id}">Modifier</button><button class="button-icon" data-delete="${item.id}">Supprimer</button></td></tr>`);
  pageContent.innerHTML = `${pageHeading("Enseignants", "Gérez les enseignants, leur département et leurs affectations.", `<button class="button button-primary" data-add-teacher>＋ Ajouter un enseignant</button>`)}<div class="toolbar"><label class="search-box"><span class="search-symbol">⌕</span><input id="table-search" placeholder="Rechercher un enseignant..." aria-label="Rechercher"></label></div><div class="table-card" id="teacher-table">${renderRawTable(["ENSEIGNANT", "DÉPARTEMENT", "AFFECTATIONS", "ACTIONS"], rows, "Aucun enseignant enregistré.")}</div>`;
  pageContent.querySelector("[data-add-teacher]").addEventListener("click", () => openEntityDialog("teachers"));
  setupSearch();
  setupEntityActions("teachers");
}

function renderStudents() {
  const rows = data.students.map(item => `<tr><td><span class="cell-primary">${esc(item.matricule)}</span></td><td><span class="cell-primary">${esc(fullName(item))}</span></td><td>${esc(label("programs", item.programId))}</td><td>${esc(label("departments", departmentForProgram(item.programId)))}</td><td>${esc(item.year)}</td><td>${item.groupIds?.map(id => esc(label("groups", id))).join(", ") || groupsForStudent(item.id).map(g => esc(g.name)).join(", ") || "—"}</td><td class="actions-cell"><button class="button-icon" data-edit="${item.id}">Modifier</button><button class="button-icon" data-delete="${item.id}">Supprimer</button></td></tr>`);
  pageContent.innerHTML = `${pageHeading("Étudiants", "Le département de chaque étudiant est rattaché à sa filière. Importez une liste CSV ou Excel en vérifiant les données.", `<button class="button button-quiet" id="download-template">↓ Modèle CSV</button><button class="button button-primary" id="import-students">↑ Importer un fichier</button>`)}<div class="toolbar"><label class="search-box"><span class="search-symbol">⌕</span><input id="table-search" placeholder="Rechercher un étudiant, matricule ou filière..." aria-label="Rechercher"></label><span class="badge badge-blue">${data.students.length} étudiants</span></div><div class="callout"><strong>Colonnes obligatoires :</strong> matricule, nom, prénom, filière. <strong>Facultatives :</strong> département et année universitaire (AAAA-AAAA). Le département doit correspondre à la filière.</div><div class="import-feedback callout" id="import-feedback" role="status" aria-live="polite" hidden></div><div class="table-card" id="student-table">${renderRawTable(["MATRICULE", "ÉTUDIANT", "FILIÈRE", "DÉPARTEMENT", "ANNÉE", "GROUPES", "ACTIONS"], rows, "Aucun étudiant inscrit.")}</div><input id="import-file" type="file" accept=".csv,.xlsx,.xls" hidden>`;
  pageContent.querySelector("#import-students").addEventListener("click", () => pageContent.querySelector("#import-file").click());
  pageContent.querySelector("#import-file").addEventListener("change", handleImportFile);
  pageContent.querySelector("#download-template").addEventListener("click", downloadImportTemplate);
  setupSearch();
  setupEntityActions("students");
}

function groupsForStudent(studentId) {
  return data.groups.filter(group => group.studentIds.includes(studentId));
}

function renderGroups() {
  const rows = data.groups.map(item => {
    const program = byId("programs", item.programId);
    return `<tr data-department="${esc(program?.departmentId || "")}"><td><span class="cell-primary">${esc(item.name)}</span></td><td><span class="badge ${item.type === "TD" ? "badge-blue" : "badge-green"}">${esc(item.type)}</span></td><td><span class="cell-primary">${esc(label("programs", item.programId))}</span><span class="cell-secondary">${esc(label("departments", program?.departmentId))}</span></td><td>${esc(item.year)}</td><td>${item.studentIds.length} étudiant${item.studentIds.length > 1 ? "s" : ""}</td><td class="actions-cell"><button class="button-icon" data-edit="${item.id}">Modifier</button><button class="button-icon" data-delete="${item.id}">Supprimer</button></td></tr>`;
  });
  pageContent.innerHTML = `${pageHeading("Groupes TD / TP", "Le chef de département crée les groupes TD/TP de ses filières et affecte les étudiants inscrits.", `<button class="button button-primary" data-add-group>＋ Créer un groupe</button>`)}<div class="callout">Un étudiant peut appartenir à un groupe TD et à un groupe TP pour la même année universitaire. Les groupes sont limités aux filières du département sélectionné.</div><div class="toolbar"><label class="search-box"><span class="search-symbol">⌕</span><input id="table-search" placeholder="Rechercher un groupe..." aria-label="Rechercher"></label><select class="filter-select" id="group-department-filter"><option value="">Tous les départements</option>${data.departments.map(department => `<option value="${esc(department.id)}">${esc(department.name)}</option>`).join("")}</select></div><div class="table-card" id="group-table">${renderRawTable(["GROUPE", "TYPE", "FILIÈRE / DÉPARTEMENT", "ANNÉE", "EFFECTIF", "ACTIONS"], rows, "Aucun groupe enregistré.")}</div>`;
  pageContent.querySelector("[data-add-group]").addEventListener("click", () => openEntityDialog("groups"));
  pageContent.querySelector("#group-department-filter").addEventListener("change", event => {
    const departmentId = event.target.value;
    pageContent.querySelectorAll("#group-table tbody tr").forEach(row => {
      row.hidden = Boolean(departmentId) && row.dataset.department !== departmentId;
    });
  });
  setupSearch();
  setupEntityActions("groups");
}

function renderSessions() {
  const rows = [...data.sessions].sort((a, b) => b.date.localeCompare(a.date)).map(item => `<tr><td><span class="cell-primary">${formatDate(item.date)}</span><span class="cell-secondary">${esc(item.startTime)} · ${esc(item.duration)} min</span></td><td><span class="cell-primary">${esc(label("elements", item.elementId))}</span><span class="cell-secondary">${esc(label("modules", byId("elements", item.elementId)?.moduleId))}</span></td><td>${esc(label("groups", item.groupId))}</td><td>${esc(fullName(byId("teachers", item.teacherId)))}</td><td>${data.absences.filter(absence => absence.sessionId === item.id).length}</td><td class="actions-cell"><button class="button-icon" data-attendance="${item.id}">Saisir les absences</button><button class="button-icon" data-edit="${item.id}">Modifier</button><button class="button-icon" data-delete="${item.id}">Supprimer</button></td></tr>`);
  pageContent.innerHTML = `${pageHeading("Séances", "Créez les séances de cours puis saisissez les absences des étudiants du groupe.", `<button class="button button-primary" data-add-session>＋ Nouvelle séance</button>`)}<div class="toolbar"><label class="search-box"><span class="search-symbol">⌕</span><input id="table-search" placeholder="Rechercher une séance..." aria-label="Rechercher"></label></div><div class="table-card" id="session-table">${renderRawTable(["DATE & DURÉE", "ENSEIGNEMENT", "GROUPE", "ENSEIGNANT", "ABSENCES", "ACTIONS"], rows, "Aucune séance enregistrée.")}</div>`;
  pageContent.querySelector("[data-add-session]").addEventListener("click", () => openEntityDialog("sessions"));
  pageContent.querySelectorAll("[data-attendance]").forEach(button => button.addEventListener("click", () => openAttendance(button.dataset.attendance)));
  setupSearch();
  setupEntityActions("sessions");
}

function renderAbsences() {
  const rows = [...data.absences].sort((a, b) => {
    const sa = byId("sessions", a.sessionId);
    const sb = byId("sessions", b.sessionId);
    return (sb?.date || "").localeCompare(sa?.date || "");
  }).map(item => {
    const session = byId("sessions", item.sessionId);
    const student = byId("students", item.studentId);
    return `<tr><td>${formatDate(session?.date)}</td><td><span class="cell-primary">${esc(fullName(student))}</span><span class="cell-secondary">${esc(student?.matricule || "")}</span></td><td>${esc(label("elements", session?.elementId))}</td><td>${esc(label("groups", session?.groupId))}</td><td><span class="badge ${item.type === "JUSTIFIEE" ? "badge-green" : "badge-red"}">${item.type === "JUSTIFIEE" ? "Justifiée" : "Non justifiée"}</span></td><td class="actions-cell"><button class="button-icon" data-edit="${item.id}">Modifier</button><button class="button-icon" data-delete="${item.id}">Supprimer</button></td></tr>`;
  });
  pageContent.innerHTML = `${pageHeading("Absences", "Consultez et corrigez les absences enregistrées lors des séances.")}<div class="toolbar"><label class="search-box"><span class="search-symbol">⌕</span><input id="table-search" placeholder="Rechercher par étudiant, séance ou groupe..." aria-label="Rechercher"></label><span class="badge badge-blue">${data.absences.length} absences au total</span></div><div class="table-card" id="absence-table">${renderRawTable(["DATE", "ÉTUDIANT", "ÉLÉMENT", "GROUPE", "JUSTIFICATION", "ACTIONS"], rows, "Aucune absence enregistrée.")}</div>`;
  setupSearch();
  setupEntityActions("absences");
}

function renderReports() {
  const currentMonth = new Date().toISOString().slice(0, 7);
  pageContent.innerHTML = `${pageHeading("États & rapports", "Analysez les absences par filière, module ou élément et repérez les seuils dépassés.", `<button class="button button-quiet" id="export-report">↓ Exporter CSV</button>`)}
    <div class="toolbar">
      <select class="filter-select" id="report-level"><option value="programs">Par filière</option><option value="modules">Par module</option><option value="elements">Par élément de module</option></select>
      <select class="filter-select" id="report-period"><option value="month">État mensuel</option><option value="semester">État semestriel</option><option value="year">Année universitaire</option></select>
      <select class="filter-select" id="report-program"><option value="">Toutes les filières</option>${data.programs.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join("")}</select>
      <input class="filter-select" id="report-month" type="month" value="${currentMonth}" aria-label="Mois">
      <select class="filter-select" id="report-semester"><option value="S1">Semestre 1</option><option value="S2">Semestre 2</option><option value="S5" selected>S5</option><option value="S6">S6</option></select>
    </div><div id="report-output"></div>`;
  ["report-level", "report-period", "report-program", "report-month", "report-semester"].forEach(id => pageContent.querySelector(`#${id}`).addEventListener("change", renderReportOutput));
  pageContent.querySelector("#export-report").addEventListener("click", exportReport);
  renderReportOutput();
}

function reportSessions() {
  const period = document.getElementById("report-period").value;
  const month = document.getElementById("report-month").value;
  const semester = document.getElementById("report-semester").value;
  const selectedProgram = document.getElementById("report-program").value;
  return data.sessions.filter(session => {
    const element = byId("elements", session.elementId);
    const module = byId("modules", element?.moduleId);
    if (!module) return false;
    if (selectedProgram && module.programId !== selectedProgram) return false;
    const date = new Date(`${session.date}T00:00:00`);
    if (period === "month" && month && session.date.slice(0, 7) !== month) return false;
    if (period === "semester" && module.semester !== semester) return false;
    return !Number.isNaN(date.getTime());
  });
}

function renderReportOutput() {
  const level = document.getElementById("report-level").value;
  const sessions = reportSessions();
  const sessionIds = new Set(sessions.map(session => session.id));
  const relevantAbsences = data.absences.filter(item => sessionIds.has(item.sessionId));
  const programFilter = document.getElementById("report-program").value;
  const students = data.students.filter(student => !programFilter || student.programId === programFilter);
  const summary = new Map(students.map(student => [student.id, { student, count: 0, nonJustified: 0, hours: 0, classes: new Set() }]));
  for (const absence of relevantAbsences) {
    const target = summary.get(absence.studentId);
    if (!target) continue;
    const session = byId("sessions", absence.sessionId);
    target.count++;
    target.hours += Number(session?.duration || 0) / 60;
    target.classes.add(byId("elements", session?.elementId)?.moduleId || "");
    if (absence.type === "NON_JUSTIFIEE") target.nonJustified++;
  }
  const rows = [];
  for (const result of summary.values()) {
    const student = result.student;
    const entityName = level === "programs" ? label("programs", student.programId) : level === "modules" ? moduleNamesForStudent(student.id, sessions) : elementNamesForStudent(student.id, sessions);
    const departmentId = departmentForProgram(student.programId);
    const regulation = data.regulations.find(rule => rule.departmentId === departmentId);
    const measure = regulation?.unit === "HEURES" ? result.hours : result.count;
    const thresholdReached = regulation && measure >= Number(regulation.threshold);
    rows.push(`<tr><td><span class="cell-primary">${esc(student.matricule)}</span></td><td><span class="cell-primary">${esc(fullName(student))}</span></td><td>${esc(entityName || "—")}</td><td>${result.count}</td><td>${result.nonJustified}</td><td>${result.hours.toFixed(1)} h</td><td>${regulation ? `${esc(regulation.threshold)} ${regulation.unit === "HEURES" ? "h" : "séances"}` : "Non défini"}</td><td>${thresholdReached ? `<span class="badge badge-red">Seuil dépassé</span>` : `<span class="badge badge-green">Dans le seuil</span>`}</td></tr>`);
  }
  const thresholdCount = [...summary.values()].filter(result => {
    const rule = data.regulations.find(item => item.departmentId === departmentForProgram(result.student.programId));
    return rule && (rule.unit === "HEURES" ? result.hours : result.count) >= Number(rule.threshold);
  }).length;
  const output = document.getElementById("report-output");
  output.innerHTML = `<div class="report-summary"><div class="report-chip">Séances analysées<strong>${sessions.length}</strong></div><div class="report-chip">Absences<strong>${relevantAbsences.length}</strong></div><div class="report-chip">Étudiants au seuil<strong>${thresholdCount}</strong></div></div><div class="table-card">${renderRawTable(["MATRICULE", "ÉTUDIANT", level === "programs" ? "FILIÈRE" : level === "modules" ? "MODULES CONCERNÉS" : "ÉLÉMENTS CONCERNÉS", "ABSENCES", "NON JUSTIFIÉES", "DURÉE", "SEUIL", "SUIVI"], rows, "Aucune absence ne correspond aux filtres sélectionnés.")}</div>`;
}

function moduleNamesForStudent(studentId, sessions) {
  const ids = new Set(data.absences.filter(absence => absence.studentId === studentId).map(absence => absence.sessionId));
  return [...new Set(sessions.filter(session => ids.has(session.id)).map(session => label("modules", byId("elements", session.elementId)?.moduleId)))].join(", ");
}

function elementNamesForStudent(studentId, sessions) {
  const ids = new Set(data.absences.filter(absence => absence.studentId === studentId).map(absence => absence.sessionId));
  return [...new Set(sessions.filter(session => ids.has(session.id)).map(session => label("elements", session.elementId)))].join(", ");
}

function currentAcademicYear() {
  const date = new Date();
  const start = date.getMonth() >= 8 ? date.getFullYear() : date.getFullYear() - 1;
  return `${start}-${start + 1}`;
}

function renderTable(headers, rows, emptyMessage) {
  return renderRawTable(headers, rows.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join("")}</tr>`), emptyMessage);
}

function renderRawTable(headers, rows, emptyMessage) {
  return `<table class="data-table"><thead><tr>${headers.map(header => `<th>${esc(header)}</th>`).join("")}</tr></thead><tbody>${rows.length ? rows.join("") : `<tr><td class="empty-state" colspan="${headers.length}">${esc(emptyMessage)}</td></tr>`}</tbody></table><div class="table-footer">${rows.length} élément${rows.length === 1 ? "" : "s"}</div>`;
}

function setupSearch() {
  const input = pageContent.querySelector("#table-search");
  if (!input) return;
  input.addEventListener("input", () => {
    const query = input.value.trim().toLocaleLowerCase("fr");
    const table = pageContent.querySelector(".data-table tbody");
    if (!table) return;
    table.querySelectorAll("tr").forEach(row => row.hidden = !row.textContent.toLocaleLowerCase("fr").includes(query));
  });
}

const entitySchemas = {
  departments: { title: "Département", prefix: "d", fields: [{ key: "name", label: "Nom du département", required: true }] },
  programs: { title: "Filière", prefix: "p", fields: [{ key: "name", label: "Nom de la filière", required: true }, { key: "departmentId", label: "Département", type: "select", collection: "departments", required: true }] },
  modules: { title: "Module", prefix: "m", fields: [{ key: "name", label: "Intitulé", required: true }, { key: "code", label: "Code", required: true }, { key: "semester", label: "Semestre", type: "select", options: [["S1", "Semestre 1"], ["S2", "Semestre 2"], ["S3", "Semestre 3"], ["S4", "Semestre 4"], ["S5", "Semestre 5"], ["S6", "Semestre 6"]], required: true }, { key: "programId", label: "Filière", type: "select", collection: "programs", required: true }] },
  elements: { title: "Élément de module", prefix: "e", fields: [{ key: "name", label: "Intitulé de l'élément", required: true }, { key: "moduleId", label: "Module", type: "select", collection: "modules", required: true }] },
  teachers: { title: "Enseignant", prefix: "t", fields: [{ key: "firstName", label: "Prénom", required: true }, { key: "lastName", label: "Nom", required: true }, { key: "email", label: "Adresse e-mail", type: "email" }, { key: "departmentId", label: "Département", type: "select", collection: "departments", required: true }] },
  students: { title: "Étudiant", prefix: "s", fields: [{ key: "matricule", label: "Matricule", required: true }, { key: "firstName", label: "Prénom", required: true }, { key: "lastName", label: "Nom", required: true }, { key: "programId", label: "Filière", type: "select", collection: "programs", required: true }, { key: "year", label: "Année universitaire", placeholder: "AAAA-AAAA", required: true }] },
  groups: { title: "Groupe", prefix: "g", fields: [{ key: "departmentId", label: "Département du chef", type: "select", collection: "departments", required: true }, { key: "name", label: "Nom du groupe", required: true }, { key: "type", label: "Type", type: "select", options: [["TD", "Groupe TD"], ["TP", "Groupe TP"]], required: true }, { key: "programId", label: "Filière", type: "select", collection: "programs", required: true }, { key: "year", label: "Année universitaire", placeholder: "AAAA-AAAA", required: true }, { key: "studentIdsText", label: "Matricules des étudiants (séparés par des virgules)", type: "textarea", full: true, placeholder: "E2024001, E2024002" }] },
  assignments: { title: "Affectation d'un enseignant", prefix: "a", fields: [{ key: "teacherId", label: "Enseignant", type: "select", collection: "teachers", display: item => fullName(item), required: true }, { key: "elementId", label: "Élément de module", type: "select", collection: "elements", required: true }] },
  sessions: { title: "Séance", prefix: "se", fields: [{ key: "date", label: "Date", type: "date", required: true }, { key: "startTime", label: "Heure de début", type: "time", required: true }, { key: "duration", label: "Durée (minutes)", type: "number", min: 1, required: true }, { key: "elementId", label: "Élément de module", type: "select", collection: "elements", required: true }, { key: "groupId", label: "Groupe concerné", type: "select", collection: "groups", required: true }, { key: "teacherId", label: "Enseignant", type: "select", collection: "teachers", display: item => fullName(item), required: true }] },
  absences: { title: "Absence", prefix: "ab", fields: [{ key: "type", label: "Type d'absence", type: "select", options: [["JUSTIFIEE", "Justifiée"], ["NON_JUSTIFIEE", "Non justifiée"]], required: true }] },
  regulations: { title: "Règlement d'absence", prefix: "r", fields: [{ key: "departmentId", label: "Département", type: "select", collection: "departments", required: true }, { key: "threshold", label: "Seuil", type: "number", min: 1, required: true }, { key: "unit", label: "Unité", type: "select", options: [["SEANCES", "Séances"], ["HEURES", "Heures"]], required: true }] }
};

function renderField(field, value = "") {
  const id = `field-${field.key}`;
  const attrs = `${field.required ? "required" : ""} ${field.min ? `min="${field.min}"` : ""} ${field.placeholder ? `placeholder="${esc(field.placeholder)}"` : ""}`;
  let control;
  if (field.type === "select") {
    const options = field.collection
      ? data[field.collection].map(item => [item.id, field.display ? field.display(item) : item.name])
      : field.options;
    control = `<select id="${id}" name="${field.key}" ${field.required ? "required" : ""}><option value="">Sélectionner...</option>${options.map(([optionValue, text]) => `<option value="${esc(optionValue)}" ${String(value) === String(optionValue) ? "selected" : ""}>${esc(text)}</option>`).join("")}</select>`;
  } else if (field.type === "textarea") {
    control = `<textarea id="${id}" name="${field.key}" ${attrs}>${esc(value)}</textarea>`;
  } else {
    control = `<input id="${id}" name="${field.key}" type="${field.type || "text"}" value="${esc(value)}" ${attrs}>`;
  }
  return `<div class="field ${field.full ? "full" : ""}"><label for="${id}">${esc(field.label)}</label>${control}</div>`;
}

function getEntityValue(collection, record, field) {
  if (field.key === "studentIdsText") return (record.studentIds || []).map(id => byId("students", id)?.matricule).filter(Boolean).join(", ");
  if (collection === "groups" && field.key === "departmentId") return byId("programs", record.programId)?.departmentId || "";
  if (record[field.key] !== undefined) return record[field.key];
  if (field.key === "year") return currentAcademicYear();
  if (collection === "sessions" && field.key === "date") return new Date().toISOString().slice(0, 10);
  return "";
}

function openEntityDialog(collection, recordId = null, defaults = {}) {
  const schema = entitySchemas[collection];
  const record = recordId ? byId(collection, recordId) : defaults;
  if (!schema || !record && recordId) return;
  dialogContext = { collection, recordId };
  document.getElementById("dialog-eyebrow").textContent = "GESTION DES DONNÉES";
  document.getElementById("dialog-title").textContent = `${recordId ? "Modifier" : "Ajouter"} ${schema.title.toLocaleLowerCase("fr")}`;
  document.getElementById("dialog-fields").innerHTML = schema.fields.map(field => renderField(field, getEntityValue(collection, record || {}, field))).join("");
  if (collection === "groups") {
    const departmentSelect = document.getElementById("field-departmentId");
    const programSelect = document.getElementById("field-programId");
    const studentsField = document.getElementById("field-studentIdsText");
    const filterPrograms = () => {
      const departmentId = departmentSelect.value;
      const selectedProgramId = programSelect.value;
      programSelect.innerHTML = `<option value="">Sélectionner...</option>${data.programs.filter(program => program.departmentId === departmentId).map(program => `<option value="${esc(program.id)}" ${program.id === selectedProgramId ? "selected" : ""}>${esc(program.name)}</option>`).join("")}`;
    };
    filterPrograms();
    departmentSelect.addEventListener("change", () => {
      programSelect.value = "";
      filterPrograms();
      if (studentsField) studentsField.value = "";
    });
  }
  document.getElementById("save-button").textContent = recordId ? "Enregistrer les modifications" : "Enregistrer";
  dialog.showModal();
}

function getFormValue(formData, key) {
  return formData.get(key)?.toString().trim() ?? "";
}

form.addEventListener("submit", event => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault();
  if (!dialogContext) return;
  const { collection, recordId } = dialogContext;
  if (collection === "attendance") {
    saveAttendance();
    return;
  }
  const schema = entitySchemas[collection];
  const formData = new FormData(form);
  const values = {};
  for (const field of schema.fields) {
    if (field.key === "studentIdsText") {
      const matricules = getFormValue(formData, field.key).split(",").map(value => value.trim()).filter(Boolean);
      const students = matricules.map(matricule => data.students.find(student => student.matricule.toLocaleLowerCase("fr") === matricule.toLocaleLowerCase("fr")));
      const missing = matricules.filter(matricule => !data.students.some(student => student.matricule.toLocaleLowerCase("fr") === matricule.toLocaleLowerCase("fr")));
      if (missing.length) {
        showToast(`Matricule(s) introuvable(s) : ${missing.join(", ")}`);
        return;
      }
      values.studentIds = students.map(student => student.id);
      continue;
    }
    let value = getFormValue(formData, field.key);
    if (field.type === "number") value = Number(value);
    values[field.key] = value;
  }
  const error = validateEntity(collection, values, recordId);
  if (error) { showToast(error); return; }
  if (collection === "groups") {
    delete values.departmentId;
  }
  if (collection === "absences") {
    const absence = byId("absences", recordId);
    if (absence) absence.type = values.type;
  } else if (recordId) {
    Object.assign(byId(collection, recordId), values);
  } else {
    data[collection].push({ id: uid(schema.prefix), ...values });
  }
  if (collection === "regulations") {
    const duplicate = data.regulations.filter(item => item.departmentId === values.departmentId);
    if (duplicate.length > 1) {
      const keep = recordId || duplicate[duplicate.length - 1].id;
      data.regulations = data.regulations.filter(item => item.departmentId !== values.departmentId || item.id === keep);
    }
  }
  if (persist()) {
    dialog.close();
    showToast(recordId ? "Modifications enregistrées." : "Élément ajouté.");
    renderPage();
  }
});

dialog.addEventListener("close", () => { dialogContext = null; });

function validateEntity(collection, values, recordId) {
  const duplicate = (key, message) => data[collection].some(item => item.id !== recordId && String(item[key]).toLocaleLowerCase("fr") === String(values[key]).toLocaleLowerCase("fr"));
  if (collection === "students" && duplicate("matricule")) return "Ce matricule est déjà utilisé.";
  if (collection === "modules" && duplicate("code")) return "Ce code de module existe déjà.";
  if (collection === "assignments" && data.assignments.some(item => item.id !== recordId && item.teacherId === values.teacherId && item.elementId === values.elementId)) return "Cet enseignant est déjà affecté à cet élément.";
  if (collection === "groups") {
    if (!/^(\d{4})[-/](\d{4})$/.test(values.year)) return "L'année universitaire doit avoir le format AAAA-AAAA.";
    const academicParts = values.year.match(/^(\d{4})[-/](\d{4})$/);
    if (academicParts && Number(academicParts[2]) !== Number(academicParts[1]) + 1) return "La seconde année doit suivre immédiatement la première.";
    const program = byId("programs", values.programId);
    if (!program || program.departmentId !== values.departmentId) return "La filière doit appartenir au département du chef.";
    if (values.studentIds.length === 0) return "Ajoutez au moins un étudiant au groupe.";
    if (values.studentIds.some(studentId => byId("students", studentId)?.programId !== values.programId)) return "Tous les étudiants doivent être inscrits dans la filière choisie.";
    if (values.studentIds.some(studentId => byId("students", studentId)?.year !== values.year.replace("/", "-"))) return "Tous les étudiants doivent être inscrits à la même année universitaire.";
    const conflicts = values.studentIds.filter(studentId => data.groups.some(group => group.id !== recordId && group.type === values.type && group.year === values.year && group.studentIds.includes(studentId)));
    if (conflicts.length) return "Un étudiant ne peut appartenir qu'à un seul groupe de ce type pour la même année.";
  }
  if (collection === "sessions") {
    const assigned = data.assignments.some(item => item.teacherId === values.teacherId && item.elementId === values.elementId);
    if (data.assignments.length && !assigned) return "Cet enseignant n'est pas affecté à cet élément de module.";
    const elementModule = byId("elements", values.elementId)?.moduleId;
    if (elementModule && byId("modules", elementModule)?.programId !== byId("groups", values.groupId)?.programId) return "Le groupe doit appartenir à la filière du module.";
  }
  return "";
}

function setupEntityActions(collection) {
  pageContent.querySelectorAll("[data-edit]").forEach(button => button.addEventListener("click", () => openEntityDialog(collection, button.dataset.edit)));
  pageContent.querySelectorAll("[data-delete]").forEach(button => button.addEventListener("click", () => deleteRecord(collection, button.dataset.delete)));
}

function deleteRecord(collection, id) {
  const record = byId(collection, id);
  if (!record) return;
  const displayName = collection === "students" ? fullName(record) : collection === "teachers" ? fullName(record) : record.name || record.matricule || "cet élément";
  if (!window.confirm(`Supprimer « ${displayName} » ? Les données qui en dépendent pourront aussi être supprimées.`)) return;
  const removed = new Set([id]);
  const removeByRef = (targetCollection, predicate) => {
    const before = data[targetCollection].length;
    data[targetCollection] = data[targetCollection].filter(item => !predicate(item));
    return before !== data[targetCollection].length;
  };
  removeByRef(collection, item => item.id === id);
  if (collection === "departments") {
    removeByRef("programs", item => item.departmentId === id);
    removeByRef("teachers", item => item.departmentId === id);
    removeByRef("regulations", item => item.departmentId === id);
    cascadePrograms();
  } else if (collection === "programs") cascadePrograms(new Set([id]));
  else if (collection === "modules") cascadeModules(removed);
  else if (collection === "elements") cascadeElements(removed);
  else if (collection === "groups") cascadeGroups(removed);
  else if (collection === "sessions") cascadeSessions(removed);
  else if (collection === "teachers") {
    removeByRef("assignments", item => item.teacherId === id);
    const sessions = new Set(data.sessions.filter(item => item.teacherId === id).map(item => item.id));
    removeByRef("sessions", item => sessions.has(item.id));
    cascadeSessions(sessions);
  } else if (collection === "students") {
    removeByRef("absences", item => item.studentId === id);
    data.groups.forEach(group => group.studentIds = group.studentIds.filter(studentId => studentId !== id));
  }
  if (persist()) { showToast("Élément supprimé."); renderPage(); }
}

function cascadePrograms(programIds) {
  const ids = programIds || new Set(data.programs.filter(program => !data.departments.some(department => department.id === program.departmentId)).map(program => program.id));
  const removed = new Set(ids);
  data.programs = data.programs.filter(item => !removed.has(item.id));
  const moduleIds = new Set(data.modules.filter(item => removed.has(item.programId)).map(item => item.id));
  data.modules = data.modules.filter(item => !moduleIds.has(item.id));
  cascadeModules(moduleIds);
  const groupIds = new Set(data.groups.filter(item => removed.has(item.programId)).map(item => item.id));
  data.groups = data.groups.filter(item => !groupIds.has(item.id));
  cascadeGroups(groupIds);
  data.students = data.students.filter(item => !removed.has(item.programId));
}
function cascadeModules(moduleIds) {
  const elementIds = new Set(data.elements.filter(item => moduleIds.has(item.moduleId)).map(item => item.id));
  data.modules = data.modules.filter(item => !moduleIds.has(item.id));
  data.elements = data.elements.filter(item => !elementIds.has(item.id));
  cascadeElements(elementIds);
}
function cascadeElements(elementIds) {
  const sessionIds = new Set(data.sessions.filter(item => elementIds.has(item.elementId)).map(item => item.id));
  data.elements = data.elements.filter(item => !elementIds.has(item.id));
  data.assignments = data.assignments.filter(item => !elementIds.has(item.elementId));
  data.sessions = data.sessions.filter(item => !sessionIds.has(item.id));
  cascadeSessions(sessionIds);
}
function cascadeGroups(groupIds) {
  const sessionIds = new Set(data.sessions.filter(item => groupIds.has(item.groupId)).map(item => item.id));
  data.groups = data.groups.filter(item => !groupIds.has(item.id));
  data.sessions = data.sessions.filter(item => !sessionIds.has(item.id));
  cascadeSessions(sessionIds);
}
function cascadeSessions(sessionIds) {
  data.absences = data.absences.filter(item => !sessionIds.has(item.sessionId));
}

function openAttendance(sessionId) {
  const session = byId("sessions", sessionId);
  const group = byId("groups", session?.groupId);
  if (!session || !group) { showToast("La séance ou le groupe associé est introuvable."); return; }
  const students = group.studentIds.map(id => byId("students", id)).filter(Boolean);
  dialogContext = { collection: "attendance", sessionId };
  document.getElementById("dialog-eyebrow").textContent = `${formatDate(session.date)} · ${label("groups", group.id)}`;
  document.getElementById("dialog-title").textContent = "Saisie des absences";
  document.getElementById("dialog-fields").innerHTML = `<div class="field full"><label>Émargement du groupe — ${students.length} étudiant${students.length === 1 ? "" : "s"}</label><div class="attendance-list">${students.length ? students.map(student => {
    const absence = data.absences.find(item => item.sessionId === sessionId && item.studentId === student.id);
    return `<div class="attendance-row"><input class="check-toggle" type="checkbox" id="present-${student.id}" data-student="${student.id}" ${absence ? "checked" : ""}><label for="present-${student.id}">${esc(fullName(student))} <small>(${esc(student.matricule)})</small></label><select data-type="${student.id}" ${absence ? "" : "disabled"}><option value="NON_JUSTIFIEE" ${absence?.type === "NON_JUSTIFIEE" ? "selected" : ""}>Non justifiée</option><option value="JUSTIFIEE" ${absence?.type === "JUSTIFIEE" ? "selected" : ""}>Justifiée</option></select></div>`;
  }).join("") : `<div class="empty-state">Aucun étudiant n'est affecté à ce groupe.</div>`}</div></div>`;
  document.getElementById("dialog-fields").querySelectorAll(".check-toggle").forEach(checkbox => checkbox.addEventListener("change", () => {
    document.getElementById("dialog-fields").querySelector(`[data-type="${checkbox.dataset.student}"]`).disabled = !checkbox.checked;
  }));
  document.getElementById("save-button").textContent = "Enregistrer les absences";
  dialog.showModal();
}

function saveAttendance() {
  const sessionId = dialogContext.sessionId;
  const fields = document.getElementById("dialog-fields");
  data.absences = data.absences.filter(item => item.sessionId !== sessionId);
  fields.querySelectorAll(".check-toggle:checked").forEach(checkbox => {
    const type = fields.querySelector(`[data-type="${checkbox.dataset.student}"]`).value;
    data.absences.push({ id: uid("ab"), sessionId, studentId: checkbox.dataset.student, type });
  });
  if (persist()) {
    dialog.close();
    showToast("Feuille d'absences enregistrée.");
    renderPage();
  }
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function exportBackup() {
  const payload = { application: "Présence", version: 1, exportedAt: new Date().toISOString(), data };
  downloadFile(`sauvegarde-absences-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2), "application/json");
  showToast("Sauvegarde annuelle téléchargée.");
}

document.getElementById("backup-button").addEventListener("click", exportBackup);

function downloadImportTemplate() {
  const csv = `matricule;nom;prenom;filiere;departement;annee_universitaire\r\nE2027001;Exemple;Etudiant;Informatique;Sciences et Technologies;${currentAcademicYear()}\r\n`;
  downloadFile("modele-import-etudiants.csv", "\ufeff" + csv, "text/csv;charset=utf-8");
}

async function handleImportFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    if (!/\.(csv|xlsx|xls)$/i.test(file.name)) throw new Error("Format non pris en charge. Sélectionnez un fichier CSV ou Excel.");
    let rows;
    let sourceLabel = `Fichier « ${file.name} »`;
    if (/\.(xlsx|xls)$/i.test(file.name)) {
      if (!window.XLSX) {
        try {
          await loadXlsxLibrary();
        } catch (error) {
          throw new Error("Lecture Excel indisponible. Vérifiez votre connexion, ou enregistrez le fichier au format CSV.");
        }
      }
      const workbook = window.XLSX.read(await file.arrayBuffer(), { type: "array" });
      if (!workbook.SheetNames.length) throw new Error("Le classeur Excel ne contient aucune feuille.");
      const sheetName = workbook.SheetNames[0];
      sourceLabel = `Feuille « ${sheetName} » du fichier « ${file.name} »`;
      rows = window.XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: "", raw: false, blankrows: false });
    } else {
      rows = parseCsv(await file.text());
    }
    const result = importStudentRows(rows, sourceLabel);
    if (!result.imported) {
      showImportFeedback(result);
      return;
    }
    data.students.push(...result.students);
    if (!persist()) {
      const importedIds = new Set(result.students.map(student => student.id));
      data.students = data.students.filter(student => !importedIds.has(student.id));
      renderPage();
      return;
    }
    renderPage();
    showImportFeedback(result);
    showToast(`${result.imported} étudiant${result.imported > 1 ? "s" : ""} importé${result.imported > 1 ? "s" : ""}${result.skipped ? ` · ${result.skipped} ignoré${result.skipped > 1 ? "s" : ""}` : ""}.`);
  } catch (error) {
    showToast(error.message || "Le fichier n'a pas pu être importé.");
  } finally {
    event.target.value = "";
  }
}

function loadXlsxLibrary() {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Téléchargement de la bibliothèque Excel impossible."));
    document.head.appendChild(script);
  });
}

function parseCsv(text) {
  const firstLine = text.split(/\r?\n/, 1)[0] || "";
  const delimiter = (firstLine.match(/;/g) || []).length > (firstLine.match(/,/g) || []).length ? ";" : ",";
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"' && quoted && text[i + 1] === '"') { cell += '"'; i++; }
    else if (char === '"') quoted = !quoted;
    else if (char === delimiter && !quoted) { row.push(cell); cell = ""; }
    else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += char;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  if (rows.length < 2) throw new Error("Le fichier CSV ne contient aucune ligne de données.");
  const headers = rows.shift().map(header => normalizeHeader(header));
  return rows.filter(line => line.some(value => value.trim())).map(line => Object.fromEntries(headers.map((header, index) => [header, line[index]?.trim() || ""])));
}

function normalizeHeader(value) {
  return String(value).replace(/^\uFEFF/, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr").replace(/[^a-z0-9]/g, "");
}

function normalizedRow(row) {
  return Object.fromEntries(Object.entries(row).map(([key, value]) => [normalizeHeader(key), value == null ? "" : String(value).trim()]));
}

function findField(row, names) {
  for (const name of names) if (row[normalizeHeader(name)]) return row[normalizeHeader(name)];
  return "";
}

function normalizeImportValue(value) {
  return String(value ?? "").trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").toLocaleLowerCase("fr");
}

function importStudentRows(rows, sourceLabel = "") {
  const students = [];
  const errors = [];
  if (!Array.isArray(rows) || rows.length === 0) {
    return { students, imported: 0, skipped: 0, errors: ["aucune ligne de données trouvée"], errorCount: 1, sourceLabel };
  }
  const availableHeaders = new Set();
  rows.forEach(source => {
    if (!source || typeof source !== "object" || Array.isArray(source)) return;
    Object.entries(source).forEach(([key]) => availableHeaders.add(normalizeHeader(key)));
  });
  const requiredHeaders = [
    { label: "matricule", aliases: ["matricule", "numeroetudiant", "numero", "codeetudiant"] },
    { label: "nom", aliases: ["nom", "lastname"] },
    { label: "prenom", aliases: ["prenom", "firstname"] },
    { label: "filiere", aliases: ["filiere", "formation"] }
  ];
  const missingHeaders = requiredHeaders.filter(header =>
    !header.aliases.some(alias => availableHeaders.has(normalizeHeader(alias)))
  ).map(header => header.label);
  if (missingHeaders.length) {
    const message = `colonne${missingHeaders.length === 1 ? "" : "s"} obligatoire${missingHeaders.length === 1 ? "" : "s"} manquante${missingHeaders.length === 1 ? "" : "s"} : ${missingHeaders.join(", ")}`;
    return { students, imported: 0, skipped: 0, missingHeaders, errors: [message], errorCount: 1, sourceLabel };
  }
  const matricules = new Set(data.students.map(student => normalizeImportValue(student.matricule)));
  rows.forEach((source, index) => {
    const line = index + 2;
    if (!source || typeof source !== "object" || Array.isArray(source)) {
      errors.push(`ligne ${line} : format de ligne invalide`);
      return;
    }
    const row = normalizedRow(source);
    const matricule = findField(row, ["matricule", "numeroetudiant", "numero", "codeetudiant"]);
    const lastName = findField(row, ["nom", "lastname"]);
    const firstName = findField(row, ["prenom", "firstname"]);
    const programName = findField(row, ["filiere", "formation"]);
    const departmentName = findField(row, ["departement", "department"]);
    const year = findField(row, ["anneeuniversitaire", "annee", "year"]) || currentAcademicYear();
    const rowErrors = [];
    if (!matricule) rowErrors.push("matricule manquant");
    if (!lastName) rowErrors.push("nom manquant");
    if (!firstName) rowErrors.push("prénom manquant");
    if (!programName) rowErrors.push("filière manquante");

    const academicYear = /^(\d{4})[-/](\d{4})$/.exec(year);
    if (!academicYear || Number(academicYear[2]) !== Number(academicYear[1]) + 1) {
      rowErrors.push("année universitaire invalide (format attendu : AAAA-AAAA)");
    }

    let program;
    const matchingPrograms = data.programs.filter(item => normalizeImportValue(item.name) === normalizeImportValue(programName));
    if (matchingPrograms.length === 0 && programName) {
      rowErrors.push("filière inconnue");
    } else if (departmentName) {
      const department = data.departments.find(item => normalizeImportValue(item.name) === normalizeImportValue(departmentName));
      if (!department) {
        rowErrors.push("département inconnu");
      } else {
        program = matchingPrograms.find(item => item.departmentId === department.id);
        if (!program && matchingPrograms.length) rowErrors.push("le département ne correspond pas à la filière");
      }
    } else if (matchingPrograms.length === 1) {
      program = matchingPrograms[0];
    } else if (matchingPrograms.length > 1) {
      rowErrors.push("plusieurs filières portent ce nom : indiquez le département");
    }

    const matriculeKey = normalizeImportValue(matricule);
    if (matricule && matricules.has(matriculeKey)) rowErrors.push("matricule déjà utilisé");
    if (rowErrors.length) {
      errors.push(`ligne ${line} : ${rowErrors.join(", ")}`);
      return;
    }

    matricules.add(matriculeKey);
    students.push({
      id: uid("s"),
      matricule,
      firstName,
      lastName,
      programId: program.id,
      year: year.replace("/", "-")
    });
  });
  return { students, imported: students.length, skipped: errors.length, errors, errorCount: errors.length, sourceLabel };
}

function showImportFeedback(result) {
  const feedback = pageContent.querySelector("#import-feedback");
  if (!feedback) return;
  const summary = result.imported
    ? `${result.imported} étudiant${result.imported === 1 ? "" : "s"} importé${result.imported === 1 ? "" : "s"}.`
    : "Aucun étudiant valide à importer.";
  const shownErrors = result.errors.slice(0, 10);
  feedback.hidden = false;
  feedback.innerHTML = `${result.sourceLabel ? `<p><strong>Analyse :</strong> ${esc(result.sourceLabel)}</p>` : ""}<strong>${esc(summary)}</strong>${result.missingHeaders?.length ? `<p>Colonnes obligatoires manquantes : ${result.missingHeaders.map(header => esc(header)).join(", ")}.</p>` : ""}${result.skipped ? `<p>${result.skipped} ligne${result.skipped === 1 ? "" : "s"} ignorée${result.skipped === 1 ? "" : "s"} :</p>` : ""}${shownErrors.length ? `<ul>${shownErrors.map(error => `<li>${esc(error)}</li>`).join("")}</ul>` : ""}${result.errorCount > shownErrors.length ? `<p>… et ${result.errorCount - shownErrors.length} autre${result.errorCount - shownErrors.length === 1 ? "" : "s"} erreur${result.errorCount - shownErrors.length === 1 ? "" : "s"}.</p>` : ""}<p>Obligatoires : matricule, nom, prénom, filière. Facultatives : département, année universitaire.</p>`;
}

function exportReport() {
  const rows = [...document.querySelectorAll("#report-output tbody tr")].filter(row => !row.querySelector(".empty-state"));
  if (!rows.length) { showToast("Aucune donnée à exporter."); return; }
  const table = document.querySelector("#report-output table");
  const values = [...table.querySelectorAll("tr")].map(row => [...row.cells].map(cell => `"${cell.innerText.replace(/"/g, '""')}"`).join(";")).join("\r\n");
  downloadFile(`etat-absences-${new Date().toISOString().slice(0, 10)}.csv`, "\ufeff" + values, "text/csv;charset=utf-8");
}

async function startApplication() {
  document.getElementById("today-label").textContent = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  buildNavigation();
  pageContent.innerHTML = `<div class="page-heading"><div><p class="eyebrow">CONNEXION</p><h1>Chargement des données…</h1><p class="page-subtitle">Connexion à la base de données de l'établissement.</p></div></div>`;
  try {
    const response = await fetch("/api/state");
    const state = await response.json();
    if (!response.ok || !state.data) throw new Error(state.error || "Réponse invalide du serveur.");
    if (!state.initialized) {
      data = structuredClone(initialData);
      const seedResponse = await fetch("/api/state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ revision: state.revision, data })
      });
      const seedResult = await seedResponse.json();
      if (!seedResponse.ok) throw new Error(seedResult.error || "Impossible d'initialiser la base de données.");
      serverRevision = seedResult.revision;
    } else {
      data = state.data;
      serverRevision = state.revision;
    }
    serverReady = true;
    setStorageStatus("Base de données synchronisée", true);
    renderPage();
  } catch (error) {
    serverReady = false;
    setStorageStatus("Serveur indisponible", false);
    console.error("Impossible de charger la base de données.", error);
    pageContent.innerHTML = `<div class="page-heading"><div><p class="eyebrow">CONNEXION IMPOSSIBLE</p><h1>Serveur indisponible</h1><p class="page-subtitle">L'application ne peut pas accéder à la base de données. Démarrez le serveur avec <code>python server.py</code>, puis réessayez.</p><button class="button button-primary" id="retry-connection">Réessayer</button></div></div>`;
    pageContent.querySelector("#retry-connection").addEventListener("click", startApplication);
  }
}

startApplication();
