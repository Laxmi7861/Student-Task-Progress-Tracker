
export const renderTasks = (tasks) => {

    const container = document.querySelector("#taskList");

    container.innerHTML = "";

    if (tasks.length === 0) {
        container.textContent = "No tasks found!";
        return;
    }

    tasks.forEach(({ id, title, completed }) => {

        const taskDiv = document.createElement("div");

        taskDiv.className = completed
            ? "task completed"
            : "task";

        // Task title
        const taskInfo = document.createElement("div");
        taskInfo.className = "task-info";

        const taskTitle = document.createElement("span");
        taskTitle.className = "task-title";
        taskTitle.textContent = title;

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = completed ? "Completed" : "Pending";

        taskInfo.append(taskTitle, status);

        // Actions
        const actions = document.createElement("div");
        actions.className = "task-actions";

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = completed;
        checkbox.dataset.id = id;
        checkbox.className = "complete-checkbox";

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.dataset.id = id;

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.dataset.id = id;

        actions.append(checkbox, editBtn, deleteBtn);

        taskDiv.append(taskInfo, actions);

        container.appendChild(taskDiv);
    });
};


// Statistics
export const updateStats = (tasks) => {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    document.querySelector("#totalTasks").textContent = total;
    document.querySelector("#completedTasks").textContent = completed;
    document.querySelector("#pendingTasks").textContent = pending;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    console.log("Completion Percentage:", percentage + "%");
};
