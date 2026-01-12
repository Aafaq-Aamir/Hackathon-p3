function login() {
    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (
        (role === "teacher" && username === "teacher" && password === "123") ||
        (role === "student" && username === "student" && password === "123")
    ) {
        localStorage.setItem("role", role);
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid credentials");
    }
}

if (window.location.pathname.includes("dashboard.html")) {
    const role = localStorage.getItem("role");
    document.getElementById("welcome").innerText = 
        role === "teacher" ? "Welcome Teacher" : "Welcome Student";

    if (role === "teacher") {
        document.getElementById("teacherSection").classList.remove("hidden");
    }

    loadAnnouncements();
}

function postAnnouncement() {
    const text = document.getElementById("announcementText").value;
    if (!text) return alert("Enter announcement");

    let announcements = JSON.parse(localStorage.getItem("announcements")) || [];
    announcements.push(text);
    localStorage.setItem("announcements", JSON.stringify(announcements));

    // EMAIL SIMULATION
    alert("Announcement posted & email sent to all students (simulated)");

    document.getElementById("announcementText").value = "";
    loadAnnouncements();
}

function loadAnnouncements() {
    const list = document.getElementById("announcementList");
    list.innerHTML = "";

    let announcements = JSON.parse(localStorage.getItem("announcements")) || [];
    announcements.forEach(a => {
        let li = document.createElement("li");
        li.textContent = a;
        list.appendChild(li);
    });
}
