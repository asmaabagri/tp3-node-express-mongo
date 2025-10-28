async function loadTasks() {
  const res = await fetch("/api/tasks");
  const tasks = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = tasks
    .map(
      (t) => `
    <li>
      <input type="checkbox" ${t.done ? "checked" : ""} onchange="toggleDone('${
        t._id
      }', this.checked)">
      <span>${t.text}</span>
      <button onclick="deleteTask('${t._id}')">🗑️</button>
    </li>
  `
    )
    .join("");
}

async function addTask() {
  const text = document.getElementById("taskText").value.trim();
  if (!text) return alert("Veuillez saisir une tâche");

  await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  document.getElementById("taskText").value = "";
  loadTasks();
}

async function toggleDone(id, done) {
  await fetch(`/api/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done }),
  });
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`/api/tasks/${id}`, { method: "DELETE" });
  loadTasks();
}

window.onload = loadTasks;
