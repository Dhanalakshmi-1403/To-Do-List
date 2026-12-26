
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.forEach(showTask);

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if (text === "") {
        alert("Please enter your task!");
        return;
    }

    let task = { text: text, completed: false };
    tasks.push(task);
    saveTasks();
    showTask(task);
    input.value = "";
}

function showTask(task) {
    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.textContent = task.text;
    taskText.classList.toggle("completed", task.completed);

    let doneButton = document.createElement("button");
    doneButton.textContent = "Done";
    doneButton.className = "done-btn";
    doneButton.addEventListener("click", function() {
        task.completed = !task.completed;
        taskText.classList.toggle("completed", task.completed);
        saveTasks();
    });

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function() {
        tasks.splice(tasks.indexOf(task), 1);
        saveTasks();
        li.remove();
    });

    li.append(taskText, doneButton, deleteButton);
    document.getElementById("taskList").appendChild(li);
}
