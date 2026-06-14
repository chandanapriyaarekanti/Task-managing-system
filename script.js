function addTask() {

    let taskText =
    document.getElementById("taskInput").value.trim();

    let priority =
    document.getElementById("priority").value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let addedTime =
    new Date().toLocaleString();

    let task =
    document.createElement("div");

    task.className = "task";

    task.innerHTML = `
        <div class="task-name">
            ${taskText}
        </div>

        <div class="priority ${priority.toLowerCase()}">
            ${priority} Priority
        </div>

        <div class="time">
            Added: ${addedTime}
        </div>

        <div class="actions">

            <button
            class="complete-btn"
            onclick="completeTask(this)">
            Complete
            </button>

            <button
            class="delete-btn"
            onclick="deleteTask(this)">
            Delete
            </button>

        </div>
    `;

    document
    .getElementById("pendingList")
    .appendChild(task);

    document
    .getElementById("taskInput")
    .value = "";

    updateCounts();
    updateEmptyMessages();
}

function completeTask(button) {

    let task =
    button.parentElement.parentElement;

    let completedTime =
    document.createElement("div");

    completedTime.className = "time";

    completedTime.innerHTML =
    "Completed: " +
    new Date().toLocaleString();

    task.appendChild(completedTime);

    task.classList.add("completed");

    button.remove();

    document
    .getElementById("completedList")
    .appendChild(task);

    updateCounts();
    updateEmptyMessages();
}

function deleteTask(button) {

    button.parentElement.parentElement.remove();

    updateCounts();
    updateEmptyMessages();
}

function updateCounts() {

    document
    .getElementById("pendingCount")
    .innerText =
    document
    .getElementById("pendingList")
    .children.length;

    document
    .getElementById("completedCount")
    .innerText =
    document
    .getElementById("completedList")
    .children.length;
}

function updateEmptyMessages() {

    let pendingList =
    document.getElementById("pendingList");

    let completedList =
    document.getElementById("completedList");

    document.getElementById("pendingEmpty").style.display =
    pendingList.children.length === 0
    ? "block"
    : "none";

    document.getElementById("completedEmpty").style.display =
    completedList.children.length === 0
    ? "block"
    : "none";
}

updateCounts();
updateEmptyMessages();