const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const dueDate = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");
const saveNoteBtn = document.getElementById("saveNoteBtn");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const notesContainer = document.getElementById("notesContainer");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let notes = JSON.parse(localStorage.getItem("notes")) || [];
displayTasks();
displayNotes();
addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task");
        return;
    }
    const task = {
        text: taskText,
        category: category.value,
        dueDate: dueDate.value,
        completed: false
    };
    tasks.push(task);
    saveTasks();
    displayTasks();
    taskInput.value = "";
    dueDate.value = "";
});
function displayTasks(filter = "all") {
    taskList.innerHTML = "";
    let filteredTasks = tasks;
    if (filter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    } 
    else if (filter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }
    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.completed) {
            li.classList.add("completed");
        }
        li.innerHTML = `
            <div class="task-info">
                <strong>${task.text}</strong>
                <span>Category: ${task.category}</span>
                <span>Due: ${task.dueDate || "No Date"}</span>
            </div>
            <div class="task-buttons">
                <button onclick="toggleComplete(${index})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>
                <button onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;
        taskList.appendChild(li);
    });
}
function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function filterTasks(type) {
    displayTasks(type);
}
saveNoteBtn.addEventListener("click", () => {
 const title = noteTitle.value.trim();
    const content = noteContent.value.trim();
    if (title === "" || content === "") {
        alert("Please enter title and note");
        return;
    }
    const note = {
        title,
        content
    };
    notes.push(note);
    saveNotes();
    displayNotes();
    noteTitle.value = "";
    noteContent.value = "";
});
function displayNotes() {
    notesContainer.innerHTML = "";
    notes.forEach((note, index) => {
        const noteCard = document.createElement("div");
        noteCard.classList.add("note-card");
        noteCard.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <button class="delete-note" onclick="deleteNote(${index})">
                Delete
            </button>
        `;
        notesContainer.appendChild(noteCard);
    });
}
function deleteNote(index) {
    notes.splice(index, 1);
    saveNotes();
    displayNotes();
}
function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}
function showSection(sectionId) {
    document.getElementById("tasksSection").style.display = "none";
    document.getElementById("notesSection").style.display = "none";
    document.getElementById(sectionId).style.display = "block";
    const buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach(button => {
        button.classList.remove("active");
    });
    event.target.classList.add("active");
}