
let jobs = [
  {id:1, company:"Google", position:"Frontend Dev", location:"Remote", type:"Full-time", salary:"$3000", description:"React Developer role", status:"all"},
  {id:2, company:"Amazon", position:"Backend Dev", location:"USA", type:"Full-time", salary:"$3500", description:"Node.js Developer", status:"all"},
  {id:3, company:"Microsoft", position:"UI Designer", location:"UK", type:"Remote", salary:"$2800", description:"Figma Expert needed", status:"all"},
  {id:4, company:"Tesla", position:"Engineer", location:"Germany", type:"Full-time", salary:"$4000", description:"Automation Engineer", status:"all"},
  {id:5, company:"Meta", position:"React Dev", location:"Canada", type:"Remote", salary:"$3200", description:"Frontend Specialist", status:"all"},
  {id:6, company:"Netflix", position:"Data Analyst", location:"USA", type:"Hybrid", salary:"$3100", description:"SQL + Python", status:"all"},
  {id:7, company:"Spotify", position:"Mobile Dev", location:"Sweden", type:"Remote", salary:"$2900", description:"Flutter Developer", status:"all"},
  {id:8, company:"Airbnb", position:"QA Engineer", location:"Remote", type:"Contract", salary:"$2500", description:"Testing Specialist", status:"all"}
];

let currentFilter = "all";

function renderJobs(){
  const list = document.getElementById("jobList");
  list.innerHTML = "";

  const filtered = jobs.filter(job =>
    currentFilter === "all" || job.status === currentFilter
  );

  filtered.forEach(job => {
    const div = document.createElement("div");
    div.className = "job-card";

    div.innerHTML = `
      <button class="delete-btn" onclick="deleteJob(event, ${job.id})">🗑</button>

      <h4>${job.position}</h4>
      <small>${job.company} • ${job.location}</small><br/>
      <small>${job.type} • ${job.salary}</small>

      <div style="margin-top:8px;">
        ${job.status === "interview" ? `<div class="badge interview-badge">Interview</div>` : ""}
        ${job.status === "rejected" ? `<div class="badge rejected-badge">Rejected</div>` : ""}
      </div>

      <div class="btn-group">
        <button class="btn interview" onclick="setStatus(event, ${job.id}, 'interview')">Interview</button>
        <button class="btn rejected" onclick="setStatus(event, ${job.id}, 'rejected')">Rejected</button>
      </div>
    `;

    div.onclick = () => showDetails(job);
    list.appendChild(div);
  });

  updateCounts();
}

function setStatus(event, id, status){
  event.stopPropagation();
  const job = jobs.find(j => j.id === id);
  if(job){
    job.status = status;
  }
  renderJobs();
}

function filterJobs(status, event){
  currentFilter = status;
  document.querySelectorAll(".tab").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
  renderJobs();
}

function showDetails(job){
  document.getElementById("detailTitle").innerText = job.position;
  document.getElementById("detailContent").innerText =
`Company: ${job.company}
Location: ${job.location}
Type: ${job.type}
Salary: ${job.salary}

Description:
${job.description}`;
}

function deleteJob(event, id){
  event.stopPropagation();
  if(confirm("Are you sure you want to delete this job?")){
    jobs = jobs.filter(job => job.id !== id);
    renderJobs();
  }
}

function updateCounts(){
  document.getElementById("allCount").innerText = jobs.length;
  document.getElementById("interviewCount").innerText = jobs.filter(j => j.status==="interview").length;
  document.getElementById("rejectedCount").innerText = jobs.filter(j => j.status==="rejected").length;
}

renderJobs();