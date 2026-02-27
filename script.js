// LOGIN FUNCTIONALITY
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const role = document.getElementById("userRole").value;
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (role === "admin" && user === "admin" && pass === "admin123") {
        showDashboard("adminDashboard");
    } 
    else if (role === "teacher" && user === "teacher1" && pass === "teacher123") {
        showDashboard("teacherDashboard");
        document.getElementById("currentDate").innerText = new Date().toLocaleDateString();
    }
    else if (role === "student" && user === "student1" && pass === "student123") {
        showDashboard("studentDashboard");
    }
    else {
        showAlert("alertBox", "Invalid Login Details", "red");
    }
});

function showDashboard(id) {
    document.getElementById("loginSection").style.display = "none";

    document.querySelectorAll(".dashboard").forEach(d => d.style.display = "none");
    document.getElementById(id).style.display = "block";
}

function logout() {
    location.reload();
}

// SWITCH TABS
function switchTab(tabId) {
    document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
    document.querySelectorAll(".nav-tab").forEach(btn => btn.classList.remove("active"));

    document.getElementById(tabId).classList.add("active");

    document.querySelector(`[onclick="switchTab('${tabId}')"]`).classList.add("active");
}

// ALERT MESSAGE DISPLAY
function showAlert(boxId, message, color) {
    document.getElementById(boxId).innerHTML =
        `<div style="padding:10px;background:${color};color:white;border-radius:6px">${message}</div>`;
}

// ----------------------------
// ADMIN PANEL FUNCTIONS
// ----------------------------

let students = [];  
let attendanceData = {};
let resultData = {};

document.getElementById("addStudentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("studentName").value;
    let roll = document.getElementById("studentRoll").value;
    let cls = document.getElementById("studentClass").value;

    students.push({ name, roll, class: cls });

    updateStudentTable();
    showAlert("studentAlert", "Student Added Successfully!", "green");

    document.getElementById("totalStudents").innerText = students.length;
});

function updateStudentTable() {
    let body = document.getElementById("studentTableBody");
    body.innerHTML = "";

    students.forEach(s => {
        body.innerHTML += `
            <tr>
                <td>${s.roll}</td>
                <td>${s.name}</td>
                <td>${s.class}</td>
                <td><button onclick="deleteStudent('${s.roll}')">Delete</button></td>
            </tr>
        `;
    });
}

function deleteStudent(roll) {
    students = students.filter(s => s.roll !== roll);
    updateStudentTable();
    document.getElementById("totalStudents").innerText = students.length;
}

// ----------------------------
// TEACHER – ATTENDANCE
// ----------------------------

function loadAttendanceStudents() {
    const cls = document.getElementById("attendanceClass").value;

    if (!cls) {
        showAlert("attendanceAlert", "Please select a class!", "red");
        return;
    }

    let list = students.filter(s => s.class === cls);

    let table = document.getElementById("attendanceTableBody");
    table.innerHTML = "";

    list.forEach(s => {
        table.innerHTML += `
            <tr>
                <td>${s.roll}</td>
                <td>${s.name}</td>
                <td><input type="checkbox" id="att_${s.roll}"></td>
            </tr>
        `;
    });

    document.getElementById("attendanceList").classList.remove("hidden");
}

function submitAttendance() {
    let rows = document.querySelectorAll("#attendanceTableBody tr");

    rows.forEach(r => {
        let roll = r.children[0].innerText;
        let present = r.children[2].children[0].checked;

        if (!attendanceData[roll]) attendanceData[roll] = { present: 0, total: 0 };

        attendanceData[roll].total++;
        if (present) attendanceData[roll].present++;
    });

    showAlert("attendanceAlert", "Attendance Saved!", "green");
}

// ----------------------------
// TEACHER – RESULTS
// ----------------------------

document.getElementById("resultForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let roll = document.getElementById("resultRoll").value;
    let subject = document.getElementById("resultSubject").value;
    let marks = Number(document.getElementById("resultMarks").value);

    if (!resultData[roll]) resultData[roll] = [];

    resultData[roll].push({ subject, marks });

    showAlert("resultAlert", "Result Added!", "green");
});

// ----------------------------
// STUDENT DASHBOARD
// ----------------------------

function updateStudentDashboard() {
    // NOT IMPLEMENTED YET — will update after student login data
}
