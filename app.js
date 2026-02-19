const STORAGE_KEY = "attendance-app-v1";

const state = loadState();

const classForm = document.getElementById("class-form");
const studentForm = document.getElementById("student-form");
const classSelect = document.getElementById("class-select");
const attendanceClassSelect = document.getElementById("attendance-class");
const attendanceDateInput = document.getElementById("attendance-date");
const attendanceList = document.getElementById("attendance-list");
const saveAttendanceBtn = document.getElementById("save-attendance");
const exportCsvBtn = document.getElementById("export-csv");
const summary = document.getElementById("summary");
const studentRowTemplate = document.getElementById("student-row-template");

attendanceDateInput.value = toISODate(new Date());

classForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const classNameInput = document.getElementById("class-name");
  const name = classNameInput.value.trim();

  if (!name) return;

  state.classes.push({ id: crypto.randomUUID(), name, students: [] });
  classNameInput.value = "";
  persist();
  renderAll();
});

studentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const studentNameInput = document.getElementById("student-name");
  const name = studentNameInput.value.trim();
  const classId = classSelect.value;

  const selectedClass = state.classes.find((item) => item.id === classId);
  if (!selectedClass || !name) return;

  selectedClass.students.push({ id: crypto.randomUUID(), name });
  studentNameInput.value = "";
  persist();
  renderAll();
});

attendanceClassSelect.addEventListener("change", renderAttendanceList);
attendanceDateInput.addEventListener("change", renderAttendanceList);

saveAttendanceBtn.addEventListener("click", () => {
  const classId = attendanceClassSelect.value;
  const date = attendanceDateInput.value;

  if (!classId || !date) return;

  const rows = [...attendanceList.querySelectorAll(".student-row")];
  if (!rows.length) return;

  rows.forEach((row) => {
    const studentId = row.dataset.studentId;
    const status = row.querySelector(".status-select").value;
    const key = makeAttendanceKey(classId, date, studentId);
    state.records[key] = { classId, date, studentId, status };
  });

  persist();
  renderSummary();
  alert("Attendance saved locally.");
});

exportCsvBtn.addEventListener("click", () => {
  const entries = Object.values(state.records);
  if (!entries.length) {
    alert("No attendance records to export.");
    return;
  }

  const header = "Class,Date,Student,Status";
  const lines = entries.map((entry) => {
    const className = state.classes.find((c) => c.id === entry.classId)?.name || "Unknown";
    const studentName =
      state.classes
        .find((c) => c.id === entry.classId)
        ?.students.find((s) => s.id === entry.studentId)?.name || "Unknown";
    return [className, entry.date, studentName, entry.status]
      .map((value) => `"${String(value).replace(/"/g, '""')}"`)
      .join(",");
  });

  const csv = [header, ...lines].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `attendance-${toISODate(new Date())}.csv`;
  link.click();
  URL.revokeObjectURL(url);
});

function renderAll() {
  renderClassOptions();
  renderAttendanceList();
  renderSummary();
}

function renderClassOptions() {
  const options = state.classes
    .map((item) => `<option value="${item.id}">${item.name}</option>`)
    .join("");

  classSelect.innerHTML = options;
  attendanceClassSelect.innerHTML = options;
}

function renderAttendanceList() {
  attendanceList.innerHTML = "";
  const classId = attendanceClassSelect.value;
  const date = attendanceDateInput.value;
  const selectedClass = state.classes.find((item) => item.id === classId);

  if (!selectedClass) {
    attendanceList.innerHTML = '<p class="empty">Add a class to start marking attendance.</p>';
    return;
  }

  if (!selectedClass.students.length) {
    attendanceList.innerHTML = '<p class="empty">Add students to this class first.</p>';
    return;
  }

  selectedClass.students.forEach((student) => {
    const row = studentRowTemplate.content.firstElementChild.cloneNode(true);
    row.dataset.studentId = student.id;
    row.querySelector(".student-name").textContent = student.name;

    const key = makeAttendanceKey(classId, date, student.id);
    const status = state.records[key]?.status || "present";
    row.querySelector(".status-select").value = status;

    attendanceList.appendChild(row);
  });
}

function renderSummary() {
  const totals = { present: 0, absent: 0, late: 0 };
  Object.values(state.records).forEach((record) => {
    totals[record.status] += 1;
  });

  summary.innerHTML = `
    <div class="summary-grid">
      <div><strong>Classes:</strong> ${state.classes.length}</div>
      <div><strong>Total Records:</strong> ${Object.keys(state.records).length}</div>
      <div><strong>Present:</strong> ${totals.present}</div>
      <div><strong>Absent:</strong> ${totals.absent}</div>
      <div><strong>Late:</strong> ${totals.late}</div>
    </div>
  `;
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return { classes: [], records: {} };

  try {
    const parsed = JSON.parse(raw);
    return {
      classes: Array.isArray(parsed.classes) ? parsed.classes : [],
      records: parsed.records && typeof parsed.records === "object" ? parsed.records : {}
    };
  } catch {
    return { classes: [], records: {} };
  }
}

function makeAttendanceKey(classId, date, studentId) {
  return `${classId}::${date}::${studentId}`;
}

function toISODate(date) {
  return date.toISOString().slice(0, 10);
}

renderAll();
