const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
    if (inputBox.value === '') {
        alert("You must write something!");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;

        // Create edit button
        let editBtn = document.createElement("i");
        editBtn.className = "fas fa-edit edit-btn";
        li.appendChild(editBtn);

        // Create delete button
        let deleteBtn = document.createElement("i");
        deleteBtn.className = "fas fa-trash-alt delete-btn";
        li.appendChild(deleteBtn);

        listContainer.appendChild(li);
    }
    inputBox.value = "";
    saveData();
}

listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.classList.contains("delete-btn")) {
        e.target.parentElement.remove();
        saveData();
    } else if (e.target.classList.contains("edit-btn")) {
        editTask(e.target.parentElement);
    }
});

function editTask(liElement) {
    let currentTask = liElement.firstChild.nodeValue;
    const newText = prompt("Edit your task:", currentTask);
    if (newText !== null && newText !== "") {
        liElement.firstChild.nodeValue = newText;
        saveData();
    }
}

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}

showTask();