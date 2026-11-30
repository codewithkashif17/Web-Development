"use strict";

const storageKeys = {
  assignments: "kustStudyDesk.assignments",
  tasks: "kustStudyDesk.tasks",
  labs: "kustStudyDesk.labs",
  timetable: "kustStudyDesk.timetable",
  theme: "kustStudyDesk.theme",
};

const repositoryUrl = "https://github.com/codewithkashif17/Web-Development";
const courses = [
  {
    id: "web-development",
    name: "Web Development",
    code: "CS371",
    icon: "bi-code-slash",
    description: "Build responsive, accessible websites with HTML, CSS, JavaScript, and Bootstrap.",
    material: "Bootstrap 5 documentation",
    materialUrl: "https://getbootstrap.com/docs/5.3/",
    labs: ["lab-08", "lab-09"],
  },
  {
    id: "requirements",
    name: "Software Requirements Engineering",
    code: "CS352",
    icon: "bi-diagram-3",
    description: "Explore stakeholder needs, requirements, use cases, and software specifications.",
    material: "NASA Systems Engineering Handbook",
    materialUrl: "https://www.nasa.gov/reference/systems-engineering-handbook/",
    labs: [],
  },
  {
    id: "advanced-programming",
    name: "Advanced Programming",
    code: "",
    icon: "bi-braces",
    description: "Strengthen programming fundamentals through structured, maintainable solutions.",
    material: "MDN JavaScript Guide",
    materialUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
    labs: ["lab-10"],
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    code: "",
    icon: "bi-cpu",
    description: "Study data, model training, and the ideas behind machine learning systems.",
    material: "Google Machine Learning Crash Course",
    materialUrl: "https://developers.google.com/machine-learning/crash-course",
    labs: [],
  },
  {
    id: "computer-networks",
    name: "Computer Networks",
    code: "",
    icon: "bi-router",
    description: "Review network layers, protocols, addressing, and how the internet works.",
    material: "MDN HTTP overview",
    materialUrl: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
    labs: [],
  },
];

const defaultLabs = [
  {
    id: "lab-08",
    number: "Lab 08",
    title: "Building a Responsive Website with Bootstrap",
    subjectId: "web-development",
    instructions: "Continue the lecture HTML file. Complete a responsive Bootstrap 5 navbar with brand, links, dropdown, search, and mobile toggle; arrange three image cards with headings, descriptions, buttons, and the responsive grid; use Bootstrap text, color, spacing, and icon utilities; add an intro header and a contact/social footer.",
    resourceLabel: "Project repository",
    resourceUrl: repositoryUrl,
    completed: true,
  },
  {
    id: "lab-09",
    number: "Lab 09",
    title: "Deploy with Vercel",
    subjectId: "web-development",
    instructions: "Connect a GitHub repository to Vercel, publish the site, and check the live layout on different screens.",
    resourceLabel: "Vercel documentation",
    resourceUrl: "https://vercel.com/docs",
    completed: false,
  },
  {
    id: "lab-10",
    number: "Lab 10",
    title: "JavaScript Fundamentals",
    subjectId: "advanced-programming",
    instructions: "Practice variables, types, arrays, objects, methods, and simple conditional logic.",
    resourceLabel: "JavaScript guide",
    resourceUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
    completed: false,
  },
];

const notes = [
  {
    courseId: "web-development",
    topics: ["Semantic HTML and accessible forms", "Bootstrap grid and responsive breakpoints", "CSS layout and JavaScript events"],
    resources: [
      { label: "Bootstrap grid guide", url: "https://getbootstrap.com/docs/5.3/layout/grid/" },
      { label: "MDN HTML guide", url: "https://developer.mozilla.org/en-US/docs/Learn/HTML" },
    ],
  },
  {
    courseId: "requirements",
    topics: ["Stakeholder needs and elicitation", "Functional and quality requirements", "Use cases and traceability"],
    resources: [
      { label: "NASA handbook PDF", url: "https://www.nasa.gov/wp-content/uploads/2018/09/nasa_systems_engineering_handbook_0.pdf" },
      { label: "NASA handbook overview", url: "https://www.nasa.gov/reference/systems-engineering-handbook/" },
    ],
  },
  {
    courseId: "advanced-programming",
    topics: ["Functions, scope, and data structures", "Object-oriented design", "Testing and readable code"],
    resources: [
      { label: "JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" },
    ],
  },
  {
    courseId: "machine-learning",
    topics: ["Training data and features", "Supervised and unsupervised learning", "Model evaluation and overfitting"],
    resources: [
      { label: "Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course" },
    ],
  },
  {
    courseId: "computer-networks",
    topics: ["OSI and TCP/IP models", "IP addressing and routing", "DNS, HTTP, and transport protocols"],
    resources: [
      { label: "MDN HTTP overview", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview" },
    ],
  },
];

const projects = [
  {
    title: "Personal Portfolio Website",
    description: "A personal introduction, skills summary, and showcase of software engineering work.",
    stack: "HTML · CSS · JavaScript · Bootstrap",
    status: "Portfolio content carried forward",
    image: "assets/images/responsive-design.jpg",
    imageAlt: "A laptop displaying a web development workspace",
    repository: "https://github.com/codewithkashif17/simple-html-css-portfolio",
  },
  {
    title: "School Management System",
    description: "An academic project concept for organizing students, staff, and school administration.",
    stack: "Planned: HTML · CSS · JavaScript · Bootstrap 5",
    status: "Concept",
    image: "assets/images/team-collaboration.jpg",
    imageAlt: "Students collaborating around laptops",
  },
  {
    title: "Web Application Prototype",
    description: "A practical project idea centered on reusable page layouts and organized application flows.",
    stack: "Planned: HTML · CSS · JavaScript · Bootstrap 5",
    status: "Idea",
    image: "assets/images/web-deployment.jpg",
    imageAlt: "A workspace with laptops and study materials",
  },
  {
    title: "Study Desk Dashboard",
    description: "This lightweight semester planner for courses, labs, assignments, notes, and study tasks.",
    stack: "HTML · CSS · JavaScript · Bootstrap 5",
    status: "In progress",
    image: "assets/images/responsive-design.jpg",
    imageAlt: "A workspace with laptops and study materials",
    repository: repositoryUrl,
  },
];

const statusMessage = document.querySelector("#statusMessage");
let messageTimer;

function showMessage(message) {
  statusMessage.textContent = message;
  statusMessage.hidden = false;
  window.clearTimeout(messageTimer);
  messageTimer = window.setTimeout(() => {
    statusMessage.hidden = true;
  }, 3500);
}

function readStoredValue(key, fallback, isValid) {
  try {
    const stored = localStorage.getItem(key);
    if (stored === null) return fallback;

    const value = JSON.parse(stored);
    if (!isValid(value)) throw new TypeError(`Unexpected saved data for ${key}.`);
    return value;
  } catch (error) {
    console.error(`Unable to read saved data for "${key}".`, error);
    showMessage("Some saved data could not be loaded. Check browser storage and refresh.");
    return fallback;
  }
}

function saveStoredValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Unable to save data for "${key}".`, error);
    showMessage("Your change could not be saved. Check that browser storage is available.");
    return false;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function localDateValue(date = new Date()) {
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}

function formatDate(value) {
  if (!value) return "No date";
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

function getCourse(courseId) {
  return courses.find((course) => course.id === courseId);
}

function courseName(courseId) {
  return getCourse(courseId)?.name ?? "Unknown course";
}

function fillCourseSelect(selectId) {
  const select = document.querySelector(`#${selectId}`);
  select.innerHTML = [
    '<option value="">Choose a subject</option>',
    ...courses.map((course) => `<option value="${course.id}">${escapeHtml(course.name)}</option>`),
  ].join("");
}

let assignments = readStoredValue(storageKeys.assignments, [], Array.isArray);
let tasks = readStoredValue(storageKeys.tasks, [], Array.isArray);
let labs = readStoredValue(storageKeys.labs, defaultLabs, (value) => (
  Array.isArray(value) && value.every((lab) => defaultLabs.some((item) => item.id === lab.id))
));
let timetable = readStoredValue(storageKeys.timetable, [], Array.isArray);

function renderCourses() {
  const courseList = document.querySelector("#courseList");
  courseList.innerHTML = courses.map((course) => {
    const relatedLabs = course.labs.length
      ? course.labs.map((labId) => {
        const lab = labs.find((item) => item.id === labId);
        return lab ? `<a class="resource-link" href="#${lab.id}">${escapeHtml(lab.number)}</a>` : "";
      }).join("")
      : '<span class="text-secondary small">No labs listed</span>';

    return `
      <div class="col-md-6 col-xxl-4 course-result">
        <article class="course-card d-flex flex-column h-100">
          <span class="course-icon"><i class="bi ${course.icon}" aria-hidden="true"></i></span>
          <div class="d-flex align-items-start justify-content-between gap-2 mb-2">
            <h3 class="mb-0">${escapeHtml(course.name)}</h3>
            <span class="course-code">${escapeHtml(course.code || "Code not provided")}</span>
          </div>
          <p>${escapeHtml(course.description)}</p>
          <div class="course-links">
            <a class="resource-link" href="${course.materialUrl}" target="_blank" rel="noreferrer">
              <i class="bi bi-book me-1" aria-hidden="true"></i>Materials
            </a>
            <a class="resource-link" href="#assignments">Assignments</a>
            <a class="resource-link" href="#notes">Notes</a>
            ${relatedLabs}
          </div>
        </article>
      </div>
    `;
  }).join("");
}

function renderLabs() {
  const labList = document.querySelector("#labList");
  labList.innerHTML = labs.map((lab) => `
    <div class="col-md-6 col-xxl-4">
      <article class="lab-card" id="${escapeHtml(lab.id)}">
        <div class="lab-topline">
          <span class="eyebrow mb-0">${escapeHtml(lab.number)} · ${escapeHtml(courseName(lab.subjectId))}</span>
          <span class="status-pill ${lab.completed ? "done" : "pending"}">
            ${lab.completed ? "Completed" : "In progress"}
          </span>
        </div>
        <h3>${escapeHtml(lab.title)}</h3>
        <p>${escapeHtml(lab.instructions)}</p>
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
          <a class="resource-link" href="${lab.resourceUrl}" target="_blank" rel="noreferrer">
            <i class="bi bi-box-arrow-up-right me-1" aria-hidden="true"></i>${escapeHtml(lab.resourceLabel)}
          </a>
          <button
            class="btn btn-sm ${lab.completed ? "btn-outline-secondary" : "btn-outline-primary"} lab-toggle"
            type="button"
            data-action="toggle-lab"
            data-lab-id="${escapeHtml(lab.id)}"
          >
            ${lab.completed ? "Mark in progress" : "Mark complete"}
          </button>
        </div>
      </article>
    </div>
  `).join("");
  document.querySelector("#completedLabCount").textContent = labs.filter((lab) => lab.completed).length;
}

function renderNotes() {
  const noteList = document.querySelector("#noteList");
  noteList.innerHTML = notes.map((note) => {
    const course = getCourse(note.courseId);
    const topics = note.topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join("");
    const resources = note.resources.map((resource) => {
      const pdfIcon = resource.url.toLowerCase().endsWith(".pdf")
        ? '<i class="bi bi-file-earmark-pdf me-1" aria-hidden="true"></i>'
        : '<i class="bi bi-box-arrow-up-right me-1" aria-hidden="true"></i>';
      return `<a class="resource-link me-3" href="${resource.url}" target="_blank" rel="noreferrer">${pdfIcon}${escapeHtml(resource.label)}</a>`;
    }).join("");

    return `
      <div class="col-md-6 col-xxl-4 note-result">
        <article class="note-card h-100">
          <div class="note-topline">
            <span class="course-icon"><i class="bi ${course.icon}" aria-hidden="true"></i></span>
            <h3 class="mb-0">${escapeHtml(course.name)}</h3>
            <span class="course-code">${escapeHtml(course.code || "Semester 5")}</span>
          </div>
          <p class="small fw-semibold mb-2">Topics &amp; key concepts</p>
          <ul class="small text-secondary ps-3 mb-3">${topics}</ul>
          <div>${resources}</div>
        </article>
      </div>
    `;
  }).join("");
}

function renderProjects() {
  document.querySelector("#projectList").innerHTML = projects.map((project) => {
    const repositoryLink = project.repository
      ? `<a class="resource-link" href="${project.repository}" target="_blank" rel="noreferrer"><i class="bi bi-github me-1" aria-hidden="true"></i>Repository</a>`
      : '<span class="small text-secondary">Repository not added</span>';
    const liveLink = project.live
      ? `<a class="resource-link" href="${project.live}" target="_blank" rel="noreferrer"><i class="bi bi-box-arrow-up-right me-1" aria-hidden="true"></i>Live project</a>`
      : '<span class="small text-secondary">Not deployed</span>';

    return `
      <div class="col-md-6 col-xxl-4">
        <article class="project-card overflow-hidden">
          <img class="project-image" src="${project.image}" alt="${escapeHtml(project.imageAlt)}" loading="lazy" />
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start gap-2">
              <h3>${escapeHtml(project.title)}</h3>
              <span class="status-pill">${escapeHtml(project.status)}</span>
            </div>
            <p>${escapeHtml(project.description)}</p>
            <p class="project-stack">${escapeHtml(project.stack)}</p>
            <div class="project-links mt-auto">${repositoryLink}${liveLink}</div>
          </div>
        </article>
      </div>
    `;
  }).join("");
}

function renderAssignments() {
  const list = document.querySelector("#assignmentList");
  const empty = document.querySelector("#assignmentEmpty");
  const sorted = [...assignments].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  list.innerHTML = sorted.map((assignment) => `
    <div class="col-md-6">
      <article class="surface-card p-3 h-100 d-flex flex-column">
        <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
          <h3 class="h6 mb-0">${escapeHtml(assignment.title)}</h3>
          <span class="status-pill ${assignment.status === "submitted" ? "done" : "pending"}">
            ${assignment.status === "submitted" ? "Submitted" : "Pending"}
          </span>
        </div>
        <p class="small text-secondary mb-2">${escapeHtml(courseName(assignment.subjectId))} · Due ${escapeHtml(formatDate(assignment.dueDate))}</p>
        <p class="small mb-3">${escapeHtml(assignment.description)}</p>
        <div class="d-flex gap-2 mt-auto">
          <button class="btn btn-sm btn-outline-primary" type="button" data-action="edit-assignment" data-id="${escapeHtml(assignment.id)}">
            <i class="bi bi-pencil me-1" aria-hidden="true"></i>Edit
          </button>
          <button class="btn btn-sm btn-outline-danger" type="button" data-action="delete-assignment" data-id="${escapeHtml(assignment.id)}">
            <i class="bi bi-trash me-1" aria-hidden="true"></i>Delete
          </button>
        </div>
      </article>
    </div>
  `).join("");
  empty.hidden = assignments.length > 0;
  document.querySelector("#pendingAssignmentCount").textContent = assignments
    .filter((assignment) => assignment.status === "pending").length;
}

function renderTasks() {
  const list = document.querySelector("#taskList");
  const empty = document.querySelector("#taskEmpty");
  const sorted = [...tasks].sort((a, b) => (
    Number(a.completed) - Number(b.completed) || a.date.localeCompare(b.date)
  ));
  list.innerHTML = sorted.map((task) => `
    <article class="task-row ${task.completed ? "completed" : ""}">
      <input
        class="task-complete"
        id="task-${escapeHtml(task.id)}"
        type="checkbox"
        data-action="toggle-task"
        data-id="${escapeHtml(task.id)}"
        ${task.completed ? "checked" : ""}
      />
      <label class="task-copy" for="task-${escapeHtml(task.id)}">
        <span class="task-title d-block">${escapeHtml(task.title)}</span>
        <span class="task-meta">${escapeHtml(courseName(task.subjectId))} · ${escapeHtml(formatDate(task.date))}</span>
      </label>
      <span class="priority-pill ${escapeHtml(task.priority)}">${escapeHtml(task.priority)} priority</span>
      <button class="btn btn-sm btn-link text-danger" type="button" data-action="delete-task" data-id="${escapeHtml(task.id)}" aria-label="Delete ${escapeHtml(task.title)}">
        <i class="bi bi-trash" aria-hidden="true"></i>
      </button>
    </article>
  `).join("");
  empty.hidden = tasks.length > 0;
  const completed = tasks.filter((task) => task.completed).length;
  document.querySelector("#taskProgress").textContent = tasks.length
    ? `${completed} of ${tasks.length} complete`
    : "";
  document.querySelector("#openTaskCount").textContent = tasks.filter((task) => !task.completed).length;
}

function renderUpcoming() {
  const upcoming = [
    ...assignments
      .filter((assignment) => assignment.status === "pending")
      .map((assignment) => ({
        title: assignment.title,
        subject: courseName(assignment.subjectId),
        date: assignment.dueDate,
        type: "Assignment",
        href: "#assignments",
      })),
    ...tasks
      .filter((task) => !task.completed)
      .map((task) => ({
        title: task.title,
        subject: courseName(task.subjectId),
        date: task.date,
        type: "Study task",
        href: "#tasks",
      })),
  ].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);

  document.querySelector("#upcomingList").innerHTML = upcoming.map((item) => `
    <li>
      <div>
        <a class="upcoming-title text-reset text-decoration-none" href="${item.href}">${escapeHtml(item.title)}</a>
        <div class="upcoming-meta">${escapeHtml(item.subject)} · ${escapeHtml(item.type)}</div>
      </div>
      <span class="small text-secondary">${escapeHtml(formatDate(item.date))}</span>
    </li>
  `).join("");
  document.querySelector("#upcomingEmpty").hidden = upcoming.length > 0;
}

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function renderTimetable() {
  const sorted = [...timetable].sort((a, b) => (
    weekdays.indexOf(a.day) - weekdays.indexOf(b.day) || a.time.localeCompare(b.time)
  ));
  document.querySelector("#scheduleList").innerHTML = sorted.map((slot) => `
    <tr>
      <td>${escapeHtml(slot.day)}</td>
      <td>${escapeHtml(slot.time)}</td>
      <td>${escapeHtml(courseName(slot.subjectId))}</td>
      <td>${escapeHtml(slot.room)}</td>
      <td class="text-end">
        <button class="btn btn-sm btn-link text-danger" type="button" data-action="delete-schedule" data-id="${escapeHtml(slot.id)}" aria-label="Delete ${escapeHtml(slot.day)} ${escapeHtml(courseName(slot.subjectId))} class">
          <i class="bi bi-trash" aria-hidden="true"></i>
        </button>
      </td>
    </tr>
  `).join("");
  document.querySelector("#scheduleEmpty").hidden = timetable.length > 0;
}

function renderAll() {
  renderCourses();
  renderLabs();
  renderNotes();
  renderProjects();
  renderAssignments();
  renderTasks();
  renderTimetable();
  renderUpcoming();
  document.querySelector("#subjectCount").textContent = courses.length;
}

function filterCards(inputId, cardSelector, emptyId) {
  const query = document.querySelector(`#${inputId}`).value.trim().toLocaleLowerCase();
  const cards = [...document.querySelectorAll(cardSelector)];
  let visible = 0;
  cards.forEach((card) => {
    const matches = card.textContent.toLocaleLowerCase().includes(query);
    card.classList.toggle("d-none", !matches);
    if (matches) visible += 1;
  });
  document.querySelector(`#${emptyId}`).classList.toggle("d-none", visible > 0);
}

function resetAssignmentForm() {
  const form = document.querySelector("#assignmentForm");
  form.reset();
  document.querySelector("#assignmentId").value = "";
  document.querySelector("#assignmentFormTitle").textContent = "Add an assignment";
  document.querySelector("#assignmentSubmit").innerHTML = '<i class="bi bi-plus-lg me-1" aria-hidden="true"></i> Add assignment';
  document.querySelector("#cancelAssignmentEdit").classList.add("d-none");
}

document.querySelector("#assignmentForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const id = document.querySelector("#assignmentId").value;
  const assignment = {
    id: id || makeId(),
    title: document.querySelector("#assignmentTitle").value.trim(),
    subjectId: document.querySelector("#assignmentSubject").value,
    description: document.querySelector("#assignmentDescription").value.trim(),
    dueDate: document.querySelector("#assignmentDueDate").value,
    status: document.querySelector("#assignmentStatus").value,
  };
  if (!assignment.title || !assignment.description || !getCourse(assignment.subjectId)) {
    showMessage("Enter an assignment title, description, and valid subject.");
    return;
  }
  const next = id
    ? assignments.map((item) => item.id === id ? assignment : item)
    : [...assignments, assignment];

  if (saveStoredValue(storageKeys.assignments, next)) {
    assignments = next;
    resetAssignmentForm();
    renderAssignments();
    renderUpcoming();
    showMessage(id ? "Assignment updated." : "Assignment added.");
  }
});

document.querySelector("#cancelAssignmentEdit").addEventListener("click", resetAssignmentForm);

document.querySelector("#assignmentList").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const assignment = assignments.find((item) => item.id === button.dataset.id);
  if (!assignment) return;

  if (button.dataset.action === "edit-assignment") {
    document.querySelector("#assignmentId").value = assignment.id;
    document.querySelector("#assignmentTitle").value = assignment.title;
    document.querySelector("#assignmentSubject").value = assignment.subjectId;
    document.querySelector("#assignmentDescription").value = assignment.description;
    document.querySelector("#assignmentDueDate").value = assignment.dueDate;
    document.querySelector("#assignmentStatus").value = assignment.status;
    document.querySelector("#assignmentFormTitle").textContent = "Edit assignment";
    document.querySelector("#assignmentSubmit").innerHTML = '<i class="bi bi-check-lg me-1" aria-hidden="true"></i> Save changes';
    document.querySelector("#cancelAssignmentEdit").classList.remove("d-none");
    document.querySelector("#assignmentTitle").focus();
    return;
  }

  if (button.dataset.action === "delete-assignment" && window.confirm(`Delete "${assignment.title}"?`)) {
    const next = assignments.filter((item) => item.id !== assignment.id);
    if (saveStoredValue(storageKeys.assignments, next)) {
      assignments = next;
      renderAssignments();
      renderUpcoming();
      showMessage("Assignment deleted.");
    }
  }
});

document.querySelector("#taskForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const task = {
    id: makeId(),
    title: document.querySelector("#taskTitle").value.trim(),
    subjectId: document.querySelector("#taskSubject").value,
    priority: document.querySelector("#taskPriority").value,
    date: document.querySelector("#taskDate").value,
    completed: false,
  };
  if (!task.title || !getCourse(task.subjectId)) {
    showMessage("Enter a task title and choose a valid subject.");
    return;
  }
  const next = [...tasks, task];
  if (saveStoredValue(storageKeys.tasks, next)) {
    tasks = next;
    form.reset();
    document.querySelector("#taskDate").value = localDateValue();
    renderTasks();
    renderUpcoming();
    showMessage("Study task added.");
  }
});

document.querySelector("#taskList").addEventListener("change", (event) => {
  const checkbox = event.target.closest('input[data-action="toggle-task"]');
  if (!checkbox) return;

  const next = tasks.map((task) => task.id === checkbox.dataset.id
    ? { ...task, completed: checkbox.checked }
    : task);
  if (saveStoredValue(storageKeys.tasks, next)) {
    tasks = next;
    renderTasks();
    renderUpcoming();
  } else {
    checkbox.checked = !checkbox.checked;
  }
});

document.querySelector("#taskList").addEventListener("click", (event) => {
  const button = event.target.closest('button[data-action="delete-task"]');
  if (!button) return;
  const next = tasks.filter((task) => task.id !== button.dataset.id);
  if (saveStoredValue(storageKeys.tasks, next)) {
    tasks = next;
    renderTasks();
    renderUpcoming();
    showMessage("Study task deleted.");
  }
});

document.querySelector("#labList").addEventListener("click", (event) => {
  const button = event.target.closest('button[data-action="toggle-lab"]');
  if (!button) return;
  const next = labs.map((lab) => lab.id === button.dataset.labId
    ? { ...lab, completed: !lab.completed }
    : lab);
  if (saveStoredValue(storageKeys.labs, next)) {
    labs = next;
    renderLabs();
    renderCourses();
    showMessage("Lab progress saved.");
  }
});

document.querySelector("#scheduleForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const slot = {
    id: makeId(),
    subjectId: document.querySelector("#scheduleSubject").value,
    day: document.querySelector("#scheduleDay").value,
    time: document.querySelector("#scheduleTime").value,
    room: document.querySelector("#scheduleRoom").value.trim(),
  };
  if (!getCourse(slot.subjectId) || !weekdays.includes(slot.day) || !slot.room) {
    showMessage("Complete each timetable field with a valid value.");
    return;
  }
  const next = [...timetable, slot];
  if (saveStoredValue(storageKeys.timetable, next)) {
    timetable = next;
    form.reset();
    renderTimetable();
    showMessage("Class added to your timetable.");
  }
});

document.querySelector("#scheduleList").addEventListener("click", (event) => {
  const button = event.target.closest('button[data-action="delete-schedule"]');
  if (!button) return;
  const next = timetable.filter((slot) => slot.id !== button.dataset.id);
  if (saveStoredValue(storageKeys.timetable, next)) {
    timetable = next;
    renderTimetable();
    showMessage("Class removed from your timetable.");
  }
});

document.querySelector("#courseSearch").addEventListener("input", () => {
  filterCards("courseSearch", ".course-result", "courseSearchEmpty");
});

document.querySelector("#noteSearch").addEventListener("input", () => {
  filterCards("noteSearch", ".note-result", "noteSearchEmpty");
});

function applyTheme(theme) {
  const selectedTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = selectedTheme;
  const button = document.querySelector("#themeToggle");
  const darkMode = selectedTheme === "dark";
  button.setAttribute("aria-label", `Switch to ${darkMode ? "light" : "dark"} mode`);
  button.innerHTML = darkMode
    ? '<i class="bi bi-sun" aria-hidden="true"></i><span class="d-none d-sm-inline">Light mode</span>'
    : '<i class="bi bi-moon-stars" aria-hidden="true"></i><span class="d-none d-sm-inline">Dark mode</span>';
}

function readTheme() {
  try {
    return localStorage.getItem(storageKeys.theme) === "dark" ? "dark" : "light";
  } catch (error) {
    console.error("Unable to read the saved theme.", error);
    showMessage("Theme preference could not be loaded.");
    return "light";
  }
}

applyTheme(readTheme());
document.querySelector("#themeToggle").addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(storageKeys.theme, nextTheme);
    applyTheme(nextTheme);
  } catch (error) {
    console.error("Unable to save the selected theme.", error);
    showMessage("Theme preference could not be saved.");
  }
});

fillCourseSelect("assignmentSubject");
fillCourseSelect("taskSubject");
fillCourseSelect("scheduleSubject");
document.querySelector("#taskDate").value = localDateValue();
document.querySelector("#currentYear").textContent = new Date().getFullYear();
renderAll();
