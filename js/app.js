
import { fetchTasks } from "./api.js";

import {
    tasks,
    setTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask
} from "./taskManager.js";

import {
    renderTasks,
    updateStats
} from "./ui.js";

let currentFilter = "all";


// Display tasks and search
const displayTasks = () => {

    const searchValue = document
        .querySelector("#taskInput")
        .value.toLowerCase().trim();

    let filteredTasks = [...tasks];

    if (currentFilter === "pending") {
        filteredTasks = filteredTasks.filter(
            task => !task.completed
        );
    }

    if (currentFilter === "completed") {
        filteredTasks = filteredTasks.filter(
            task => task.completed
        );
    }

    // Search using the same input
    filteredTasks = filteredTasks.filter(
        task => task.title.toLowerCase().includes(searchValue)
    );

    renderTasks(filteredTasks);
    updateStats(tasks);
};


// Load API tasks
const loadTasks = async () => {

    const message = document.querySelector("#message");

    message.textContent = "Loading tasks...";

    try {
        const data = await fetchTasks();

        setTasks(data);

        message.textContent = "";

        displayTasks();

    } catch (error) {
        message.textContent = "Unable to load tasks. Please try again.";
    }
};


// Add task
const handleAddTask = () => {

    const input = document.querySelector("#taskInput");
    const title = input.value.trim();

    if (!title) {
        alert("Please enter a task!");
        return;
    }

    addTask(title);

    input.value = "";

    displayTasks();
};


// Add button
document.querySelector("#addTaskBtn")
    .addEventListener("click", handleAddTask);


// Enter key adds task
document.querySelector("#taskInput")
    .addEventListener("keydown", (event) => {

        if (event.key === "Enter") {
            handleAddTask();
        }

    });


// Search while typing
document.querySelector("#taskInput")
    .addEventListener("input", displayTasks);


// Edit and Delete
document.querySelector("#taskList")
    .addEventListener("click", (event) => {

        const id = Number(event.target.dataset.id);

        if (event.target.classList.contains("delete-btn")) {

            deleteTask(id);
            displayTasks();
        }

        if (event.target.classList.contains("edit-btn")) {

            const task = tasks.find(task => task.id === id);

            const newTitle = prompt(
                "Edit your task:",
                task.title
            );

            if (newTitle !== null && newTitle.trim() !== "") {

                updateTask(id, newTitle.trim());
                displayTasks();
            }
        }

    });


// Complete / Pending
document.querySelector("#taskList")
    .addEventListener("change", (event) => {

        if (event.target.classList.contains("complete-checkbox")) {

            const id = Number(event.target.dataset.id);

            toggleTask(id);

            displayTasks();
        }

    });


// Filters
document.querySelectorAll(".filter-btn")
    .forEach(button => {

        button.addEventListener("click", () => {

            currentFilter = button.dataset.filter;

            document.querySelectorAll(".filter-btn")
                .forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

            displayTasks();
        });

    });


// Initialize
document.addEventListener("DOMContentLoaded", loadTasks);
