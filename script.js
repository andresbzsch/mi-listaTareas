const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const emptyMessage = document.querySelector("#emptyMessage");

function updateEmptyState() {
    emptyMessage.style.display = taskList.children.length === 0 ? "block" : "none";
}

function createTask(taskText) {
    // Crear el elemento de lista
    const li = document.createElement("li");
    li.classList.add("task-item");

    // Crear el texto de la tarea
    const span = document.createElement("span");
    span.textContent = taskText;

    // Crear el botón de completar
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Completar";
    completeBtn.addEventListener("click", () => {
        li.classList.toggle("done");
    });

    // Crear el botón de eliminar
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Eliminar";
    deleteBtn.addEventListener("click", () => {
        li.remove();
        updateEmptyState();
    });

    // Ensamblar la tarea
    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);
    
    // Agregar la tarea a la lista principal
    taskList.appendChild(li);
    updateEmptyState();
}

// Escuchar el evento de agregar tarea
taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const taskText = taskInput.value.trim();
    
    if (taskText === "") return;
    
    createTask(taskText);
    taskInput.value = "";
    taskInput.focus();
});