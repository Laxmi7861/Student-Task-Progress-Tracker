
export let tasks = [];

// Set API tasks
export const setTasks = (newTasks) => {
    tasks = newTasks;
};

// Add task
export const addTask = (title) => {
    const newTask = {
        id: Date.now(),
        title,
        completed: false
    };

    tasks = [...tasks, newTask];
};

// Edit task
export const updateTask = (id, newTitle) => {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, title: newTitle }
            : task
    );
};

// Delete task
export const deleteTask = (id) => {
    tasks = tasks.filter(task => task.id !== id);
};

// Complete / Pending
export const toggleTask = (id) => {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );
};

// Destructuring
export const getTaskDetails = ({ id, title, completed }) => {
    return `${id}: ${title} - ${completed}`;
};

// Rest parameter
export const countTasks = (...taskArrays) => {
    return taskArrays.reduce(
        (total, arr) => total + arr.length, 0
    );
};
