const API = "/api/tasks";


// visa tasks
async function loadTasks() {
  const res = await fetch(API);
  const tasks = await res.json();

  // rensa kolumner
  document.getElementById("newTasks").innerHTML = "";
  document.getElementById("doingTasks").innerHTML = "";
  document.getElementById("doneTasks").innerHTML = "";

  tasks.forEach(task => {
    const div = document.createElement("div");
    div.className = "task";

    div.innerHTML = `
      <b>${task.title}</b>
      <p>${task.description}</p>
      <small>${task.category}</small><br/>
      <small>${task.timestamp}</small><br/>
      <small>${task.assignedTo || ""}</small>
      <br/>
    `;

    // ny task
    if (task.status === "new") {
      const btn = document.createElement("button");
      btn.innerText = "Starta";

      btn.onclick = async () => {
        const name = prompt("Vem tar tasken?");
        await fetch(`${API}/${task.id}/start`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ assignedTo: name })
        });
        loadTasks();
      };

      div.appendChild(btn);
      document.getElementById("newTasks").appendChild(div);
    }

    // gör task
    if (task.status === "doing") {
      const btn = document.createElement("button");
      btn.innerText = "Klart";

      btn.onclick = async () => {
        await fetch(`${API}/${task.id}/done`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ assignedTo: task.assignedTo })
        });
        loadTasks();
      };

      div.appendChild(btn);
      document.getElementById("doingTasks").appendChild(div);
    }

    // task klar
    if (task.status === "done") {
      const btn = document.createElement("button");
      btn.innerText = "Radera";

      btn.onclick = async () => {
        await fetch(`${API}/${task.id}`, {
          method: "DELETE"
        });
        loadTasks();
      };

      div.appendChild(btn);
      document.getElementById("doneTasks").appendChild(div);
    }
  });
}

// skapa ny task
async function createTask() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const category = document.getElementById("category").value;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description, category })
  });

  loadTasks();
}

// starta appen
loadTasks();