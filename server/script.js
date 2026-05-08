let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  if (!taskInput.value) return;

  tasks.push({
    text: taskInput.value,
    priority: priority.value,
    dueDate: dueDate.value,
    category: category.value,
    completed: false
  });

  save();
  render();
  closeModal();
}

function render() {
  taskList.innerHTML = "";

  let filtered = tasks;

  if (currentFilter === "completed") {
    filtered = tasks.filter(t => t.completed);
  } else if (currentFilter === "pending") {
    filtered = tasks.filter(t => !t.completed);
  }

  filtered.forEach((t, i) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <span class="${t.completed ? 'completed' : ''}">
        ${t.text}
      </span>
      <div>
        <button onclick="toggle(${i})">✔</button>
        <button onclick="del(${i})">❌</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function toggle(i) {
  tasks[i].completed = !tasks[i].completed;
  save();
  render();
}

function del(i) {
  tasks.splice(i, 1);
  save();
  render();
}

function setFilter(f) {
  currentFilter = f;
  render();
}

/* Modal */
function openModal() {
  modal.classList.add("active");
}

function closeModal() {
  modal.classList.remove("active");
}

/* Date */
document.getElementById("date").innerText =
  new Date().toDateString();

render();