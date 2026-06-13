const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

addBtn.addEventListener("click", addTask);

function addTask(){

    const text = taskInput.value.trim();
    const date = taskDate.value;

    if(text === ""){
        alert("Please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        text,
        date,
        completed:false
    };

    tasks.push(task);

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";

    renderTasks();
}

function renderTasks(){

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");
        li.className = task.completed ? "task completed" : "task";

        li.innerHTML = `
            <div class="task-info">
                <div class="task-text">${task.text}</div>
                <div class="task-date">${task.date || "No Date Set"}</div>
            </div>

            <div class="actions">
                <button class="complete"
                    onclick="toggleTask(${task.id})">
                    ✓
                </button>

                <button class="edit"
                    onclick="editTask(${task.id})">
                    Edit
                </button>

                <button class="delete"
                    onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function toggleTask(id){

    tasks = tasks.map(task => {

        if(task.id === id){
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

function editTask(id){

    const task = tasks.find(task => task.id === id);

    const newText = prompt(
        "Edit Task",
        task.text
    );

    if(newText !== null && newText.trim() !== ""){
        task.text = newText.trim();
    }

    saveTasks();
    renderTasks();
}

function deleteTask(id){

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

function saveTasks(){
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}