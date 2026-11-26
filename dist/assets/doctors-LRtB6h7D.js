import{i as N,g as A,S as r,s as S,e as i,a as E,c as x,d as k,h as C,j as P,r as L}from"./app-BzjE8TjS.js";/* empty css                  */const T=N("doctors");if(T){let v=function(){const a=c.value.trim().toLowerCase(),e=m.value,n=p.value,s=parseFloat(h.value||"0"),t=w.value,u=d.filter(o=>{const f=!a||o.name.toLowerCase().includes(a)||o.specialization.toLowerCase().includes(a)||o.hospital.toLowerCase().includes(a),b=!e||o.specialization===e,q=!n||o.availability===n,g=!s||o.rating>=s;let y=!0;return t==="under-500"?y=o.fee<500:t==="500-700"?y=o.fee>=500&&o.fee<=700:t==="above-700"&&(y=o.fee>700),f&&b&&q&&g&&y});M(u)},M=function(a){var s;const e=document.getElementById("doctors-grid"),n=document.getElementById("doctors-count-badge");if(n.textContent=`${a.length} Doctor${a.length===1?"":"s"} Found`,!a.length){e.innerHTML=`
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon"><i data-lucide="search-x"></i></div>
          <h3 style="font-size:1.1rem;font-weight:700;color:var(--text);">No matching doctors found</h3>
          <p class="text-sm text-muted mt-2 mb-4">Try clearing some filters or searching another specialization.</p>
          <button type="button" class="btn btn-soft" id="empty-reset-btn">Clear All Filters</button>
        </div>
      `,(s=document.getElementById("empty-reset-btn"))==null||s.addEventListener("click",I),L();return}e.innerHTML=a.map(t=>`
        <article class="card card-hover doctor-portal-card">
          <div>
            <div class="doctor-card-top mb-3">
              <img src="${i(E(t.image))}" alt="${i(t.name)}" class="doctor-avatar" />
              <div style="min-width:0;flex:1;">
                <div class="flex items-center justify-between gap-2">
                  <h3 style="font-size:1.05rem;font-weight:700;color:#0F172A;">${i(t.name)}</h3>
                  <span class="badge badge-warning" style="padding:0.15rem 0.5rem;">★ ${t.rating}</span>
                </div>
                <p class="text-sm text-primary fw-600">${i(t.specialization)}</p>
                <p class="text-xs text-muted">${i(t.hospital)}</p>
              </div>
            </div>

            <div class="doctor-info-grid">
              <div>
                <div class="text-xs text-muted">Experience</div>
                <div class="fw-600">${t.experience} Years</div>
              </div>
              <div>
                <div class="text-xs text-muted">Consultation Fee</div>
                <div class="fw-700 text-primary">₹${t.fee}</div>
              </div>
              <div>
                <div class="text-xs text-muted">Availability</div>
                <div class="fw-600 text-secondary-teal">${i(t.availability)}</div>
              </div>
              <div>
                <div class="text-xs text-muted">Next Slot</div>
                <div class="fw-600">${i(t.nextSlot)}</div>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <button type="button" class="btn btn-outline w-full" data-view-doc="${i(t.id)}">
              <i data-lucide="user"></i>
              <span>View Profile</span>
            </button>
            <button type="button" class="btn btn-primary w-full" data-book-doc="${i(t.id)}">
              <i data-lucide="calendar-plus"></i>
              <span>Book Appointment</span>
            </button>
          </div>
        </article>
      `).join(""),e.querySelectorAll("[data-view-doc]").forEach(t=>{t.addEventListener("click",()=>B(t.getAttribute("data-view-doc")))}),e.querySelectorAll("[data-book-doc]").forEach(t=>{t.addEventListener("click",()=>$(t.getAttribute("data-book-doc")))}),L()},B=function(a){const e=d.find(s=>s.id===a);if(!e)return;const n=S({title:"Doctor Profile",contentHtml:`
        <div class="flex items-center gap-4 mb-4">
          <img src="${i(E(e.image))}" alt="${i(e.name)}" style="width:80px;height:80px;border-radius:16px;object-fit:cover;border:2px solid var(--primary-light);" />
          <div>
            <h4 style="font-size:1.2rem;font-weight:700;color:#0F172A;">${i(e.name)}</h4>
            <p class="text-sm text-primary fw-600">${i(e.specialization)} • ${e.experience} yrs experience</p>
            <p class="text-xs text-muted mt-2">${i(e.education)}</p>
          </div>
        </div>
        <div class="doctor-info-grid mb-4" style="grid-template-columns:repeat(3,1fr);">
          <div>
            <div class="text-xs text-muted">Hospital</div>
            <div class="fw-600">${i(e.hospital)}</div>
          </div>
          <div>
            <div class="text-xs text-muted">Patient Rating</div>
            <div class="fw-600">★ ${e.rating} (${e.reviews} reviews)</div>
          </div>
          <div>
            <div class="text-xs text-muted">Fee</div>
            <div class="fw-700 text-primary">₹${e.fee}</div>
          </div>
        </div>
        <div class="mb-3">
          <div class="text-xs fw-700 text-muted mb-2">ABOUT CLINICIAN</div>
          <p class="text-sm" style="color:var(--text-secondary);line-height:1.6;">${i(e.about)}</p>
        </div>
        <div>
          <div class="text-xs fw-700 text-muted mb-2">LANGUAGES SPOKEN</div>
          <div class="flex flex-wrap gap-2">
            ${(e.languages||["English"]).map(s=>`<span class="badge badge-neutral">${i(s)}</span>`).join("")}
          </div>
        </div>
      `,footerHtml:`
        <button type="button" class="btn btn-outline" id="doc-prof-close">Close</button>
        <button type="button" class="btn btn-primary" id="doc-prof-book">Book Appointment</button>
      `});n.querySelector("#doc-prof-close").addEventListener("click",x),n.querySelector("#doc-prof-book").addEventListener("click",()=>{x(),$(e.id)})},$=function(a){const e=d.find(t=>t.id===a)||d[0],n=new Date().toISOString().split("T")[0],s=S({title:`Book Appointment with ${e.name}`,contentHtml:`
        <form id="quick-book-form" class="flex" style="flex-direction:column;gap:0.9rem;">
          <div class="list-row" style="background:var(--primary-light);border-color:var(--primary-border);">
            <div class="flex items-center gap-3">
              <img src="${i(E(e.image))}" alt="${i(e.name)}" style="width:46px;height:46px;border-radius:10px;object-fit:cover;" />
              <div>
                <div class="fw-700 text-sm">${i(e.name)}</div>
                <div class="text-xs text-muted">${i(e.specialization)} • Fee ₹${e.fee}</div>
              </div>
            </div>
            <span class="badge badge-teal">${i(e.availability)}</span>
          </div>

          <div class="grid-2" style="gap:0.85rem;">
            <div class="form-group">
              <label class="form-label" for="qb-date">Appointment Date</label>
              <input type="date" id="qb-date" class="form-control" min="${n}" value="${n}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="qb-time">Time Slot</label>
              <select id="qb-time" class="form-select" required>
                <option value="09:30 AM">09:30 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="02:30 PM" selected>02:30 PM</option>
                <option value="04:15 PM">04:15 PM</option>
                <option value="06:00 PM">06:00 PM</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="qb-type">Consultation Type</label>
            <select id="qb-type" class="form-select" required>
              <option value="Video Consultation">Online Video Consultation</option>
              <option value="In-Person Visit">In-Person Clinic Visit</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="qb-symptoms">Symptoms / Reason for Visit</label>
            <textarea id="qb-symptoms" class="form-textarea" placeholder="Describe your symptoms or consultation goal..." required></textarea>
          </div>
        </form>
      `,footerHtml:`
        <button type="button" class="btn btn-outline" id="qb-cancel">Cancel</button>
        <button type="button" class="btn btn-primary" id="qb-confirm">Confirm Appointment</button>
      `});s.querySelector("#qb-cancel").addEventListener("click",x),s.querySelector("#qb-confirm").addEventListener("click",()=>{const t=s.querySelector("#qb-date").value,u=s.querySelector("#qb-time").value,o=s.querySelector("#qb-type").value,f=s.querySelector("#qb-symptoms").value.trim();if(!t||!f){k("Please select a date and enter your symptoms.","error");return}const b=A(r.APPOINTMENTS,[]),q={id:P("APT"),userId:T.id,doctorId:e.id,doctorName:e.name,specialization:e.specialization,hospital:e.hospital,doctorImage:e.image,date:t,time:u,type:o,status:"Upcoming",symptoms:f,notes:"Booked via Find Doctors directory."};b.unshift(q),C(r.APPOINTMENTS,b);const g=A(r.NOTIFICATIONS,[]);g.unshift({id:P("N"),title:"Appointment Confirmed",message:`${e.name} booked for ${t} at ${u}.`,time:"Just now",unread:!0,link:"/pages/appointments.html"}),C(r.NOTIFICATIONS,g),x(),k(`Appointment confirmed with ${e.name}!`,"success")})},I=function(){c.value="",m.value="",p.value="",h.value="",w.value="",v()};const d=A(r.DOCTORS,[]),c=document.getElementById("doc-search-input"),m=document.getElementById("doc-spec-filter"),p=document.getElementById("doc-avail-filter"),h=document.getElementById("doc-rating-filter"),w=document.getElementById("doc-fee-filter"),F=document.getElementById("doc-reset-filters"),l=new URLSearchParams(window.location.search);l.get("q")&&(c.value=l.get("q")),l.get("spec")&&(m.value=l.get("spec")),l.get("avail")&&(p.value=l.get("avail")),[c,m,p,h,w].forEach(a=>{a.addEventListener("input",v),a.addEventListener("change",v)}),F.addEventListener("click",I),v(),l.get("book")&&$(l.get("book"))}
