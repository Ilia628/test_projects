const tasks = [];

function renderTask(task) {
    const li = document.createElement('li');
    li.textContent = task.text;
    return li;
}

function toggleTaskStatus(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    task.done = !task.done;
    renderTasks();
}
