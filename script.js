const projectData = {
  "digital-home-record": {
    title: "Digital Home Record",
    documentTitle: "Digital Work Record (DWR)",
    description: "Digital Work Record is a browser-based record management interface designed to keep everyday information organised in one place. The supplied dashboard presents separate record categories for Home, Grocery and Work, along with quick actions and a saved-records area.",
    problem: "Everyday home, grocery, and work records are often scattered across physical notes or disconnected files, making it difficult to categorize entries, track summaries, and export records cleanly.",
    objective: "Provide a clean, unified web interface where users can sign in, select record categories (Home Record, Grocery, and Work), add entries quickly, track category summary counters, review saved history, and export data to CSV.",
    features: ["Login and account-creation interface with form feedback.","Dashboard greeting and user avatar based on locally stored user information.","Record-type selector for Home Record, Grocery and Work entries.","Quick Add action for adding a record without navigating away.","Summary counters for home records, grocery items and saved work types.","Saved Records area and a See History control.","Export CSV action for taking record data outside the interface."],
    tech: ["HTML","CSS","JavaScript","Bootstrap 5","Browser localStorage","API integration (referenced endpoint: localhost:8080/api)"],
    workflow: ["Open the login page and enter account details.","Move to the dashboard and choose a record category.","Add or view entries in the record interface.","Review saved records and use the export/history controls when needed."],
    outcome: "Delivered the frontend login (index.html) and interactive record-management dashboard (dashboard.html) supporting Home, Grocery, and Work categories, summary counters, history controls, and CSV export UI.",
  },
  "srec-timetable-generator-portal": {
    title: "SREC Timetable Generator Portal",
    documentTitle: "SREC Timetable Portal",
    description: "SREC Timetable Portal is a web-based system for managing academic timetable information. The supplied Flask application supports role-based access for administrators, faculty and students, and provides administrator workflows to select academic details, assign faculty, generate a timetable, edit slots and approve a timetable.",
    problem: "Manual academic timetable scheduling across multiple departments, years, semesters, sections, and faculty assignments is time-consuming and highly susceptible to section overlaps, faculty clashes, and consecutive period conflicts.",
    objective: "Automate academic timetable generation across weekdays and eight periods per day with clash detection, role-based SREC authentication, slot editing, and database-backed approval workflows — reducing 80% of manual scheduling.",
    features: ["Login restricted to SREC email addresses, with role identification for admin, faculty and student.","Admin dashboard displaying departments, recent timetable information and counts for faculty, students and active approved timetables.","Course retrieval by department, year, semester and number of sections.","Faculty assignment management for courses and sections.","Timetable generation across weekdays and eight periods per day.","Placement checks for occupied section slots, faculty clashes, consecutive periods and course/lab placement.","View and edit generated timetable slots before approval.","Approve timetable workflow that marks the selected timetable as active in the database.","Database schema for departments, users, faculty, students, courses, course-faculty assignments and timetable slots."],
    tech: ["Python","Flask","MySQL Connector","MySQL","HTML / Jinja Templates","CSS","JavaScript"],
    workflow: ["An authorised user signs in with an SREC email address.","The administrator selects department, year, semester and sections.","Courses and faculty assignments are retrieved and configured.","The system generates a draft timetable and displays it for review.","The administrator can update slots and approve the timetable.","Approved timetable records are stored with approval metadata."],
    outcome: "Implemented a role-based Flask and MySQL timetable generation system that reduces 80% of manual scheduling through clash-aware slot placement, admin review/edit workflows, and persistent approval status.",
  },
  "global-trotter": {
    title: "Global Trotter",
    documentTitle: "GlobeTrotter – Smart Trip Planner",
    description: "GlobeTrotter helps a signed-in user plan journeys by destination or by budget. The application stores trip information, supports selecting tourist places and custom places, calculates trip estimates, and provides a dashboard and trip-history view.",
    problem: "Travelers often lack a single organized tool to balance destination discovery, budget limits, nearby attraction distances, interactive map visualization, and trip cost estimation.",
    objective: "Build an authenticated trip-planning web application that lets users plan trips by destination or budget, compute nearby destination distances using Haversine formulas, visualize plans on Leaflet maps, estimate costs, and track trip history.",
    features: ["User registration, login, logout and password reset flows.","Dashboard showing upcoming and completed trips, with a countdown for the next upcoming trip.","Plan by Destination: trip name, starting location, destination, date, number of days and selected tourist places.","Add custom places to a trip and view the plan on a Leaflet map.","Plan by Budget: suggest destinations whose estimated travel, food and accommodation costs fit the entered budget.","Nearby destination search using latitude/longitude and Haversine distance calculation.","Trip cost breakdown and save-trip API that records selected places.","Trip History page for reviewing saved journeys."],
    tech: ["Python","Flask","MySQL Connector","MySQL","HTML / Jinja Templates","CSS","JavaScript","Leaflet Maps","Werkzeug Password-Hashing"],
    workflow: ["Register or sign in to the application.","Choose Plan by Destination or Plan by Budget.","Enter travel details, choose places or set a budget.","Review the map, distance and estimated cost information.","Save the trip and later view it from the dashboard or Trip History."],
    outcome: "Built a Flask and Leaflet trip-planning application featuring secure Werkzeug authentication, destination and budget-based planning modes, Haversine distance calculation, trip cost breakdown, and trip history tracking.",
  }
};

const splash = document.getElementById('splash');
const loadingText = document.getElementById('loadingText');
const loadingBar = document.getElementById('loadingBar');
let splashTimer = setInterval(() => {
  const current = Number((loadingText.textContent.match(/\d+/) || [0])[0]);
  const next = Math.min(100, current + 5);
  loadingText.textContent = next < 100 ? `INITIALIZING EXPERIENCE · ${next}%` : 'READY TO EXPLORE';
  loadingBar.style.width = `${next}%`;
  if (next >= 100) clearInterval(splashTimer);
}, 55);

function enterPortfolio() {
  splash.classList.add('hide');
  sessionStorage.setItem('rs_splash_seen', 'true');
}
document.getElementById('exploreBtn').addEventListener('click', enterPortfolio);
document.getElementById('replayIntro').addEventListener('click', () => {
  splash.classList.remove('hide');
  loadingText.textContent = 'READY TO EXPLORE';
  loadingBar.style.width = '100%';
});
document.getElementById('soundToggle').addEventListener('click', e => {
  const on = e.currentTarget.dataset.on !== 'true';
  e.currentTarget.dataset.on = String(on);
  e.currentTarget.textContent = `Sound: ${on ? 'On' : 'Off'}`;
});
// The intro is shown on the first visit in this browser tab/session.
if (sessionStorage.getItem('rs_splash_seen') === 'true') splash.classList.add('hide');

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold:  0.12});
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const progress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}, {passive:true});
document.getElementById('year').textContent = new Date().getFullYear();

const modal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');
const list = items => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
function openProject(id) {
  const p = projectData[id];
  if (!p) return;
  modalContent.innerHTML = `
    <span class="modal-kicker">PROJECT CASE STUDY · ${p.documentTitle}</span>
    <h2 id="modalTitle">${p.title}</h2><p>${p.description}</p>
    <div class="modal-columns">
      <div class="modal-block"><h3>Problem Statement</h3><p>${p.problem}</p></div>
      <div class="modal-block"><h3>Objective</h3><p>${p.objective}</p></div>
      <div class="modal-block"><h3>Key Features</h3>${list(p.features)}</div>
      <div class="modal-block"><h3>System Workflow</h3>${list(p.workflow)}</div>
      <div class="modal-block"><h3>Technologies Used</h3><div class="modal-tech">${p.tech.map(t=>`<span>${t}</span>`).join('')}</div></div>
      <div class="modal-block"><h3>Outcome</h3><p>${p.outcome}</p></div>
    </div><p class="modal-note">${p.note}</p>`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}
document.querySelectorAll('[data-project]').forEach(btn => btn.addEventListener('click', () => openProject(btn.dataset.project)));
function closeProject() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}
document.getElementById('closeModal').addEventListener('click', closeProject);
modal.addEventListener('click', e => { if (e.target === modal) closeProject(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeProject(); });

