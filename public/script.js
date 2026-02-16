const API_URL = "http://localhost:3000/api/jobs"; // link to the backend

// run this when the page loads
document.addEventListener("DOMContentLoaded", loadJobs);

// get all the jobs from the database
async function loadJobs() {
  const res = await fetch(API_URL);
  const jobs = await res.json();
  renderJobs(jobs); // display
}

// get jobs for a specific status only
async function filterJobs(status) {
  const res = await fetch(`${API_URL}/filter/${status}`);
  const jobs = await res.json();
  renderJobs(jobs);
}

// loop through jobs and make html
function renderJobs(jobs) {
  const container = document.getElementById("jobList");
  container.innerHTML = ""; // clear the list first
  jobs.forEach((job) => {
    const div = document.createElement("div");
    // fix the class name for css so it looks right
    const statusClass = "status-" + job.status.replace(" ", "");

    div.className = `job-card ${statusClass}`;
    div.innerHTML = `
            <input type="checkbox" class="job-check" value="${job._id}">
            <strong>${job.description}</strong> (${job.priority})<br>
            Location: ${job.location} <br>
            Status: <b>${job.status}</b> <br>
            <button onclick="archiveJob('${job._id}')">Archive</button>
        `;
    container.appendChild(div); // add to the page
  });
}

// add a new job to the db
async function addJob() {
  // get values from inputs
  const desc = document.getElementById("desc").value;
  const loc = document.getElementById("loc").value;
  const priority = document.getElementById("priority").value;

  // check if empty
  if (!desc || !loc) return alert("Please fill in fields");

  // send data to server
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      description: desc,
      location: loc,
      priority: priority,
    }),
  });

  // clear the boxes and reload the list
  document.getElementById("desc").value = "";
  document.getElementById("loc").value = "";
  loadJobs();
}

//Delete the job
async function archiveJob(id) {
  if (confirm("Archive this job?")) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadJobs(); // refresh list
  }
}

// update a bunch of jobs at once
async function batchUpdate() {
  // find all the checked boxes
  const checkboxes = document.querySelectorAll(".job-check:checked");
  const status = document.getElementById("batchStatus").value;
  // make an array of id'ss
  const ids = Array.from(checkboxes).map((cb) => cb.value);

  if (ids.length === 0) return alert("No jobs selected");

  // send update to backend
  await fetch(`${API_URL}/batch/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ids, status }),
  });

  loadJobs(); // refresh
}
