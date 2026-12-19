// P17 - Portfolio data array

// Each project is stored as an object in this array.
const projects = [
    {
        id: 1,
        title: "Personal Portfolio",
        category: "Web Design",
        description: "A simple website to introduce myself and show my work.",
        status: "Completed",
        likes: 24
    },
    {
        id: 2,
        title: "Weather Dashboard",
        category: "JavaScript",
        description: "A dashboard layout for displaying weather information.",
        status: "In Progress",
        likes: 18
    },
    {
        id: 3,
        title: "Student Notes App",
        category: "Web App",
        description: "A small idea for keeping class notes organised.",
        status: "Completed",
        likes: 32
    },
    {
        id: 4,
        title: "Restaurant Landing Page",
        category: "Web Design",
        description: "A landing page with a menu and contact section.",
        status: "Completed",
        likes: 15
    },
    {
        id: 5,
        title: "Task Tracker",
        category: "JavaScript",
        description: "A basic project for keeping track of daily tasks.",
        status: "In Progress",
        likes: 11
    },
    {
        id: 6,
        title: "Photo Gallery",
        category: "Web Design",
        description: "A responsive grid to display a collection of photos.",
        status: "Completed",
        likes: 27
    }
];

// Use map() to get only the project titles.
const projectTitles = projects.map(function (project) {
    return project.title;
});

// Use filter() to get completed projects.
const completedProjects = projects.filter(function (project) {
    return project.status === "Completed";
});

// Use reduce() to calculate the total number of likes.
const totalLikes = projects.reduce(function (total, project) {
    return total + project.likes;
}, 0);

// Make a copy with the spread operator before sorting.
// This way, the original projects array is not changed.
const popularProjects = [...projects].sort(function (a, b) {
    return b.likes - a.likes;
});

// Display the summary values on the page.
document.getElementById("totalProjects").textContent = projects.length;
document.getElementById("completedProjects").textContent = completedProjects.length;
document.getElementById("totalLikes").textContent = totalLikes;

// Create and display the project cards.
function displayProjects(projectList) {
    const projectGrid = document.getElementById("projectGrid");

    if (projectList.length === 0) {
        projectGrid.innerHTML = '<p class="empty-message">No projects to show.</p>';
        return;
    }

    // A loop is used to go through the selected projects.
    projectGrid.innerHTML = projectList.map(function (project) {
        const statusClass = project.status === "Completed" ? "" : "in-progress";

        return `
            <article class="project-card">
                <div class="project-top">
                    <span class="project-category">${project.category}</span>
                    <span class="status ${statusClass}">${project.status}</span>
                </div>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-meta">
                    <span>Project #${project.id}</span>
                    <span>♥ ${project.likes} likes</span>
                </div>
            </article>
        `;
    }).join("");
}

// Change the selected button style.
function setActiveButton(activeButton) {
    document.querySelectorAll(".actions button").forEach(function (button) {
        button.classList.remove("active");
    });

    activeButton.classList.add("active");
}

// Show all projects.
document.getElementById("allButton").addEventListener("click", function () {
    displayProjects(projects);
    setActiveButton(this);
});

// Show only completed projects using filter().
document.getElementById("completedButton").addEventListener("click", function () {
    const completed = projects.filter(function (project) {
        return project.status === "Completed";
    });

    displayProjects(completed);
    setActiveButton(this);
});

// Show the three projects with the most likes.
document.getElementById("popularButton").addEventListener("click", function () {
    const topProjects = [...projects].sort(function (a, b) {
        return b.likes - a.likes;
    }).slice(0, 3);

    displayProjects(topProjects);
    setActiveButton(this);
});

// Show all projects when the page first loads.
displayProjects(projects);

// These variables are also useful for checking the array methods.
console.log("Project titles:", projectTitles);
console.log("Completed projects:", completedProjects);
console.log("Total likes:", totalLikes);
console.log("Popular projects:", popularProjects);
