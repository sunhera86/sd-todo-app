export function showLoading(taskList) {
    taskList.innerHTML =
        '<p class="status-message">Loading your tasks...</p>';
}
export function showError(taskList) {
    taskList.innerHTML =
        '<p class="status-message">Sorry! Could not load tasks. Please try again.</p>';
}
export function displayTasks(tasks, taskList, taskCount, progressBar) {
    taskList.innerHTML = "";
    if (tasks.length === 0) {
        taskList.innerHTML =
            '<p class="status-message">Your list is empty. Add your first task!</p>';

    }
    let completedTasks = 0;
    tasks.forEach(function(task) {
        if (task.completed === true) {
            completedTasks++;
        }
        const taskItem = document.createElement("div");
        taskItem.className = "task-item";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;
        checkbox.dataset.id = task.id;
        checkbox.dataset.action = "complete";
        const title = document.createElement("span");
        title.className = "task-title";
        title.textContent = task.title;
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.type = "button";
        deleteButton.dataset.id = task.id;
        deleteButton.dataset.action = "delete";
        if (task.completed === true) {
            taskItem.classList.add("completed");
        }
        taskItem.appendChild(checkbox);
        taskItem.appendChild(title);
        taskItem.appendChild(deleteButton);
        taskList.appendChild(taskItem);
    });
    taskCount.textContent =
        completedTasks + " of " + tasks.length + " completed";
    let progress = 0;
    if (tasks.length > 0) {
        progress = (completedTasks / tasks.length) * 100;
    }
    progressBar.style.width = progress + "%";
}
export function showMessage(messageElement, message) {
    messageElement.textContent = message;
}
