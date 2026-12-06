const dashRoleBadge = document.getElementById("dashRoleBadge");
const dashUserName = document.getElementById("dashUserName");
const dashUserEmail = document.getElementById("dashUserEmail");
const dashHeading = document.getElementById("dashHeading");

const params = new URLSearchParams(window.location.search);
const userName = params.get("name") || "Demo User";
const userEmail = params.get("email") || "user@school.edu";
const userRole = params.get("role") || "Student";

dashRoleBadge.textContent = userRole;
dashUserName.textContent = userName;
dashUserEmail.textContent = userEmail;

const tabTitles = {
  overview: "Dashboard Overview",
  enrollment: "Student Enrollment",
  teachers: "Teacher Management"
};

document.querySelectorAll("[data-dash-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.dashTab;

    document.querySelectorAll("[data-dash-tab]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".dash-panel").forEach((panel) => {
      panel.hidden = panel.id !== `panel-${target}`;
    });

    dashHeading.textContent = tabTitles[target] || "Dashboard";
  });
});