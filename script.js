const API = "http://localhost:5000";

async function addLead() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const status = document.getElementById("status").value;
  const notes = document.getElementById("notes").value;

  if (!name || !email) {
    alert("Please fill all required fields");
    return;
  }

  await fetch(API + "/add-lead", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ name, email, status, notes })
  });

  clearForm();
  loadLeads();
}

async function loadLeads() {
  const res = await fetch(API + "/leads");
  const data = await res.json();

  const table = document.getElementById("leadTable");
  table.innerHTML = "";

  data.forEach(lead => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${lead.name}</td>
      <td>${lead.email}</td>
      <td class="status-${lead.status}">${lead.status}</td>
      <td>${lead.notes}</td>
      <td>
        <button onclick="deleteLead('${lead._id}')">Delete</button>
      </td>
    `;

    table.appendChild(row);
  });
}

async function deleteLead(id) {
  await fetch(API + "/delete/" + id, {
    method: "DELETE"
  });

  loadLeads();
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("notes").value = "";
}

loadLeads();