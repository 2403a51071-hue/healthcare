import{i as h,r as f,e as a,g as l,S as r,a as o,f as p}from"./app-BzjE8TjS.js";/* empty css                  */const u=h("dashboard");u&&(y(u),x(),$(),w(),C(),B(),f());function y(s){const e=new Date().getHours(),i=e<12?"Good morning":e<17?"Good afternoon":"Good evening",t=s.fullName.split(" ")[0];document.getElementById("dash-greeting").textContent=`${i}, ${s.fullName}!`,document.getElementById("dash-patient-pills").innerHTML=`
    <span class="welcome-pill">Patient ID: ${a(s.patientCode||"#HC-88219")}</span>
    <span class="welcome-pill">Blood Group: ${a(s.bloodGroup||"O+")}</span>
    <span class="welcome-pill">Allergies: ${a(s.allergies||"None")}</span>
    <span class="welcome-pill">Welcome, ${a(t)}</span>
  `}function x(){const s=l(r.VITALS,[]),e=s[s.length-1]||{heartRate:72,systolic:118,diastolic:76,weight:68.5,glucose:94},i=[{label:"Heart Rate",value:`${e.heartRate}`,unit:"bpm",badge:e.heartRate>=60&&e.heartRate<=100?"Normal":"Check",badgeClass:e.heartRate>=60&&e.heartRate<=100?"badge-success":"badge-warning",sub:"Resting pulse rhythm",icon:"heart-pulse",iconBg:"var(--danger-bg)",iconColor:"var(--danger)"},{label:"Blood Pressure",value:`${e.systolic}/${e.diastolic}`,unit:"mmHg",badge:e.systolic<=125?"Optimal":"Elevated",badgeClass:e.systolic<=125?"badge-teal":"badge-warning",sub:"Target < 120/80 mmHg",icon:"gauge",iconBg:"var(--primary-light)",iconColor:"var(--primary)"},{label:"Weight",value:`${e.weight}`,unit:"kg",badge:"On Track",badgeClass:"badge-primary",sub:"Healthy range",icon:"scale",iconBg:"var(--secondary-light)",iconColor:"var(--secondary-hover)"},{label:"Blood Sugar",value:`${e.glucose}`,unit:"mg/dL",badge:e.glucose<105?"Normal":"Monitor",badgeClass:e.glucose<105?"badge-success":"badge-warning",sub:"Fasting glucose level",icon:"droplets",iconBg:"var(--warning-bg)",iconColor:"var(--warning)"}];document.getElementById("dash-vitals-cards").innerHTML=i.map(t=>`
      <article class="card vital-card">
        <div class="vital-top">
          <span class="vital-icon" style="background:${t.iconBg};color:${t.iconColor};">
            <i data-lucide="${t.icon}"></i>
          </span>
          <span class="badge ${t.badgeClass}">${t.badge}</span>
        </div>
        <div>
          <div class="text-xs text-muted fw-600">${t.label}</div>
          <div class="vital-value">${a(t.value)} <span class="vital-unit">${t.unit}</span></div>
          <div class="text-xs text-muted mt-2">${t.sub}</div>
        </div>
      </article>
    `).join("")}function $(){const e=l(r.APPOINTMENTS,[]).find(t=>t.status==="Upcoming"),i=document.getElementById("dash-upcoming-hero");if(!e){i.innerHTML=`
      <div class="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 style="font-size:1.1rem;font-weight:700;">No Upcoming Appointments</h2>
          <p class="text-sm text-muted mt-2">Schedule a consultation with one of our verified specialists.</p>
        </div>
        <a href="${o("/pages/appointments.html?book=1")}" class="btn btn-primary">Book Appointment</a>
      </div>
    `;return}i.innerHTML=`
    <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
      <span class="badge badge-teal"><span class="badge-dot"></span>Upcoming Appointment</span>
      <span class="text-xs fw-600 text-muted">${p(e.date)} • ${a(e.time)}</span>
    </div>
    <div class="flex items-center justify-between flex-wrap gap-4">
      <div class="flex items-center gap-3">
        <img src="${a(o(e.doctorImage||"/images/doctor-1.jpg"))}" alt="${a(e.doctorName)}" style="width:62px;height:62px;border-radius:14px;object-fit:cover;border:2px solid var(--primary-light);" />
        <div>
          <h3 style="font-size:1.12rem;font-weight:700;color:#0F172A;">${a(e.doctorName)}</h3>
          <p class="text-sm text-primary fw-600">${a(e.specialization)} • ${a(e.hospital||"HealthConnect Clinic")}</p>
          <p class="text-xs text-muted mt-2">Type: <strong>${a(e.type)}</strong> • ID: ${a(e.id)}</p>
        </div>
      </div>
      <div class="flex items-center gap-2 flex-wrap">
        <a href="${o("/pages/consultation.html")}?apt=${encodeURIComponent(e.id)}" class="btn btn-primary">
          <i data-lucide="video"></i>
          <span>Join Consultation</span>
        </a>
        <a href="${o("/pages/appointments.html")}" class="btn btn-outline">Manage</a>
      </div>
    </div>
  `}function w(){const s=l(r.APPOINTMENTS,[]).slice(0,4),e=document.getElementById("dash-recent-appointments");if(!s.length){e.innerHTML='<p class="text-sm text-muted">No appointments recorded yet.</p>';return}const i={Upcoming:"badge-primary",Completed:"badge-success",Cancelled:"badge-danger"};e.innerHTML=s.map(t=>`
      <div class="list-row">
        <div class="flex items-center gap-3" style="min-width:0;">
          <img src="${a(o(t.doctorImage||"/images/doctor-1.jpg"))}" alt="${a(t.doctorName)}" style="width:42px;height:42px;border-radius:10px;object-fit:cover;flex-shrink:0;" />
          <div style="min-width:0;">
            <div class="text-sm fw-700" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${a(t.doctorName)}</div>
            <div class="text-xs text-muted">${a(t.specialization)} • ${p(t.date)} at ${a(t.time)}</div>
          </div>
        </div>
        <span class="badge ${i[t.status]||"badge-neutral"}">${a(t.status)}</span>
      </div>
    `).join("")}function C(){const s=l(r.PRESCRIPTIONS,[]).slice(0,3),e=document.getElementById("dash-recent-prescriptions");if(!s.length){e.innerHTML='<p class="text-sm text-muted">No prescriptions found.</p>';return}e.innerHTML=s.map(i=>`
      <div class="list-row">
        <div style="min-width:0;">
          <div class="text-sm fw-700">${a(i.medicine)}</div>
          <div class="text-xs text-muted">${a(i.frequency)} • ${a(i.duration)}</div>
          <div class="text-xs text-primary fw-600 mt-2">By ${a(i.doctorName)}</div>
        </div>
        <span class="badge ${i.status==="Active"?"badge-success":"badge-neutral"}">${a(i.status)}</span>
      </div>
    `).join("")}let c=null;function B(){const s=document.getElementById("dash-health-chart"),e=document.getElementById("dash-chart-metric");if(!s||!window.Chart)return;const i=l(r.VITALS,[]),t=i.map(n=>p(n.date)),g={heartRate:{label:"Heart Rate (bpm)",color:"#2563EB",bg:"rgba(37, 99, 235, 0.12)"},systolic:{label:"Systolic BP (mmHg)",color:"#14B8A6",bg:"rgba(20, 184, 166, 0.14)"},glucose:{label:"Blood Sugar (mg/dL)",color:"#F59E0B",bg:"rgba(245, 158, 11, 0.14)"},weight:{label:"Weight (kg)",color:"#10B981",bg:"rgba(16, 185, 129, 0.14)"}};function m(n){const d=g[n]||g.heartRate,b=i.map(v=>Number(v[n]));c&&c.destroy(),c=new window.Chart(s,{type:"line",data:{labels:t,datasets:[{label:d.label,data:b,borderColor:d.color,backgroundColor:d.bg,borderWidth:2.5,fill:!0,tension:.35,pointRadius:4,pointBackgroundColor:"#FFFFFF",pointBorderColor:d.color,pointBorderWidth:2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}},scales:{x:{grid:{display:!1},ticks:{color:"#64748B",font:{size:11}}},y:{grid:{color:"#F1F5F9"},ticks:{color:"#64748B",font:{size:11}}}}}})}m((e==null?void 0:e.value)||"heartRate"),e==null||e.addEventListener("change",n=>m(n.target.value))}
