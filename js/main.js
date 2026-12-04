import { getTasks } from "./api.js";
import {
    showLoading,
    showError,
    displayTasks,
    showMessage
} from "./ui.js";
const taskList = document.getElementById("task-list");
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskCount = document.getElementById("task-count");
const progressBar = document.getElementById("progress-bar");
const formMessage = document.getElementById("form-message");
let tasks = [];
let nextId = 11;
function updatePage() {
    displayTasks(tasks, taskList, taskCount, progressBar);
}
async function loadTasks() {
    showLoading(taskList);
    try {
        tasks = await getTasks();
        updatePage();
    }
    catch (error) {
        showError(taskList);
        taskCount.textContent = "Tasks are unavailable";
    }
}
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const taskTitle = taskInput.value.trim();
    if (taskTitle === "") {
        showMessage(
            formMessage,
            "Please write a task before adding it."
        );
        return;
    }
    const newTask = {
        userId: 1,
        id: nextId,
        title: taskTitle,
        completed: false
    };
    tasks.unshift(newTask);
    nextId++;
    taskInput.value = "";
    showMessage(formMessage, "");
    updatePage();

});
taskList.addEventListener("change", function(event) {
    if (event.target.dataset.action === "complete") {
        const taskId = Number(event.target.dataset.id);
        const isCompleted = event.target.checked;
        tasks.forEach(function(task) {
            if (task.id === taskId) {
                task.completed = isCompleted;
            }
        });
        updatePage();
    }
});
taskList.addEventListener("click", function(event) {
    if (event.target.dataset.action === "delete") {

        const taskId = Number(event.target.dataset.id);
        tasks = tasks.filter(function(task) {

            return task.id !== taskId;

        });
        updatePage();

    }
});
loadTasks();
