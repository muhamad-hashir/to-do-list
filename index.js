let inputTask = document.getElementById('taskInput')
let btnAdd = document.getElementById('addBtn')
let listTask = document.getElementById('taskList')

let tasks = [];

// Load tasks from localStorage when page opens
let saved = localStorage.getItem('tasks');
if (saved) {
    tasks = JSON.parse(saved);
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    listTask.innerHTML = ""; // wipe the current list off the screen

    tasks.forEach(function(task, index) {
        let li = document.createElement('li');
        li.textContent = task;

        let deleteBtn = document.createElement('button');
        deleteBtn.textContent = "DELETE";

        deleteBtn.addEventListener('click', function(){
            tasks.splice(index, 1); // remove this task from the array
            saveTasks();
            renderTasks();
        });

        li.appendChild(deleteBtn);
        listTask.appendChild(li);
    });
}

btnAdd.addEventListener('click', function(){
    if (inputTask.value.trim() === "") {
        return;
    }

    tasks.push(inputTask.value); // add new task to the array
    saveTasks();
    renderTasks();
    inputTask.value = "";
});

renderTasks(); // draw whatever was loaded from localStorage, on page load