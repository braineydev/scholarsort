console.log("ScholarSort is loaded!");

// 🧠 Display scholarships as Bootstrap cards
function displayScholarships(data) {
  const container = document.getElementById("scholarshipResults");
  container.innerHTML = "";

  data.forEach(s => {
    const card = document.createElement("div");
    card.className = "col-md-6 col-lg-4 mb-4";

    card.innerHTML = `
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">${s.name}</h5>
          <span class="badge bg-warning text-dark mb-2">Deadline: ${s.deadline}</span>
          <p class="card-text">${s.eligibility}</p>
          <a href="${s.link}" target="_blank" class="btn btn-primary btn-sm">Apply Now</a>
          <button class="btn btn-outline-success btn-sm ms-2" onclick="saveScholarship('${s.name}')">Save</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// Initial load
displayScholarships(scholarships);

// 🔍 Filter scholarships based on form input
document
  .getElementById("countryFilter")
  .addEventListener("change", filterScholarships);
document
  .getElementById("levelFilter")
  .addEventListener("change", filterScholarships);
document
  .getElementById("keywordFilter")
  .addEventListener("input", filterScholarships);

function filterScholarships() {
  const country = document.getElementById("countryFilter").value;
  const level = document.getElementById("levelFilter").value;
  const keyword = document.getElementById("keywordFilter").value.toLowerCase();

  const filtered = scholarships.filter(
    s =>
      (country === "" || s.country === country) &&
      (level === "" || s.level === level) &&
      (keyword === "" || s.eligibility.toLowerCase().includes(keyword))
  );

  displayScholarships(filtered);
}

// 💾 Save scholarship to tracker
function saveScholarship(name) {
  const saved = JSON.parse(localStorage.getItem("tracker")) || [];
  const exists = saved.find(s => s.name === name);
  if (!exists) {
    const scholarship = scholarships.find(s => s.name === name);
    saved.push({ ...scholarship, status: "Saved", notes: "" });
    localStorage.setItem("tracker", JSON.stringify(saved));
    alert(`${name} saved to tracker!`);
    loadTracker(); // Refresh tracker table
  }
}

// 📋 Load tracker table
function loadTracker() {
  const saved = JSON.parse(localStorage.getItem("tracker")) || [];
  const table = document.getElementById("trackerTable");
  table.innerHTML = "";

  saved.forEach(s => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${s.name}</td>
      <td>
        <select class="form-select form-select-sm" onchange="updateStatus('${
          s.name
        }', this.value)">
          <option ${s.status === "Saved" ? "selected" : ""}>Saved</option>
          <option ${s.status === "Applied" ? "selected" : ""}>Applied</option>
          <option ${
            s.status === "Interview" ? "selected" : ""
          }>Interview</option>
          <option ${s.status === "Accepted" ? "selected" : ""}>Accepted</option>
          <option ${s.status === "Rejected" ? "selected" : ""}>Rejected</option>
        </select>
      </td>
      <td>
        <input type="text" class="form-control form-control-sm" value="${
          s.notes
        }" 
        onchange="updateNotes('${s.name}', this.value)">
      </td>
      <td>${s.deadline}</td>
    `;
    table.appendChild(row);
  });
}

// 🔄 Update status
function updateStatus(name, status) {
  const saved = JSON.parse(localStorage.getItem("tracker")) || [];
  const index = saved.findIndex(s => s.name === name);
  if (index !== -1) {
    saved[index].status = status;
    localStorage.setItem("tracker", JSON.stringify(saved));
  }
}

// 📝 Update notes
function updateNotes(name, notes) {
  const saved = JSON.parse(localStorage.getItem("tracker")) || [];
  const index = saved.findIndex(s => s.name === name);
  if (index !== -1) {
    saved[index].notes = notes;
    localStorage.setItem("tracker", JSON.stringify(saved));
  }
}

// ⏰ Deadline alerts
function checkDeadlines() {
  const today = new Date();
  scholarships.forEach(s => {
    const deadline = new Date(s.deadline);
    const diff = (deadline - today) / (1000 * 60 * 60 * 24);
    if (diff <= 3 && diff > 0) {
      showToast(`${s.name} deadline in ${Math.ceil(diff)} days!`);
    }
  });
}

// 🔔 Show Bootstrap toast
function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className =
    "toast align-items-center text-bg-danger border-0 show mb-2";
  toast.setAttribute("role", "alert");
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 5000);
}

// 🚀 Initialize tracker and alerts on page load
loadTracker();
checkDeadlines();
function displayScholarships(data) {
  const container = document.getElementById("scholarshipResults");
  const spinner = document.getElementById("loadingSpinner");

  spinner.style.display = "block"; // Show spinner
  container.innerHTML = "";

  setTimeout(() => {
    data.forEach(s => {
      const card = document.createElement("div");
      card.className = "col-md-6 col-lg-4 mb-4";

      card.innerHTML = `
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title">${s.name}</h5>
            <span class="badge bg-warning text-dark mb-2">Deadline: ${s.deadline}</span>
            <p class="card-text">${s.eligibility}</p>
            <a href="${s.link}" target="_blank" class="btn btn-primary btn-sm">Apply Now</a>
            <button class="btn btn-outline-success btn-sm ms-2" onclick="saveScholarship('${s.name}')">Save</button>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
    spinner.style.display = "none"; // Hide spinner
  }, 500); // Simulate brief loading delay
}
if (document.getElementById("trackerTable")) {
  loadTracker();
}
