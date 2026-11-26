import{i as C,s as $,c as y,d as f,g as d,S as o,j as L,h as H,f as w,r as R,e as S}from"./app-BzjE8TjS.js";/* empty css                  */const k=C("health-tracker");if(k){let E=function(){const t=[...d(o.VITALS,[])].sort((e,a)=>e.date.localeCompare(a.date));if(u==="weekly"){const e=new Date;e.setDate(e.getDate()-7);const a=t.filter(s=>new Date(`${s.date}T00:00:00`)>=e);return a.length>=2?a:t.slice(-5)}return t},B=function(){const t=[...d(o.VITALS,[])].sort((r,m)=>r.date.localeCompare(m.date)),e=t[t.length-1]||{heartRate:72,systolic:118,diastolic:76,glucose:94,weight:68.5,steps:8420},a=(Number(k.heightCm)||175)/100,s=(Number(e.weight)/(a*a)).toFixed(1),l=s<18.5?{label:"Underweight",cls:"badge-warning"}:s<25?{label:"Healthy BMI",cls:"badge-success"}:s<30?{label:"Overweight",cls:"badge-warning"}:{label:"Obese",cls:"badge-danger"},n=[{title:"Heart Rate",value:`${e.heartRate}`,unit:"bpm",badge:e.heartRate<=100&&e.heartRate>=60?"Normal":"Check",badgeCls:e.heartRate<=100&&e.heartRate>=60?"badge-success":"badge-warning",icon:"heart-pulse",bg:"var(--danger-bg)",color:"var(--danger)"},{title:"Blood Pressure",value:`${e.systolic}/${e.diastolic}`,unit:"mmHg",badge:e.systolic<=125?"Optimal":"Elevated",badgeCls:e.systolic<=125?"badge-teal":"badge-warning",icon:"gauge",bg:"var(--primary-light)",color:"var(--primary)"},{title:"Blood Glucose",value:`${e.glucose}`,unit:"mg/dL",badge:e.glucose<105?"Normal":"Elevated",badgeCls:e.glucose<105?"badge-success":"badge-warning",icon:"droplets",bg:"var(--warning-bg)",color:"var(--warning)"},{title:"Weight",value:`${e.weight}`,unit:"kg",badge:"Tracked",badgeCls:"badge-primary",icon:"scale",bg:"var(--secondary-light)",color:"var(--secondary-hover)"},{title:"Body Mass Index (BMI)",value:`${s}`,unit:"kg/m²",badge:l.label,badgeCls:l.cls,icon:"user-check",bg:"var(--success-bg)",color:"var(--success)"},{title:"Daily Activity",value:`${Number(e.steps||0).toLocaleString()}`,unit:"steps",badge:e.steps>=7500?"Active Goal":"Keep Moving",badgeCls:e.steps>=7500?"badge-teal":"badge-neutral",icon:"footprints",bg:"var(--primary-light)",color:"var(--primary)"}];document.getElementById("tracker-summary-cards").innerHTML=n.map(r=>`
        <article class="card vital-card">
          <div class="vital-top">
            <span class="vital-icon" style="background:${r.bg};color:${r.color};">
              <i data-lucide="${r.icon}"></i>
            </span>
            <span class="badge ${r.badgeCls}">${r.badge}</span>
          </div>
          <div>
            <div class="text-xs text-muted fw-600">${r.title}</div>
            <div class="vital-value">${S(r.value)} <span class="vital-unit">${r.unit}</span></div>
          </div>
        </article>
      `).join("")},b=function(){if(!window.Chart)return;const t=E(),e=t.map(l=>w(l.date)),a=document.getElementById("tracker-hr-glucose-chart");i&&i.destroy(),i=new window.Chart(a,{type:"line",data:{labels:e,datasets:[{label:"Heart Rate (bpm)",data:t.map(l=>l.heartRate),borderColor:"#2563EB",backgroundColor:"rgba(37, 99, 235, 0.1)",tension:.35,fill:!0},{label:"Blood Glucose (mg/dL)",data:t.map(l=>l.glucose),borderColor:"#14B8A6",backgroundColor:"rgba(20, 184, 166, 0.08)",tension:.35,fill:!0}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{x:{grid:{display:!1}},y:{grid:{color:"#F1F5F9"}}}}});const s=document.getElementById("tracker-bp-weight-chart");c&&c.destroy(),c=new window.Chart(s,{type:"bar",data:{labels:e,datasets:[{label:"Systolic BP (mmHg)",data:t.map(l=>l.systolic),backgroundColor:"rgba(37, 99, 235, 0.85)",borderRadius:6},{label:"Diastolic BP (mmHg)",data:t.map(l=>l.diastolic),backgroundColor:"rgba(20, 184, 166, 0.85)",borderRadius:6},{label:"Weight (kg)",data:t.map(l=>l.weight),type:"line",borderColor:"#F59E0B",backgroundColor:"#F59E0B",tension:.3}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{x:{grid:{display:!1}},y:{grid:{color:"#F1F5F9"}}}}})},I=function(){const t=[...d(o.VITALS,[])].sort((a,s)=>s.date.localeCompare(a.date)),e=document.getElementById("tracker-history-table");if(!t.length){e.innerHTML='<div class="empty-state">No health measurements recorded yet.</div>';return}e.innerHTML=`
      <table class="data-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Heart Rate</th>
            <th>Blood Pressure</th>
            <th>Glucose</th>
            <th>Weight</th>
            <th>Steps</th>
          </tr>
        </thead>
        <tbody>
          ${t.map(a=>`
            <tr>
              <td>
                <div class="fw-600">${w(a.date)}</div>
                <div class="text-xs text-muted">${S(a.notes||"")}</div>
              </td>
              <td>${a.heartRate} bpm</td>
              <td>${a.systolic}/${a.diastolic} mmHg</td>
              <td>${a.glucose} mg/dL</td>
              <td>${a.weight} kg</td>
              <td>${Number(a.steps||0).toLocaleString()}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `},v=function({date:t,heartRate:e,systolic:a,diastolic:s,glucose:l,weight:n,steps:r,notes:m}){if(!t||e<=0||a<=0||s<=0||l<=0||n<=0)return f("Please enter valid positive measurement values.","error"),!1;const h=d(o.VITALS,[]);return h.push({id:L("VIT"),date:t,heartRate:Number(e),systolic:Number(a),diastolic:Number(s),glucose:Number(l),weight:Number(n),steps:Number(r||0),notes:m||"Manual entry"}),H(o.VITALS,h),p(),f("Health measurement saved and dashboard updated!","success"),!0},p=function(){B(),b(),I(),R()},u="weekly",i=null,c=null;const g=document.getElementById("m-date");g&&(g.value=new Date().toISOString().split("T")[0]),document.getElementById("inline-measure-form").addEventListener("submit",t=>{t.preventDefault(),v({date:document.getElementById("m-date").value,heartRate:document.getElementById("m-hr").value,systolic:document.getElementById("m-sys").value,diastolic:document.getElementById("m-dia").value,glucose:document.getElementById("m-glucose").value,weight:document.getElementById("m-weight").value,steps:document.getElementById("m-steps").value,notes:document.getElementById("m-notes").value.trim()})&&(document.getElementById("m-notes").value="")}),document.getElementById("open-measure-modal-btn").addEventListener("click",()=>{const t=new Date().toISOString().split("T")[0],e=$({title:"Add Health Measurement",contentHtml:`
        <div class="flex" style="flex-direction:column;gap:0.85rem;">
          <div class="form-group">
            <label class="form-label" for="mm-date">Date</label>
            <input type="date" id="mm-date" class="form-control" value="${t}" />
          </div>
          <div class="grid-2" style="gap:0.8rem;">
            <div class="form-group"><label class="form-label" for="mm-hr">Heart Rate (bpm)</label><input type="number" id="mm-hr" class="form-control" value="72" /></div>
            <div class="form-group"><label class="form-label" for="mm-glucose">Glucose (mg/dL)</label><input type="number" id="mm-glucose" class="form-control" value="94" /></div>
            <div class="form-group"><label class="form-label" for="mm-sys">Systolic (mmHg)</label><input type="number" id="mm-sys" class="form-control" value="118" /></div>
            <div class="form-group"><label class="form-label" for="mm-dia">Diastolic (mmHg)</label><input type="number" id="mm-dia" class="form-control" value="76" /></div>
            <div class="form-group"><label class="form-label" for="mm-weight">Weight (kg)</label><input type="number" step="0.1" id="mm-weight" class="form-control" value="68.5" /></div>
            <div class="form-group"><label class="form-label" for="mm-steps">Steps</label><input type="number" id="mm-steps" class="form-control" value="8500" /></div>
          </div>
          <div class="form-group">
            <label class="form-label" for="mm-notes">Notes</label>
            <input type="text" id="mm-notes" class="form-control" placeholder="Evening checkup" />
          </div>
        </div>
      `,footerHtml:`
        <button type="button" class="btn btn-outline" id="mm-cancel">Cancel</button>
        <button type="button" class="btn btn-primary" id="mm-save">Save Measurement</button>
      `});e.querySelector("#mm-cancel").addEventListener("click",y),e.querySelector("#mm-save").addEventListener("click",()=>{v({date:e.querySelector("#mm-date").value,heartRate:e.querySelector("#mm-hr").value,systolic:e.querySelector("#mm-sys").value,diastolic:e.querySelector("#mm-dia").value,glucose:e.querySelector("#mm-glucose").value,weight:e.querySelector("#mm-weight").value,steps:e.querySelector("#mm-steps").value,notes:e.querySelector("#mm-notes").value.trim()})&&y()})}),document.getElementById("tracker-range-tabs").querySelectorAll(".tab-btn").forEach(t=>{t.addEventListener("click",()=>{document.querySelectorAll("#tracker-range-tabs .tab-btn").forEach(e=>e.classList.remove("active")),t.classList.add("active"),u=t.getAttribute("data-range"),b()})}),p()}
