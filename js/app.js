const internships = [
  {id:"INT-101",title:"Frontend Intern",domain:"Full Stack Development",mode:"Remote",location:"India",skills:["HTML","CSS","JavaScript"],openings:3,description:"Work with a friendly product team to build accessible, responsive web interfaces. You will practise semantic HTML, modern CSS, and JavaScript DOM fundamentals.",duration:"8 weeks",level:"Beginner friendly",about:"A fictional learning opportunity created for this project."},
  {id:"INT-102",title:"API Engineering Intern",domain:"Full Stack Development",mode:"Hybrid",location:"Pune",skills:["Node.js","SQL","Testing"],openings:2,description:"Learn how web applications exchange information. Assist with API documentation, request validation, and testing in a guided environment.",duration:"10 weeks",level:"Beginner friendly",about:"A fictional learning opportunity created for this project."},
  {id:"INT-103",title:"UI/UX Intern",domain:"UI/UX",mode:"Remote",location:"India",skills:["Figma","Research","Accessibility"],openings:1,description:"Explore user-centred design through simple research tasks, wireframes, and accessibility reviews. Build a small case study with mentor feedback.",duration:"6 weeks",level:"Beginner friendly",about:"A fictional learning opportunity created for this project."},
  {id:"INT-104",title:"Data Analyst Intern",domain:"Data Analytics",mode:"On-site",location:"Bengaluru",skills:["Excel","SQL","Data visualisation"],openings:2,description:"Practise cleaning sample datasets, writing basic queries, and presenting clear findings with charts and short explanations.",duration:"8 weeks",level:"Beginner friendly",about:"A fictional learning opportunity created for this project."},
  {id:"INT-105",title:"Security Operations Intern",domain:"Cyber Security",mode:"Remote",location:"India",skills:["Linux","Logs","Networking"],openings:1,description:"Understand defensive security basics by reviewing fictional system logs, documenting observations, and learning safe incident-response concepts.",duration:"6 weeks",level:"Beginner friendly",about:"A fictional learning opportunity created for this project."}
];

const grid = document.querySelector("#internship-grid");
const searchInput = document.querySelector("#search-input");
const domainFilter = document.querySelector("#domain-filter");
const modeFilter = document.querySelector("#mode-filter");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const errorState = document.querySelector("#error-state");
const statusMessage = document.querySelector("#status-message");
const detailsDialog = document.querySelector("#details-dialog");
const applicationDialog = document.querySelector("#application-dialog");
let loadTimer;

const domains = [...new Set(internships.map(item => item.domain))];
domains.forEach(domain => {
  const option = document.createElement("option");
  option.value = domain;
  option.textContent = domain;
  domainFilter.append(option);
});

function safeText(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function filteredInternships() {
  const query = searchInput.value.trim().toLowerCase();
  const domain = domainFilter.value;
  const mode = modeFilter.value;
  return internships.filter(item => {
    const searchable = [item.title,item.domain,item.mode,item.location,...item.skills].join(" ").toLowerCase();
    return (!query || searchable.includes(query)) && (domain === "all" || item.domain === domain) && (mode === "all" || item.mode === mode);
  });
}
function cardMarkup(item,index) {
  const initials = item.domain.split(" ").map(word=>word[0]).join("").slice(0,2).toUpperCase();
  const tone = ["","orange","blue"][index%3];
  return `<article class="internship-card">
    <div class="card-top"><span class="company-mark ${tone}" aria-hidden="true">${initials}</span><span class="tag">${safeText(item.mode)}</span></div>
    <h3>${safeText(item.title)}</h3><p class="domain-name">${safeText(item.domain)}</p>
    <div class="meta-row"><span>⌖ ${safeText(item.location)}</span><span>◷ ${safeText(item.duration)}</span></div>
    <div class="skills" aria-label="Required skills">${item.skills.map(skill=>`<span class="skill">${safeText(skill)}</span>`).join("")}</div>
    <div class="card-footer"><span class="openings">${item.openings} opening${item.openings===1?"":"s"}</span>
      <div class="card-actions"><button class="text-action" type="button" data-details="${safeText(item.id)}" aria-label="View details for ${safeText(item.title)}">Details</button><button class="text-action" type="button" data-apply="${safeText(item.id)}" aria-label="Apply for ${safeText(item.title)}">Apply ↗</button></div>
    </div></article>`;
}
function render() {
  const results = filteredInternships();
  grid.innerHTML = results.map(cardMarkup).join("");
  grid.hidden = results.length === 0;
  emptyState.hidden = results.length !== 0;
  errorState.hidden = true;
  resultsCount.textContent = `Showing ${results.length} of ${internships.length} opportunit${results.length===1?"y":"ies"}`;
  statusMessage.hidden = true;
}
function clearFilters() {
  searchInput.value = "";
  domainFilter.value = "all";
  modeFilter.value = "all";
  render();
  searchInput.focus();
}
[searchInput,domainFilter,modeFilter].forEach(control => control.addEventListener("input",render));
document.querySelector("#clear-filters").addEventListener("click",clearFilters);
document.querySelector("#empty-clear").addEventListener("click",clearFilters);

// Keyboard shortcut: press / to focus search, unless the user is typing in a field.
document.addEventListener("keydown",event=>{
  const tag = document.activeElement?.tagName;
  if(event.key === "/" && !["INPUT","TEXTAREA","SELECT"].includes(tag) && !event.ctrlKey && !event.metaKey){
    event.preventDefault(); searchInput.focus();
  }
  if(event.key === "Escape"){
    if(detailsDialog.open) detailsDialog.close();
    if(applicationDialog.open) applicationDialog.close();
  }
});

grid.addEventListener("click",event=>{
  const detailsButton = event.target.closest("[data-details]");
  const applyButton = event.target.closest("[data-apply]");
  if(detailsButton) showDetails(detailsButton.dataset.details);
  if(applyButton) showApplication(applyButton.dataset.apply);
});
function showDetails(id) {
  const item = internships.find(record=>record.id===id);
  if(!item) return;
  document.querySelector("#dialog-body").innerHTML = `<p class="eyebrow">${safeText(item.id)} · INTERNSHIP</p><h2 id="dialog-title">${safeText(item.title)}</h2><p class="detail-domain">${safeText(item.domain)}</p><p class="detail-description">${safeText(item.description)}</p><div class="detail-list">${item.skills.map(skill=>`<span class="skill">${safeText(skill)}</span>`).join("")}</div><div class="detail-meta"><b>Work mode:</b> ${safeText(item.mode)} &nbsp;·&nbsp; <b>Location:</b> ${safeText(item.location)}<br><b>Duration:</b> ${safeText(item.duration)} &nbsp;·&nbsp; <b>Level:</b> ${safeText(item.level)}<br><b>Openings:</b> ${item.openings}</div><p class="detail-description">${safeText(item.about)}</p><button class="primary-button" type="button" data-dialog-apply="${safeText(item.id)}">Apply for this role ↗</button>`;
  detailsDialog.showModal();
}
document.querySelector(".dialog-close").addEventListener("click",()=>detailsDialog.close());
detailsDialog.addEventListener("click",event=>{if(event.target===detailsDialog)detailsDialog.close()});
document.querySelector("#dialog-body").addEventListener("click",event=>{
  const button=event.target.closest("[data-dialog-apply]");
  if(button){const id=button.dataset.dialogApply;detailsDialog.close();showApplication(id);}
});
function showApplication(id){
  const item=internships.find(record=>record.id===id);
  if(!item)return;
  document.querySelector("#application-id").value=id;
  document.querySelector("#application-role").textContent=`Applying for: ${item.title} · ${item.domain}`;
  document.querySelector("#application-feedback").textContent="";
  document.querySelector("#application-feedback").className="form-feedback";
  document.querySelector("#application-form").reset();
  document.querySelector("#application-id").value=id;
  ["name-error","email-error"].forEach(id=>document.getElementById(id).textContent="");
  applicationDialog.showModal();
  setTimeout(()=>document.querySelector("#applicant-name").focus(),50);
}
document.querySelector(".application-close").addEventListener("click",()=>applicationDialog.close());
applicationDialog.addEventListener("click",event=>{if(event.target===applicationDialog)applicationDialog.close()});
document.querySelector("#application-form").addEventListener("submit",event=>{
  event.preventDefault();
  const name=document.querySelector("#applicant-name").value.trim();
  const email=document.querySelector("#applicant-email").value.trim();
  const emailOK=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  document.querySelector("#name-error").textContent=name.length<2?"Please enter your name (at least 2 characters).":"";
  document.querySelector("#email-error").textContent=emailOK?"":"Please enter a valid email address.";
  const feedback=document.querySelector("#application-feedback");
  if(name.length<2||!emailOK){feedback.textContent="Please correct the highlighted fields.";feedback.className="form-feedback error";return;}
  feedback.textContent="Demo application validated successfully. No personal information was sent or saved.";
  feedback.className="form-feedback";
});

function simulateLoad(){
  clearTimeout(loadTimer);
  grid.hidden=true; emptyState.hidden=true; errorState.hidden=true;
  statusMessage.hidden=false;statusMessage.textContent="Loading internship opportunities…";
  loadTimer=setTimeout(()=>{
    // Local sample data is available offline; render() is also the retry action.
    statusMessage.hidden=true;render();
  },250);
}
document.querySelector("#retry-button").addEventListener("click",simulateLoad);
document.querySelector("#total-count").textContent=internships.length;
simulateLoad();
