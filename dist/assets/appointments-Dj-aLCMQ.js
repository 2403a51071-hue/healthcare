import{i as P,g as r,S as l,r as k,e as o,a as b,f,s as S,c as g,b as q,d as y,h as x,j as T}from"./app-BzjE8TjS.js";/* empty css                  */const C=P("appointments");if(C){let u=function(){var c;const i=r(l.APPOINTMENTS,[]),e=m==="All"?i:i.filter(t=>t.status===m),n=document.getElementById("apt-summary-text"),s=i.filter(t=>t.status==="Upcoming").length;n.textContent=`Showing ${e.length} of ${i.length} appointments (${s} upcoming)`;const a=document.getElementById("appointments-grid");if(!e.length){a.innerHTML=`
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon"><i data-lucide="calendar-x"></i></div>
          <h3 style="font-size:1.08rem;font-weight:700;color:var(--text);">No ${m==="All"?"":m.toLowerCase()} appointments</h3>
          <p class="text-sm text-muted mt-2 mb-4">Book a consultation with any specialist whenever you need care.</p>
          <button type="button" class="btn btn-primary" id="empty-book-btn">Book Appointment</button>
        </div>
      `,(c=document.getElementById("empty-book-btn"))==null||c.addEventListener("click",()=>v()),k();return}const p={Upcoming:"badge-primary",Completed:"badge-success",Cancelled:"badge-danger"};a.innerHTML=e.map(t=>`
        <article class="card card-hover appointment-card">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <img src="${o(b(t.doctorImage||"/images/doctor-1.jpg"))}" alt="${o(t.doctorName)}" style="width:56px;height:56px;border-radius:12px;object-fit:cover;border:2px solid var(--primary-light);" />
              <div>
                <h3 style="font-size:1.05rem;font-weight:700;color:#0F172A;">${o(t.doctorName)}</h3>
                <p class="text-sm text-primary fw-600">${o(t.specialization)}</p>
                <p class="text-xs text-muted">${o(t.hospital||"HealthConnect Partner Clinic")}</p>
              </div>
            </div>
            <span class="badge ${p[t.status]||"badge-neutral"}">
              <span class="badge-dot"></span>${o(t.status)}
            </span>
          </div>

          <div class="doctor-info-grid">
            <div>
              <div class="text-xs text-muted">Date</div>
              <div class="fw-600">${f(t.date)}</div>
            </div>
            <div>
              <div class="text-xs text-muted">Time</div>
              <div class="fw-600">${o(t.time)}</div>
            </div>
            <div>
              <div class="text-xs text-muted">Consultation Type</div>
              <div class="fw-600">${o(t.type)}</div>
            </div>
            <div>
              <div class="text-xs text-muted">Booking ID</div>
              <div class="fw-600">${o(t.id)}</div>
            </div>
          </div>

          <div class="flex items-center flex-wrap gap-2">
            <button type="button" class="btn btn-outline btn-sm" data-view-apt="${o(t.id)}">
              <i data-lucide="eye"></i>
              <span>View Details</span>
            </button>

            ${t.status==="Upcoming"?`
                  <a href="${b("/pages/consultation.html")}?apt=${encodeURIComponent(t.id)}" class="btn btn-primary btn-sm">
                    <i data-lucide="video"></i>
                    <span>Join Consultation</span>
                  </a>
                  <button type="button" class="btn btn-danger-soft btn-sm" data-cancel-apt="${o(t.id)}">
                    <i data-lucide="x-circle"></i>
                    <span>Cancel Appointment</span>
                  </button>
                `:""}
          </div>
        </article>
      `).join(""),a.querySelectorAll("[data-view-apt]").forEach(t=>{t.addEventListener("click",()=>I(t.getAttribute("data-view-apt")))}),a.querySelectorAll("[data-cancel-apt]").forEach(t=>{t.addEventListener("click",()=>M(t.getAttribute("data-cancel-apt")))}),k()},I=function(i){const e=r(l.APPOINTMENTS,[]).find(s=>s.id===i);if(!e)return;S({title:`Appointment ${e.id}`,contentHtml:`
        <div class="flex items-center gap-3 mb-4">
          <img src="${o(b(e.doctorImage||"/images/doctor-1.jpg"))}" alt="${o(e.doctorName)}" style="width:60px;height:60px;border-radius:12px;object-fit:cover;" />
          <div>
            <h4 style="font-size:1.1rem;font-weight:700;">${o(e.doctorName)}</h4>
            <p class="text-sm text-primary fw-600">${o(e.specialization)} • ${o(e.hospital||"")}</p>
          </div>
        </div>
        <div class="doctor-info-grid mb-4">
          <div><div class="text-xs text-muted">Date</div><div class="fw-600">${f(e.date)}</div></div>
          <div><div class="text-xs text-muted">Time</div><div class="fw-600">${o(e.time)}</div></div>
          <div><div class="text-xs text-muted">Type</div><div class="fw-600">${o(e.type)}</div></div>
          <div><div class="text-xs text-muted">Status</div><div class="fw-600">${o(e.status)}</div></div>
        </div>
        <div class="mb-3">
          <div class="text-xs fw-700 text-muted mb-2">REPORTED SYMPTOMS</div>
          <p class="text-sm" style="background:var(--bg);padding:0.85rem;border-radius:8px;border:1px solid var(--border);">${o(e.symptoms||"No symptoms noted.")}</p>
        </div>
        <div>
          <div class="text-xs fw-700 text-muted mb-2">CLINICAL NOTES</div>
          <p class="text-sm text-muted">${o(e.notes||"None")}</p>
        </div>
      `,footerHtml:'<button type="button" class="btn btn-primary" id="apt-det-close">Done</button>'}).querySelector("#apt-det-close").addEventListener("click",g)},M=function(i){q({title:"Cancel Appointment",message:`Are you sure you want to cancel appointment ${i}? This action updates the status to Cancelled.`,confirmText:"Yes, Cancel Appointment",danger:!0,onConfirm:()=>{const e=r(l.APPOINTMENTS,[]),n=e.findIndex(s=>s.id===i);n!==-1&&(e[n].status="Cancelled",e[n].notes="Cancelled by patient.",x(l.APPOINTMENTS,e),u(),y(`Appointment ${i} has been cancelled.`,"warning"))}})},v=function(i=""){const e=r(l.DOCTORS,[]),n=new Date().toISOString().split("T")[0],s=S({title:"Book New Appointment",contentHtml:`
        <form id="book-apt-form" class="flex" style="flex-direction:column;gap:0.95rem;">
          <div class="form-group">
            <label class="form-label" for="book-doctor">Select Doctor</label>
            <select id="book-doctor" class="form-select" required>
              ${e.map(a=>`<option value="${o(a.id)}" ${a.id===i?"selected":""}>${o(a.name)} — ${o(a.specialization)} (₹${a.fee})</option>`).join("")}
            </select>
          </div>

          <div class="grid-2" style="gap:0.85rem;">
            <div class="form-group">
              <label class="form-label" for="book-date">Select Date</label>
              <input type="date" id="book-date" class="form-control" min="${n}" value="${n}" required />
            </div>

            <div class="form-group">
              <label class="form-label" for="book-time">Select Time</label>
              <select id="book-time" class="form-select" required>
                <option value="09:30 AM">09:30 AM</option>
                <option value="10:30 AM">10:30 AM</option>
                <option value="11:30 AM">11:30 AM</option>
                <option value="02:30 PM">02:30 PM</option>
                <option value="04:00 PM">04:00 PM</option>
                <option value="05:30 PM">05:30 PM</option>
                <option value="07:00 PM">07:00 PM</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="book-type">Consultation Type</label>
            <select id="book-type" class="form-select" required>
              <option value="Video Consultation">Video Consultation (Online)</option>
              <option value="In-Person Visit">In-Person Visit (Hospital/Clinic)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="book-symptoms">Symptoms / Health Concern</label>
            <textarea id="book-symptoms" class="form-textarea" placeholder="Briefly describe your symptoms, duration, or questions for the doctor..." required></textarea>
          </div>
        </form>
      `,footerHtml:`
        <button type="button" class="btn btn-outline" id="book-cancel-btn">Cancel</button>
        <button type="button" class="btn btn-primary" id="book-confirm-btn">Confirm Appointment</button>
      `});s.querySelector("#book-cancel-btn").addEventListener("click",g),s.querySelector("#book-confirm-btn").addEventListener("click",()=>{const a=s.querySelector("#book-doctor").value,p=s.querySelector("#book-date").value,c=s.querySelector("#book-time").value,t=s.querySelector("#book-type").value,$=s.querySelector("#book-symptoms").value.trim();if(!a||!p||!c||!$){y("Please fill in all appointment details including symptoms.","error");return}const d=e.find(N=>N.id===a),A=r(l.APPOINTMENTS,[]),E={id:T("APT"),userId:C.id,doctorId:d.id,doctorName:d.name,specialization:d.specialization,hospital:d.hospital,doctorImage:d.image,date:p,time:c,type:t,status:"Upcoming",symptoms:$,notes:"Confirmed online via HealthConnect Portal."};A.unshift(E),x(l.APPOINTMENTS,A);const w=r(l.NOTIFICATIONS,[]);w.unshift({id:T("N"),title:"New Appointment Booked",message:`${d.name} (${t}) on ${f(p)} at ${c}.`,time:"Just now",unread:!0,link:"/pages/appointments.html"}),x(l.NOTIFICATIONS,w),g(),u(),y(`Appointment confirmed with ${d.name}!`,"success")})},m="All";const h=document.getElementById("apt-tabs");h.querySelectorAll(".tab-btn").forEach(i=>{i.addEventListener("click",()=>{h.querySelectorAll(".tab-btn").forEach(e=>e.classList.remove("active")),i.classList.add("active"),m=i.getAttribute("data-tab"),u()})}),document.getElementById("open-book-modal-btn").addEventListener("click",()=>v()),u(),new URLSearchParams(window.location.search).get("book")==="1"&&v()}
