let jobs = [
  {id:1, company:"React Native Developer", position:"Mobile First Corp", location:"Remote", type:"Full-time", salary:"$3000", description:"Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.", status:"all"},
  {id:2, company:"Web Designer & Developer", position:"ceo", location:"USA", type:"Full-time", salary:"$3500", description:"Create stunning web experiences for high-profile clients. Must have portfolio and experience with modern web design trends.", status:"all"},
  {id:3, company:"Data Visualization Specialist", position:"DataViz Solutions", location:"UK", type:"Remote", salary:"$2800",  status:"all"},
  {id:4, company:"Tesla", position:"Engineer", location:"Germany", type:"Full-time", salary:"$4000", description:"Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required.r", status:"all"},
  {id:5, company:"Meta", position:"React Dev", location:"Canada", type:"Remote", salary:"$3200", description:"Frontend Specialist", status:"all"},
  {id:6, company:"Netflix", position:"Data Analyst", location:"USA", type:"Hybrid", salary:"$3100", description:"Build enterprise applications with JavaScript and modern frameworks. We offer competitive compensation, health insurance, and professional development opportunities.", status:"all"},
  {id:7, company:"Spotify", position:"Mobile Dev", location:"Sweden", type:"Remote", salary:"$2900", description:"Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included.", status:"all"},
  {id:8, company:"Airbnb", position:"QA Engineer", location:"Remote", type:"Contract", salary:"$2500", description:"We are looking for an experienced Frontend Developer to build scalable web applications using React and TypeScript. You will work with a talented team on cutting-edge projects.", status:"all"}
];

let currentFilter = "all";

function renderJobs(){
  const list = document.getElementById("jobList");

  const filtered = jobs.filter(job =>
    currentFilter === "all" || job.status === currentFilter
  );

  list.innerHTML = "";
  if(filtered.length === 0){
    list.innerHTML = `
      <div style="text-align:center; padding:50px; color:gray;">
        <img src="pictures/jobs.png" alt="No jobs" style="width:150px; margin-bottom:20px;">
        <h3>No jobs available</h3>
        <p>Check back soon for new job opportunities.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(job => {
    const div = document.createElement("div");
    div.className = "job-card";

    div.innerHTML = `
      <button class="delete-btn" onclick="deleteJob(event, ${job.id})">🗑</button>

      <h4>${job.position}</h4>
      <small>${job.company} • ${job.location}</small><br/>
      <small>${job.type} • ${job.salary}</small>
      <p class="job-desc">${job.description}</p>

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