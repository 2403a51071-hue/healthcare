import{i as f,g as r,S as c,r as m,e as i,f as l,a as g,s as $,c as y,d as w}from"./app-BzjE8TjS.js";/* empty css                  */const n=f("prescriptions");if(n){let v=function(){const s=r(c.PRESCRIPTIONS,[]),t=o==="All"?s:s.filter(e=>e.status===o);document.getElementById("rx-count-label").textContent=`Showing ${t.length} prescription${t.length===1?"":"s"}`;const a=document.getElementById("prescriptions-grid");if(!t.length){a.innerHTML=`
        <div class="empty-state" style="grid-column:1/-1;">
          <div class="empty-state-icon"><i data-lucide="pill"></i></div>
          <h3 style="font-size:1.05rem;font-weight:700;">No prescriptions in this category</h3>
          <p class="text-sm text-muted mt-2">Prescriptions issued during consultations will appear here.</p>
        </div>
      `,m();return}a.innerHTML=t.map(e=>`
        <article class="card card-hover appointment-card">
          <div class="flex items-start justify-between gap-3">
            <div>
              <span class="text-xs fw-600 text-muted">${i(e.id)} • ${l(e.date)}</span>
              <h3 style="font-size:1.12rem;font-weight:700;color:#0F172A;margin-top:0.2rem;">${i(e.medicine)}</h3>
              <p class="text-sm text-primary fw-600">${i(e.doctorName)} (${i(e.specialization)})</p>
            </div>
            <span class="badge ${e.status==="Active"?"badge-success":"badge-neutral"}">
              <span class="badge-dot"></span>${i(e.status)}
            </span>
          </div>

          <div class="doctor-info-grid">
            <div>
              <div class="text-xs text-muted">Dosage</div>
              <div class="fw-600">${i(e.dosage)}</div>
            </div>
            <div>
              <div class="text-xs text-muted">Duration</div>
              <div class="fw-600">${i(e.duration)}</div>
            </div>
            <div style="grid-column: 1 / -1;">
              <div class="text-xs text-muted">Frequency &amp; Instructions</div>
              <div class="fw-600">${i(e.frequency)}</div>
              <div class="text-xs text-muted mt-2">${i(e.instructions)}</div>
            </div>
          </div>

          <div class="flex items-center flex-wrap gap-2">
            <button type="button" class="btn btn-soft btn-sm" data-view-rx="${i(e.id)}">
              <i data-lucide="file-text"></i>
              <span>View Prescription</span>
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-dl-rx="${i(e.id)}">
              <i data-lucide="download"></i>
              <span>Download</span>
            </button>
            <a href="${g("/pages/appointments.html?book=1")}" class="btn btn-teal-soft btn-sm">
              <i data-lucide="calendar-plus"></i>
              <span>Book Follow-up</span>
            </a>
          </div>
        </article>
      `).join(""),a.querySelectorAll("[data-view-rx]").forEach(e=>{e.addEventListener("click",()=>x(e.getAttribute("data-view-rx")))}),a.querySelectorAll("[data-dl-rx]").forEach(e=>{e.addEventListener("click",()=>u(e.getAttribute("data-dl-rx")))}),m()},x=function(s){const t=r(c.PRESCRIPTIONS,[]).find(e=>e.id===s);if(!t)return;const a=$({title:`Digital Prescription (${t.id})`,contentHtml:`
        <div style="border:1px solid var(--border);border-radius:12px;padding:1.15rem;background:var(--bg);margin-bottom:1rem;">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
            <div>
              <div class="fw-700" style="font-size:1.05rem;">${i(t.doctorName)}</div>
              <div class="text-xs text-primary fw-600">${i(t.specialization)} • HealthConnect E-Rx</div>
            </div>
            <div class="text-xs text-muted">Date: <strong>${l(t.date)}</strong></div>
          </div>
          <div style="border-top:1px dashed var(--border-strong);padding-top:0.85rem;">
            <div class="text-xs text-muted">Patient: <strong>${i(n.fullName)}</strong> (${i(n.patientCode||"#HC-88219")})</div>
          </div>
        </div>

        <div class="doctor-info-grid mb-3">
          <div><div class="text-xs text-muted">Medication</div><div class="fw-700">${i(t.medicine)}</div></div>
          <div><div class="text-xs text-muted">Dosage</div><div class="fw-600">${i(t.dosage)}</div></div>
          <div><div class="text-xs text-muted">Frequency</div><div class="fw-600">${i(t.frequency)}</div></div>
          <div><div class="text-xs text-muted">Duration</div><div class="fw-600">${i(t.duration)}</div></div>
        </div>

        <div>
          <div class="text-xs fw-700 text-muted mb-2">DOCTOR INSTRUCTIONS</div>
          <p class="text-sm" style="line-height:1.6;">${i(t.instructions)}</p>
        </div>
      `,footerHtml:`
        <button type="button" class="btn btn-outline" id="rx-modal-close">Close</button>
        <button type="button" class="btn btn-primary" id="rx-modal-dl"><i data-lucide="download"></i><span>Download Rx</span></button>
      `});a.querySelector("#rx-modal-close").addEventListener("click",y),a.querySelector("#rx-modal-dl").addEventListener("click",()=>u(t.id))},u=function(s){const t=r(c.PRESCRIPTIONS,[]).find(b=>b.id===s);if(!t)return;const a=["HEALTHCONNECT DIGITAL PRESCRIPTION (E-RX)","==========================================",`Prescription ID: ${t.id}`,`Date Issued: ${l(t.date)}`,`Patient: ${n.fullName} (${n.patientCode||"#HC-88219"})`,`Prescribing Doctor: ${t.doctorName} (${t.specialization})`,"",`Medicine: ${t.medicine}`,`Dosage: ${t.dosage}`,`Frequency: ${t.frequency}`,`Duration: ${t.duration}`,`Instructions: ${t.instructions}`,`Status: ${t.status}`,"","Note: Demo prescription generated by HealthConnect Smart Healthcare Portal."].join(`
`),e=new Blob([a],{type:"text/plain;charset=utf-8"}),p=URL.createObjectURL(e),d=document.createElement("a");d.href=p,d.download=`${t.id}_${t.medicine.replace(/[^a-z0-9]+/gi,"_")}.txt`,document.body.appendChild(d),d.click(),d.remove(),URL.revokeObjectURL(p),w(`Prescription ${t.id} downloaded.`,"success")},o="All";document.getElementById("rx-tabs").querySelectorAll(".tab-btn").forEach(s=>{s.addEventListener("click",()=>{document.querySelectorAll("#rx-tabs .tab-btn").forEach(t=>t.classList.remove("active")),s.classList.add("active"),o=s.getAttribute("data-tab"),v()})}),v()}
