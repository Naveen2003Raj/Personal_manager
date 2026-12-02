
const navigationLinks = document.querySelectorAll("[data-page]");
const dashboardPage = document.getElementById("dashboardPage");
const modulePage = document.getElementById("modulePage");

const pageTitle = document.getElementById("pageTitle");
const moduleTitle = document.getElementById("moduleTitle");
const moduleDescription = document.getElementById("moduleDescription");

const modules = {
    tasks: {
        title: "Task Manager",
        description: "Create and manage your important tasks."
    },
    todo: {
        title: "To-Do List",
        description: "Organize your daily activities."
    },
    wishlist: {
        title: "Wish List",
        description: "Keep track of your wishes and goals."
    },
    links: {
        title: "Link Manager",
        description: "Save and organize useful links."
    }
};


function navigateTo(page) {
    document.querySelectorAll(".sidebar nav a").forEach(link => {
        link.classList.toggle("active", link.dataset.page === page);
    });

    const module = modules[page];

    dashboardPage.classList.toggle("hidden", page !== "dashboard");
    modulePage.classList.toggle("hidden", page === "dashboard");

    if (page === "dashboard") {
        pageTitle.textContent = "Dashboard";
        return;
    }

    if (!module) return;

    pageTitle.textContent = module.title;
    moduleTitle.textContent = module.title;
    moduleDescription.textContent = module.description;

    const isTaskManager = page === "tasks";

    document.getElementById("taskManager")
        .classList.toggle("hidden", !isTaskManager);

    document.getElementById("addTaskBtn")
        .classList.toggle("hidden", !isTaskManager);

    document.getElementById("otherModulePlaceholder")
        .classList.toggle("hidden", isTaskManager);
}


navigationLinks.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        navigateTo(link.dataset.page);
    });
});

document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
  