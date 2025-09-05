document.addEventListener("DOMContentLoaded", function () {
  // =========================
  // SIMPLE AUTH SETUP
  // =========================
  var TOKEN_KEY = "userToken";
  var EMAIL_KEY = "userEmail";

  function hasToken() {
    return (
      (localStorage.getItem(TOKEN_KEY) && localStorage.getItem(TOKEN_KEY) !== "") ||
      (sessionStorage.getItem(TOKEN_KEY) && sessionStorage.getItem(TOKEN_KEY) !== "")
    );
  }

  function saveLogin(email) {
    localStorage.setItem(TOKEN_KEY, "token123");
    sessionStorage.setItem(TOKEN_KEY, "token123");
    if (email) localStorage.setItem(EMAIL_KEY, email);
  }

  function clearLogin() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(EMAIL_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
  }

  function tryRehydrate() {
    if (hasToken()) return;

    var email = localStorage.getItem(EMAIL_KEY);
    var ref = document.referrer || "";
    var cameFromOurApp = /dashboard\.html|courses\.html|assignments\.html|profile\.html/.test(ref);

    if (email || cameFromOurApp) {
      saveLogin(email || "user@example.com");
    }
  }

  function needLogin() {
    tryRehydrate(); // restore if possible
    if (!hasToken()) {
      window.location.href = "login.html";
    }
  }

  function skipLoginIfAlreadyIn() {
    if (hasToken()) {
      window.location.href = "dashboard.html";
    }
  }

  function doLogout() {
    clearLogin();
    window.location.href = "login.html";
  }

  // =========================
  // LOGOUT (SIDEBAR)
  // =========================
  var logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", doLogout);
  }

  // =========================
  // LOGIN PAGE
  // =========================
  var loginForm = document.getElementById("loginForm");
  if (loginForm) {
    skipLoginIfAlreadyIn();

    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("loginEmail").value;
      var pass = document.getElementById("loginPassword").value;

      if (email && pass) {
        saveLogin(email);
        window.location.href = "dashboard.html";
      } else {
        alert("Please enter both email and password!");
      }
    });
  }

  // =========================
  // SIGNUP PAGE
  // =========================
  var signupForm = document.getElementById("signupForm");
  if (signupForm) {
    skipLoginIfAlreadyIn();

    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = document.getElementById("signupName").value;
      var email = document.getElementById("signupEmail").value;
      var pass = document.getElementById("signupPassword").value;

      if (name && email && pass) {
        alert("Account created for " + name + ". Please login.");
        window.location.href = "login.html";
      } else {
        alert("Please fill all fields!");
      }
    });
  }

  // =========================
  // FORGOT PASSWORD PAGE
  // =========================
  var forgotForm = document.getElementById("forgotForm");
  if (forgotForm) {
    skipLoginIfAlreadyIn();

    forgotForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("forgotEmail").value;

      if (email) {
        alert("Reset link sent to " + email);
        window.location.href = "login.html";
      } else {
        alert("Please enter your email!");
      }
    });
  }

  // =========================
  // DASHBOARD PAGE
  // =========================
  var courseCount = document.getElementById("courseCount");
  if (courseCount) {
    needLogin();

    var stats = { courses: 3, assignments: 5, progress: 70 };
    document.getElementById("courseCount").textContent = stats.courses;
    document.getElementById("assignmentCount").textContent = stats.assignments;
    document.getElementById("progressBar").style.width = stats.progress + "%";
  }

  // =========================
  // COURSES PAGE
  // =========================
  var allCourses = document.getElementById("coursesList");
  if (allCourses) {
    needLogin();

    var courses = [
      { title: "Intro to Web Dev", desc: "Learn HTML, CSS, JS", img: "./assets/course1.jpg" },
      { title: "Python Data Science", desc: "Data analysis basics", img: "./assets/course2.jpg" },
      { title: "UI/UX Design", desc: "Design better interfaces", img: "./assets/course3.jpg" }
    ];

    courses.forEach(function (c) {
      var card = document.createElement("div");
      card.className = "bg-white rounded-lg shadow p-4 flex flex-col hover:shadow-lg transition";
      card.innerHTML = ''
        + '<img src="' + c.img + '" class="rounded mb-3">'
        + '<h2 class="text-lg font-bold">' + c.title + '</h2>'
        + '<p class="text-gray-600 text-sm">' + c.desc + '</p>'
        + '<button class="mt-3 bg-pink-700 text-white py-2 px-4 rounded">View</button>';
      allCourses.appendChild(card);
    });
  }

  // =========================
  // ASSIGNMENTS PAGE
  // =========================
  var taskTable = document.getElementById("assignmentTable");
  if (taskTable) {
    needLogin();

    var tasks = [
      { title: "Portfolio Project", course: "Web Dev", due: "Sep 15, 2025", status: "Pending" },
      { title: "Python Analysis", course: "Data Science", due: "Sep 20, 2025", status: "Submitted" },
      { title: "UI Mockup", course: "UI/UX", due: "Sep 25, 2025", status: "Overdue" }
    ];

    tasks.forEach(function (t) {
      var row = document.createElement("tr");
      row.className = "border-b hover:bg-gray-100";
      row.innerHTML =
        '<td class="py-3 px-4">' + t.title + '</td>'
        + '<td class="py-3 px-4">' + t.course + '</td>'
        + '<td class="py-3 px-4">' + t.due + '</td>'
        + '<td class="py-3 px-4">' + t.status + '</td>'
        + '<td class="py-3 px-4"><button class="bg-pink-700 text-white px-3 py-1 rounded">'
        + (t.status === "Submitted" ? "Submitted" : "Submit")
        + "</button></td>";
      taskTable.appendChild(row);
    });
  }

  // =========================
  // PROFILE PAGE
  // =========================
  var profileName = document.getElementById("profileName");
  if (profileName) {
    needLogin();

    var email = localStorage.getItem(EMAIL_KEY) || "user@email.com";
    var user = { name: "Student User", email: email, avatar: "./assets/avatar.png" };

    document.getElementById("profileName").textContent = user.name;
    document.getElementById("profileEmail").textContent = user.email;
    document.getElementById("profileAvatar").src = user.avatar;

    var editBtn = document.getElementById("editProfileBtn");
    if (editBtn) {
      editBtn.addEventListener("click", function () {
        alert("Edit profile coming soon!");
      });
    }
  }
});
