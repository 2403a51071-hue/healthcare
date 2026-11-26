import{i as A,g as m,S as c,r as w,e as a,f,s as L,c as g,d as b,j as O,h as E,b as M}from"./app-BzjE8TjS.js";/* empty css                  */const i=A("records");if(i){let $=function(){document.getElementById("records-history-summary").innerHTML=`
      <article class="card">
        <div class="flex items-center gap-2 mb-2">
          <span class="badge badge-danger"><i data-lucide="alert-triangle" style="width:13px;height:13px;"></i>Allergies</span>
        </div>
        <h3 style="font-size:1rem;font-weight:700;margin-bottom:0.25rem;">Known Allergies</h3>
        <p class="text-sm text-muted">${a(i.allergies||"No known drug or food allergies reported.")}</p>
      </article>

      <article class="card">
        <div class="flex items-center gap-2 mb-2">
          <span class="badge badge-warning"><i data-lucide="heart-pulse" style="width:13px;height:13px;"></i>Medical History</span>
        </div>
        <h3 style="font-size:1rem;font-weight:700;margin-bottom:0.25rem;">Existing Conditions</h3>
        <p class="text-sm text-muted">${a(i.conditions||"No chronic conditions recorded.")}</p>
      </article>

      <article class="card">
        <div class="flex items-center gap-2 mb-2">
          <span class="badge badge-primary"><i data-lucide="droplet" style="width:13px;height:13px;"></i>Patient Baseline</span>
        </div>
        <h3 style="font-size:1rem;font-weight:700;margin-bottom:0.25rem;">Blood Group: ${a(i.bloodGroup||"O+")}</h3>
        <p class="text-sm text-muted">Emergency: ${a(i.emergencyContact||"Update in My Profile")}</p>
      </article>
    `},u=function(){var s;const o=m(c.RECORDS,[]),e=y.value.trim().toLowerCase(),r=o.filter(t=>{const p=v==="All"||t.category===v,n=!e||t.title.toLowerCase().includes(e)||t.doctorOrLab.toLowerCase().includes(e)||t.category.toLowerCase().includes(e);return p&&n}),l=document.getElementById("records-table-wrap");if(!r.length){l.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon"><i data-lucide="folder-open"></i></div>
          <h3 style="font-size:1.05rem;font-weight:700;">No medical records found</h3>
          <p class="text-sm text-muted mt-2 mb-4">Upload a lab report or clear your search filter.</p>
          <button type="button" class="btn btn-primary" id="empty-upload-btn">Upload Medical Report</button>
        </div>
      `,(s=document.getElementById("empty-upload-btn"))==null||s.addEventListener("click",x),w();return}const d={Normal:"badge-success",Optimal:"badge-teal",Reviewed:"badge-primary","Attention Needed":"badge-warning"};l.innerHTML=`
      <table class="data-table">
        <thead>
          <tr>
            <th>Report Name</th>
            <th>Category</th>
            <th>Lab / Hospital</th>
            <th>Date</th>
            <th>Status</th>
            <th style="text-align:right;">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${r.map(t=>`
            <tr>
              <td>
                <div class="fw-700" style="color:#0F172A;">${a(t.title)}</div>
                <div class="text-xs text-muted">${a(t.fileName||"report.pdf")} • ${a(t.fileSize||"1.0 MB")}</div>
              </td>
              <td><span class="badge badge-neutral">${a(t.category)}</span></td>
              <td class="text-sm">${a(t.doctorOrLab)}</td>
              <td class="text-sm">${f(t.date)}</td>
              <td><span class="badge ${d[t.status]||"badge-primary"}">${a(t.status)}</span></td>
              <td style="text-align:right;white-space:nowrap;">
                <button type="button" class="btn btn-soft btn-sm" data-view-rec="${a(t.id)}">
                  <i data-lucide="eye"></i>
                  <span>View</span>
                </button>
                <button type="button" class="btn btn-outline btn-sm" data-dl-rec="${a(t.id)}">
                  <i data-lucide="download"></i>
                  <span>Download</span>
                </button>
                <button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger);" data-del-rec="${a(t.id)}" title="Delete record">
                  <i data-lucide="trash-2"></i>
                </button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `,l.querySelectorAll("[data-view-rec]").forEach(t=>{t.addEventListener("click",()=>C(t.getAttribute("data-view-rec")))}),l.querySelectorAll("[data-dl-rec]").forEach(t=>{t.addEventListener("click",()=>h(t.getAttribute("data-dl-rec")))}),l.querySelectorAll("[data-del-rec]").forEach(t=>{t.addEventListener("click",()=>D(t.getAttribute("data-del-rec")))}),w()},C=function(o){const e=m(c.RECORDS,[]).find(l=>l.id===o);if(!e)return;const r=L({title:e.title,contentHtml:`
        <div class="doctor-info-grid mb-4">
          <div><div class="text-xs text-muted">Record ID</div><div class="fw-600">${a(e.id)}</div></div>
          <div><div class="text-xs text-muted">Category</div><div class="fw-600">${a(e.category)}</div></div>
          <div><div class="text-xs text-muted">Lab / Center</div><div class="fw-600">${a(e.doctorOrLab)}</div></div>
          <div><div class="text-xs text-muted">Date</div><div class="fw-600">${f(e.date)}</div></div>
        </div>
        <div class="mb-3">
          <div class="text-xs fw-700 text-muted mb-2">CLINICAL FINDINGS &amp; SUMMARY</div>
          <p class="text-sm" style="background:var(--bg);padding:0.9rem;border-radius:8px;border:1px solid var(--border);line-height:1.6;">${a(e.summary)}</p>
        </div>
        <div class="text-xs text-muted">Attachment: <strong>${a(e.fileName||"document.pdf")}</strong> (${a(e.fileSize||"1.0 MB")})</div>
      `,footerHtml:`
        <button type="button" class="btn btn-outline" id="rec-close-btn">Close</button>
        <button type="button" class="btn btn-primary" id="rec-dl-modal-btn"><i data-lucide="download"></i><span>Download Report</span></button>
      `});r.querySelector("#rec-close-btn").addEventListener("click",g),r.querySelector("#rec-dl-modal-btn").addEventListener("click",()=>h(e.id))},h=function(o){const e=m(c.RECORDS,[]).find(t=>t.id===o);if(!e)return;const r=["HEALTHCONNECT - MEDICAL REPORT SUMMARY","======================================",`Patient: ${i.fullName} (${i.patientCode||"#HC-88219"})`,`Record ID: ${e.id}`,`Report Title: ${e.title}`,`Category: ${e.category}`,`Lab / Hospital: ${e.doctorOrLab}`,`Date: ${f(e.date)}`,`Status: ${e.status}`,"","Clinical Summary:",e.summary,"","Generated via HealthConnect Smart Healthcare Portal (Demo)"].join(`
`),l=new Blob([r],{type:"text/plain;charset=utf-8"}),d=URL.createObjectURL(l),s=document.createElement("a");s.href=d,s.download=`${e.id}_${e.title.replace(/[^a-z0-9]+/gi,"_")}.txt`,document.body.appendChild(s),s.click(),s.remove(),URL.revokeObjectURL(d),b(`Downloaded ${e.title}.`,"success")},D=function(o){M({title:"Delete Medical Record",message:"Remove this medical record from your LocalStorage history?",confirmText:"Delete Record",danger:!0,onConfirm:()=>{const e=m(c.RECORDS,[]).filter(r=>r.id!==o);E(c.RECORDS,e),u(),b("Medical record removed.","info")}})},x=function(){const o=new Date().toISOString().split("T")[0],e=L({title:"Upload Medical Report",contentHtml:`
        <form id="upload-record-form" class="flex" style="flex-direction:column;gap:0.9rem;">
          <div class="form-group">
            <label class="form-label" for="rec-title">Report Title</label>
            <input type="text" id="rec-title" class="form-control" placeholder="e.g. Thyroid Profile (TSH, T3, T4)" required />
          </div>
          <div class="grid-2" style="gap:0.85rem;">
            <div class="form-group">
              <label class="form-label" for="rec-cat">Category</label>
              <select id="rec-cat" class="form-select">
                <option value="Lab Report">Lab Report</option>
                <option value="Diagnostic Report">Diagnostic Report</option>
                <option value="Uploaded Document">Uploaded Document</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="rec-date">Report Date</label>
              <input type="date" id="rec-date" class="form-control" value="${o}" required />
            </div>
          </div>
          <div class="grid-2" style="gap:0.85rem;">
            <div class="form-group">
              <label class="form-label" for="rec-lab">Lab / Doctor / Hospital</label>
              <input type="text" id="rec-lab" class="form-control" placeholder="e.g. Apollo Diagnostics" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="rec-status">Status</label>
              <select id="rec-status" class="form-select">
                <option value="Normal">Normal</option>
                <option value="Optimal">Optimal</option>
                <option value="Reviewed">Reviewed</option>
                <option value="Attention Needed">Attention Needed</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="rec-file">Select Document (Optional Demo Metadata)</label>
            <input type="file" id="rec-file" class="form-control" accept=".pdf,.png,.jpg,.jpeg,.txt" />
          </div>
          <div class="form-group">
            <label class="form-label" for="rec-summary">Clinical Summary / Notes</label>
            <textarea id="rec-summary" class="form-textarea" placeholder="Key test values or doctor remarks..." required></textarea>
          </div>
        </form>
      `,footerHtml:`
        <button type="button" class="btn btn-outline" id="rec-up-cancel">Cancel</button>
        <button type="button" class="btn btn-primary" id="rec-up-save">Save Report</button>
      `});e.querySelector("#rec-up-cancel").addEventListener("click",g),e.querySelector("#rec-up-save").addEventListener("click",()=>{var S;const r=e.querySelector("#rec-title").value.trim(),l=e.querySelector("#rec-cat").value,d=e.querySelector("#rec-date").value,s=e.querySelector("#rec-lab").value.trim(),t=e.querySelector("#rec-status").value,p=e.querySelector("#rec-summary").value.trim(),n=(S=e.querySelector("#rec-file").files)==null?void 0:S[0];if(!r||!d||!s||!p){b("Please fill in report title, date, lab name, and summary.","error");return}const R=m(c.RECORDS,[]);R.unshift({id:O("REC"),userId:i.id,title:r,category:l,doctorOrLab:s,date:d,status:t,summary:p,fileName:n?n.name:`${r.replace(/\s+/g,"_")}.pdf`,fileSize:n?`${Math.max(1,Math.round(n.size/1024))} KB`:"520 KB"}),E(c.RECORDS,R),g(),u(),b("Medical report saved successfully!","success")})},v="All";const y=document.getElementById("records-search-input");document.getElementById("records-tabs").querySelectorAll(".tab-btn").forEach(o=>{o.addEventListener("click",()=>{document.querySelectorAll("#records-tabs .tab-btn").forEach(e=>e.classList.remove("active")),o.classList.add("active"),v=o.getAttribute("data-cat"),u()})}),y.addEventListener("input",u),document.getElementById("upload-record-btn").addEventListener("click",x),$(),u()}
