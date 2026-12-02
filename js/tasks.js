
let tasks = [];
let editingTaskId = null;

const taskModal = document.getElementById("taskModal");
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

const taskSearch = document.getElementById("taskSearch");
const taskFilter = document.getElementById("taskFilter");

function openTaskModal(task = null) {
    taskForm.reset();

    editingTaskId = task ? task.id : null;

    document.getElementById("modalTitle").textContent =
        task ? "Edit Task" : "Add New Task";

    if (task) {
        document.getElementById("taskTitle").value = task.title;
        document.getElementById("taskDescription").value = task.description;
        document.getElementById("taskPriority").value = task.priority;
        document.getElementById("taskStatus").value = task.status;
        document.getElementById("taskDueDate").value = task.dueDate;
    }

    taskModal.classList.remove("hidden");
}

function closeTaskModal() {
    taskModal.classList.add("hidden");
    editingTaskId = null;
}

function saveTask(event) {
    event.preventDefault();

    const taskData = {
        title: document.getElementById("taskTitle").value.trim(),
        description: document.getElementById("taskDescription").value.trim(),
        priority: document.getElementById("taskPriority").value,
        status: document.getElementById("taskStatus").value,
        dueDate: document.getElementById("taskDueDate").value
    };

    if (!taskData.title) return;

    if (editingTaskId) {
        const index = tasks.findIndex(
            task => task.id === editingTaskId
        );

        if (index !== -1) {
            tasks[index] = {
                ...tasks[index],
                ...taskData,
                updatedAt: new Date().toISOString()
            };
        }
    } else {
        tasks.push({
            id: crypto.randomUUID(),
            ...taskData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
    }

    renderTasks();
    closeTaskModal();
}

function editTask(id) {
    const task = tasks.find(task => task.id === id);

    if (task) openTaskModal(task);
}

function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    tasks = tasks.filter(task => task.id !== id);

    renderTasks();
}

function updateTaskStatus(id, status) {
    const task = tasks.find(task => task.id === id);

    if (!task) return;

    task.status = status;
    task.updatedAt = new Date().toISOString();

    renderTasks();
}

function renderTasks() {
    const search = taskSearch.value.toLowerCase().trim();
    const filter = taskFilter.value;

    const filteredTasks = tasks.filter(task => {
        const matchesSearch =
            task.title.toLowerCase().includes(search) ||
            task.description.toLowerCase().includes(search);

        const matchesStatus =
            filter === "all" || task.status === filter;

        return matchesSearch && matchesStatus;
    });

    taskList.innerHTML = "";

    if (filteredTasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                <h3>No tasks found</h3>
                <p>Create a new task to get started.</p>
            </div>
        `;
        updateTaskStats();
        return;
    }

    filteredTasks.forEach(task => {
        const card = document.createElement("div");
        card.className = "task-card";

        const header = document.createElement("div");
        header.className = "task-card-header";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.className = "task-description";
        description.textContent = task.description || "No description";

        details.append(title, description);

        const status = document.createElement("select");
        status.className = "task-status";

        ["Pending", "In Progress", "Completed", "On Hold"].forEach(value => {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = value;
            status.appendChild(option);
        });

        status.value = task.status;
        status.addEventListener("change", () => {
            updateTaskStatus(task.id, status.value);
        });

        header.append(details, status);

        const meta = document.createElement("div");
        meta.className = "task-meta";

        const priority = document.createElement("span");
        priority.textContent = `Priority: ${task.priority}`;

        const dueDate = document.createElement("span");
        dueDate.textContent = task.dueDate
            ? `Due: ${task.dueDate}`
            : "No due date";

        meta.append(priority, dueDate);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editTask(task.id));

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteTask(task.id));

        actions.append(editButton, deleteButton);

        card.append(header, meta, actions);
        taskList.appendChild(card);
    });

    updateTaskStats();
}

function updateTaskStats() {
    document.getElementById("totalTasks").textContent = tasks.length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(task => task.status === "Pending").length;

    document.getElementById("progressTasks").textContent =
        tasks.filter(task => task.status === "In Progress").length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.status === "Completed").length;
}

document.getElementById("addTaskBtn").addEventListener("click", () => {
    openTaskModal();
});

document.getElementById("closeTaskModal").addEventListener("click", closeTaskModal);
document.getElementById("cancelTask").addEventListener("click", closeTaskModal);

taskForm.addEventListener("submit", saveTask);
taskSearch.addEventListener("input", renderTasks);
taskFilter.addEventListener("change", renderTasks);

renderTasks();
