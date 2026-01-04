const input = document.getElementById("taskInput");
const button = document.getElementById("addTaskBtn");
const list = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filters button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getFilteredTasks() {
  if (currentFilter === "active") {
    return tasks.filter(task => !task.completed);
  }
  if (currentFilter === "completed") {
    return tasks.filter(task => task.completed);
  }
  return tasks;
}

function renderTasks() {
  list.innerHTML = "";

  getFilteredTasks().forEach(task => {
    const realIndex = tasks.indexOf(task);

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    const span = document.createElement("span");
    span.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("delete-btn");

    if (task.completed) {
      li.classList.add("completed");
    }

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    // ✏️ EDITAR TAREA (doble click)
    span.addEventListener("dblclick", () => {
      const inputEdit = document.createElement("input");
      inputEdit.type = "text";
      inputEdit.value = task.text;
      inputEdit.classList.add("edit-input");

      li.replaceChild(inputEdit, span);
      inputEdit.focus();

      function saveEdit() {
        if (inputEdit.value.trim() !== "") {
          task.text = inputEdit.value;
          saveTasks();
        }
        renderTasks();
      }

      inputEdit.addEventListener("blur", saveEdit);
      inputEdit.addEventListener("keydown", e => {
        if (e.key === "Enter") saveEdit();
      });
    });

    deleteBtn.addEventListener("click", () => {
      li.classList.add("fade-out");
      setTimeout(() => {
        tasks.splice(realIndex, 1);
        saveTasks();
        renderTasks();
      }, 300);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}


button.addEventListener("click", () => {
  if (input.value.trim() === "") return;

  tasks.push({
    text: input.value,
    completed: false
  });

  saveTasks();
  renderTasks();
  input.value = "";
});

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

renderTasks();
