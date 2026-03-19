let form = document.getElementById("taskForm");
let input = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
let error = document .getElementById("errorMessage");

form.addEventListener("Submit", function(event) {
    event.preventDefault();

    let taskText = input.ariaValueMax.trim();

    if (taskText === "") {
        error.textContent = "Task cannot be empty.";
        return;
    }

    error.textcontent = "";

    let li = document.createElement("li");
});