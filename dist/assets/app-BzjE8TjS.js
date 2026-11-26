(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function i(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(a){if(a.ep)return;a.ep=!0;const o=i(a);fetch(a.href,o)}})();const n={USERS:"hc_users",SESSION:"hc_session",REMEMBER_EMAIL:"hc_remember_email",DOCTORS:"hc_doctors",APPOINTMENTS:"hc_appointments",RECORDS:"hc_records",PRESCRIPTIONS:"hc_prescriptions",VITALS:"hc_vitals",NOTIFICATIONS:"hc_notifications",CONSULT_CHAT:"hc_consult_chat",PREFS:"hc_prefs",SIDEBAR_COLLAPSED:"hc_sidebar_collapsed"};function d(t){const e=new Date;return e.setDate(e.getDate()+t),e.toISOString().split("T")[0]}const k=[{id:"doc-1",name:"Dr. Sarah Jenkins",specialization:"Cardiologist",experience:14,hospital:"Apollo Heart Institute",rating:4.9,reviews:284,fee:650,availability:"Available Today",nextSlot:"Today, 03:30 PM",image:"/images/doctor-4.jpg",education:"MD, DM (Cardiology) - AIIMS",languages:["English","Hindi"],about:"Senior interventional and preventive cardiologist specializing in hypertension, lipid management, and telemedicine cardiac follow-ups."},{id:"doc-2",name:"Dr. Rajesh Verma",specialization:"General Physician",experience:12,hospital:"CityCare Medical Center",rating:4.8,reviews:412,fee:400,availability:"Available Today",nextSlot:"Today, 04:15 PM",image:"/images/doctor-2.jpg",education:"MBBS, MD (Internal Medicine)",languages:["English","Hindi","Kannada"],about:"Primary care physician focused on acute fever, viral infections, preventive health checkups, and chronic lifestyle conditions."},{id:"doc-3",name:"Dr. Elena Vance",specialization:"Dermatologist",experience:10,hospital:"Skin & Aesthetics Clinic",rating:4.9,reviews:196,fee:550,availability:"Available Today",nextSlot:"Today, 05:00 PM",image:"/images/doctor-3.jpg",education:"MD (Dermatology, Venereology)",languages:["English"],about:"Board-certified dermatologist treating acne, eczema, allergies, hair loss, and offering high-resolution video skin assessments."},{id:"doc-4",name:"Dr. Aris Thorne",specialization:"Neurologist",experience:16,hospital:"Medanta Neuro Sciences",rating:4.9,reviews:175,fee:850,availability:"Tomorrow",nextSlot:"Tomorrow, 10:30 AM",image:"/images/doctor-1.jpg",education:"MD, DM (Neurology)",languages:["English","Hindi"],about:"Specialist in migraine, sleep disorders, neuropathy, and headache management with structured long-term care plans."},{id:"doc-5",name:"Dr. Robert Chen",specialization:"Pediatrician",experience:11,hospital:"Rainbow Children’s Hospital",rating:4.7,reviews:329,fee:450,availability:"Available Today",nextSlot:"Today, 06:00 PM",image:"/images/doctor-5.jpg",education:"MBBS, MD (Pediatrics)",languages:["English","Mandarin"],about:"Dedicated pediatrician providing child growth monitoring, immunization guidance, and gentle virtual consultations for parents."},{id:"doc-6",name:"Dr. Priya Nair",specialization:"Gynecologist",experience:13,hospital:"Cloudnine Wellness Hospital",rating:4.8,reviews:248,fee:600,availability:"Tomorrow",nextSlot:"Tomorrow, 11:15 AM",image:"/images/doctor-6.jpg",education:"MBBS, MS (OBG)",languages:["English","Malayalam","Hindi"],about:"Experienced obstetrician and gynecologist specializing in PCOS care, prenatal guidance, and women’s preventive wellness."},{id:"doc-7",name:"Dr. Vikram Mehta",specialization:"Orthopedic",experience:15,hospital:"Fortis Bone & Joint Center",rating:4.6,reviews:154,fee:700,availability:"This Week",nextSlot:"In 2 days, 02:00 PM",image:"/images/doctor-7.jpg",education:"MS (Orthopedics), Fellowship in Sports Med",languages:["English","Hindi","Gujarati"],about:"Sports injury and joint specialist helping patients with back pain, posture ergonomics, and post-injury physiotherapy."},{id:"doc-8",name:"Dr. Ananya Rao",specialization:"Psychiatrist",experience:9,hospital:"MindBridge Wellness Clinic",rating:4.9,reviews:210,fee:750,availability:"Available Today",nextSlot:"Today, 07:30 PM",image:"/images/doctor-8.jpg",education:"MBBS, MD (Psychiatry)",languages:["English","Hindi","Telugu"],about:"Compassionate mental health specialist offering confidential video sessions for stress, anxiety, burnout, and sleep hygiene."}],N=[{id:"usr-demo-1",fullName:"Aarav Sharma",email:"patient@healthconnect.com",password:"patient123",phone:"+91 98765 43210",dob:"1999-05-14",gender:"Male",bloodGroup:"O+",address:"42 Green Park Avenue, Indiranagar, Bengaluru 560038",emergencyContact:"Priya Sharma (+91 98765 01234)",allergies:"Penicillin, Dust Mites",conditions:"Mild Seasonal Asthma",avatar:"/images/patient-avatar.jpg",patientCode:"#HC-88219",heightCm:175}];function P(){return[{id:"APT-9042",userId:"usr-demo-1",doctorId:"doc-1",doctorName:"Dr. Sarah Jenkins",specialization:"Cardiologist",hospital:"Apollo Heart Institute",doctorImage:"/images/doctor-4.jpg",date:d(0),time:"02:30 PM",type:"Video Consultation",status:"Upcoming",symptoms:"Occasional mild fatigue and routine blood pressure review",notes:"Vitals synced prior to consultation."},{id:"APT-9048",userId:"usr-demo-1",doctorId:"doc-3",doctorName:"Dr. Elena Vance",specialization:"Dermatologist",hospital:"Skin & Aesthetics Clinic",doctorImage:"/images/doctor-3.jpg",date:d(3),time:"11:00 AM",type:"In-Person Visit",status:"Upcoming",symptoms:"Seasonal skin dryness and mild rash on forearm",notes:"Bring previous topical cream prescription."},{id:"APT-8910",userId:"usr-demo-1",doctorId:"doc-2",doctorName:"Dr. Rajesh Verma",specialization:"General Physician",hospital:"CityCare Medical Center",doctorImage:"/images/doctor-2.jpg",date:d(-8),time:"10:15 AM",type:"Video Consultation",status:"Completed",symptoms:"Mild sore throat and low-grade fever",notes:"Prescribed symptomatic relief and 3-day hydration plan."},{id:"APT-8854",userId:"usr-demo-1",doctorId:"doc-5",doctorName:"Dr. Robert Chen",specialization:"Pediatrician",hospital:"Rainbow Children’s Hospital",doctorImage:"/images/doctor-5.jpg",date:d(-18),time:"04:00 PM",type:"Video Consultation",status:"Cancelled",symptoms:"General wellness consultation",notes:"Rescheduled by patient."}]}function x(){return[{id:"REC-401",userId:"usr-demo-1",title:"Complete Blood Count (CBC)",category:"Lab Report",doctorOrLab:"Apollo Diagnostics Lab",date:d(-2),status:"Normal",summary:"Hemoglobin 14.6 g/dL, WBC 6,400 /uL, Platelets 245,000 /uL. All values within normal clinical reference ranges.",fileName:"CBC_Report_Aarav.pdf",fileSize:"1.2 MB"},{id:"REC-398",userId:"usr-demo-1",title:"12-Lead Resting ECG",category:"Diagnostic Report",doctorOrLab:"Apollo Heart Institute",date:d(-9),status:"Optimal",summary:"Normal sinus rhythm at 72 bpm. No ST-T abnormalities or conduction delays noted.",fileName:"ECG_12Lead_Summary.pdf",fileSize:"840 KB"},{id:"REC-392",userId:"usr-demo-1",title:"Fasting Lipid & Glucose Panel",category:"Lab Report",doctorOrLab:"CityCare Diagnostics",date:d(-25),status:"Normal",summary:"Fasting Glucose 94 mg/dL, Total Cholesterol 172 mg/dL, LDL 96 mg/dL, HDL 52 mg/dL.",fileName:"Lipid_Glucose_Panel.pdf",fileSize:"960 KB"},{id:"REC-380",userId:"usr-demo-1",title:"Annual Chest X-Ray PA View",category:"Uploaded Document",doctorOrLab:"MedScan Imaging Center",date:d(-60),status:"Reviewed",summary:"Clear lung fields, normal cardiothoracic ratio, no acute pulmonary pathology.",fileName:"Chest_XRay_Report.pdf",fileSize:"2.1 MB"}]}function O(){return[{id:"RX-7021",userId:"usr-demo-1",doctorName:"Dr. Sarah Jenkins",specialization:"Cardiologist",medicine:"Atorvastatin 10mg",dosage:"10 mg (1 Tablet)",frequency:"Once daily at bedtime",duration:"30 Days",instructions:"Take after dinner with water. Avoid grapefruit juice.",date:d(-5),status:"Active"},{id:"RX-7014",userId:"usr-demo-1",doctorName:"Dr. Rajesh Verma",specialization:"General Physician",medicine:"Vitamin D3 60,000 IU",dosage:"1 Softgel Capsule",frequency:"Once weekly (Sunday morning)",duration:"8 Weeks",instructions:"Take immediately after a healthy breakfast for optimal absorption.",date:d(-8),status:"Active"},{id:"RX-6990",userId:"usr-demo-1",doctorName:"Dr. Rajesh Verma",specialization:"General Physician",medicine:"Paracetamol 650mg",dosage:"650 mg (1 Tablet)",frequency:"SOS (Every 6–8 hrs if fever > 100°F)",duration:"5 Days",instructions:"Do not exceed 3 tablets in 24 hours. Take after meals.",date:d(-8),status:"Previous"},{id:"RX-6942",userId:"usr-demo-1",doctorName:"Dr. Elena Vance",specialization:"Dermatologist",medicine:"Cetaphil Moisturizing Lotion + Hydrocortisone 1%",dosage:"Topical thin layer",frequency:"Twice daily (Morning & Night)",duration:"14 Days",instructions:"Apply gentle cleanser before moisturizer; use hydrocortisone only on affected patch.",date:d(-32),status:"Previous"}]}function B(){return[{id:"VIT-1",date:d(-24),heartRate:76,systolic:122,diastolic:80,glucose:98,weight:69.5,steps:6400,notes:"Morning baseline"},{id:"VIT-2",date:d(-18),heartRate:74,systolic:120,diastolic:78,glucose:96,weight:69.2,steps:7200,notes:"Evening walk"},{id:"VIT-3",date:d(-12),heartRate:73,systolic:119,diastolic:78,glucose:95,weight:69,steps:8100,notes:"Fasting reading"},{id:"VIT-4",date:d(-6),heartRate:71,systolic:118,diastolic:76,glucose:93,weight:68.8,steps:7850,notes:"Post-yoga"},{id:"VIT-5",date:d(-4),heartRate:74,systolic:120,diastolic:77,glucose:96,weight:68.7,steps:8600,notes:"Morning check"},{id:"VIT-6",date:d(-2),heartRate:70,systolic:117,diastolic:75,glucose:92,weight:68.6,steps:9100,notes:"Resting average"},{id:"VIT-7",date:d(0),heartRate:72,systolic:118,diastolic:76,glucose:94,weight:68.5,steps:8420,notes:"Synced today 8:00 AM"}]}function $(){return[{id:"N-1",title:"Upcoming Video Consultation",message:"Dr. Sarah Jenkins is scheduled today at 02:30 PM.",time:"15 mins ago",unread:!0,link:"/pages/consultation.html"},{id:"N-2",title:"Lab Report Ready",message:"Your Complete Blood Count (CBC) report is ready to view.",time:"2 hours ago",unread:!0,link:"/pages/medical-records.html"},{id:"N-3",title:"Prescription Reminder",message:"Remember your daily Atorvastatin 10mg after dinner.",time:"Yesterday",unread:!1,link:"/pages/prescriptions.html"}]}function H(){return[{id:"MSG-1",sender:"doctor",author:"Dr. Sarah Jenkins",text:"Hello! I have reviewed your latest CBC and 12-Lead ECG reports. How are you feeling today?",time:"02:28 PM"},{id:"MSG-2",sender:"patient",author:"You",text:"Good afternoon Dr. Jenkins. My resting heart rate has been steady around 72 bpm, just wanted to review my blood pressure trend.",time:"02:29 PM"},{id:"MSG-3",sender:"doctor",author:"Dr. Sarah Jenkins",text:"Your blood pressure of 118/76 mmHg is right in the optimal range. Let us go over your weekly tracker together.",time:"02:30 PM"}]}function m(t,e=null){try{const i=localStorage.getItem(t);return i?JSON.parse(i):e}catch{return e}}function g(t,e){localStorage.setItem(t,JSON.stringify(e))}function J(t="ID"){return`${t}-${Math.floor(1e3+Math.random()*9e3)}`}function w(){m(n.USERS)||g(n.USERS,N),m(n.DOCTORS)||g(n.DOCTORS,k),m(n.APPOINTMENTS)||g(n.APPOINTMENTS,P()),m(n.RECORDS)||g(n.RECORDS,x()),m(n.PRESCRIPTIONS)||g(n.PRESCRIPTIONS,O()),m(n.VITALS)||g(n.VITALS,B()),m(n.NOTIFICATIONS)||g(n.NOTIFICATIONS,$()),m(n.CONSULT_CHAT)||g(n.CONSULT_CHAT,H()),m(n.PREFS)||g(n.PREFS,{emailReminders:!0,smsAlerts:!0,labReportAlerts:!0,healthTips:!1})}function T(){return m(n.SESSION,null)}function M(){w();const t=T();return t&&m(n.USERS,[]).find(s=>s.id===t.userId||s.email===t.email)||null}function W(t){const e=m(n.USERS,[]),i=T();if(!i)return null;const s=e.findIndex(a=>a.id===i.userId||a.email===i.email);return s===-1?null:(e[s]={...e[s],...t},g(n.USERS,e),g(n.SESSION,{...i,fullName:e[s].fullName,email:e[s].email}),e[s])}function p(t){if(!t)return"";if(/^(https?:|data:|blob:)/.test(t))return t;const e=t.replace(/^\/+/,"");return`${window.location.pathname.includes("/pages/")?"..":"."}/${e}`}function Y(t){if(!t)return"N/A";const e=new Date(`${t}T00:00:00`);return Number.isNaN(e.getTime())?t:e.toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})}w();function c(t){return String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function C(){window.lucide&&typeof window.lucide.createIcons=="function"&&window.lucide.createIcons()}function z(t,e="success"){let i=document.getElementById("hc-toast-container");i||(i=document.createElement("div"),i.id="hc-toast-container",i.className="toast-container",document.body.appendChild(i));const s={success:"check-circle-2",error:"alert-circle",warning:"alert-triangle",info:"info"},a={success:"#10B981",error:"#EF4444",warning:"#F59E0B",info:"#2563EB"},o=document.createElement("div");o.className=`toast toast-${e}`,o.innerHTML=`
    <span style="color: ${a[e]||a.info}; display:flex; margin-top:2px;">
      <i data-lucide="${s[e]||"info"}" style="width:18px;height:18px;"></i>
    </span>
    <div style="flex:1; font-size:0.88rem; color:#1E293B; font-weight:500;">
      ${c(t)}
    </div>
    <button type="button" aria-label="Close notification" style="background:none;border:none;color:#94A3B8;cursor:pointer;padding:0;display:flex;">
      <i data-lucide="x" style="width:16px;height:16px;"></i>
    </button>
  `,o.querySelector("button").addEventListener("click",()=>o.remove()),i.appendChild(o),C(),setTimeout(()=>{o.isConnected&&o.remove()},4e3)}function _(){let t=document.getElementById("hc-modal-backdrop");return t||(t=document.createElement("div"),t.id="hc-modal-backdrop",t.className="modal-backdrop",t.innerHTML=`
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="hc-modal-title">
        <div class="modal-header">
          <h3 class="modal-title" id="hc-modal-title"></h3>
          <button type="button" class="btn btn-ghost btn-icon" id="hc-modal-close" aria-label="Close modal">
            <i data-lucide="x"></i>
          </button>
        </div>
        <div class="modal-body" id="hc-modal-body"></div>
        <div class="modal-footer" id="hc-modal-footer"></div>
      </div>
    `,document.body.appendChild(t),t.addEventListener("click",e=>{e.target===t&&E()}),t.querySelector("#hc-modal-close").addEventListener("click",E)),t}function j({title:t,contentHtml:e,footerHtml:i="",size:s="md"}){const a=_(),o=a.querySelector(".modal-dialog");o.className=`modal-dialog ${s==="lg"?"modal-lg":""}`,a.querySelector("#hc-modal-title").textContent=t,a.querySelector("#hc-modal-body").innerHTML=e;const r=a.querySelector("#hc-modal-footer");return i?(r.style.display="flex",r.innerHTML=i):(r.style.display="none",r.innerHTML=""),a.classList.add("open"),C(),a}function E(){const t=document.getElementById("hc-modal-backdrop");t&&t.classList.remove("open")}function V({title:t="Confirm Action",message:e,confirmText:i="Confirm",cancelText:s="Cancel",danger:a=!1,onConfirm:o}){const r=j({title:t,contentHtml:`<p style="color: var(--text-secondary); line-height: 1.6;">${c(e)}</p>`,footerHtml:`
      <button type="button" class="btn btn-outline" id="hc-confirm-cancel">${c(s)}</button>
      <button type="button" class="btn ${a?"btn-danger":"btn-primary"}" id="hc-confirm-ok">${c(i)}</button>
    `});r.querySelector("#hc-confirm-cancel").addEventListener("click",E),r.querySelector("#hc-confirm-ok").addEventListener("click",()=>{E(),typeof o=="function"&&o()})}function U(){w();const t=T(),e=M();return!t||!e?(window.location.href=p("/login.html"),null):e}function F(){V({title:"Log Out of HealthConnect",message:"Are you sure you want to end your current session? Your demo medical data remains saved in this browser.",confirmText:"Yes, Logout",danger:!0,onConfirm:()=>{localStorage.removeItem(n.SESSION),window.location.href=p("/login.html")}})}const q=[{key:"dashboard",label:"Dashboard",icon:"layout-dashboard",href:"/pages/dashboard.html"},{key:"doctors",label:"Find Doctors",icon:"stethoscope",href:"/pages/doctors.html"},{key:"appointments",label:"Appointments",icon:"calendar-check",href:"/pages/appointments.html"},{key:"consultation",label:"Online Consultation",icon:"video",href:"/pages/consultation.html"},{key:"records",label:"Medical Records",icon:"folder-heart",href:"/pages/medical-records.html"},{key:"prescriptions",label:"Prescriptions",icon:"pill",href:"/pages/prescriptions.html"},{key:"health-tracker",label:"Health Tracker",icon:"activity",href:"/pages/health-tracker.html"},{key:"profile",label:"My Profile",icon:"user-circle",href:"/pages/profile.html"}];function X(t){var S,L,D;const e=U();if(!e)return null;const i=document.getElementById("portal-layout"),s=document.getElementById("portal-sidebar"),a=document.getElementById("portal-topbar"),o=document.getElementById("sidebar-backdrop");if(!i||!s||!a)return e;m(n.SIDEBAR_COLLAPSED,!1)&&window.innerWidth>900&&i.classList.add("sidebar-collapsed"),s.innerHTML=`
    <div class="sidebar-header">
      <a href="${p("/index.html")}" class="brand-logo" title="HealthConnect Home">
        <img src="${p("/images/logo.svg")}" alt="HealthConnect Logo" />
        <div class="brand-logo-text">
          <span class="brand-logo-name">Health<span>Connect</span></span>
          <span class="brand-logo-tag">Patient Portal</span>
        </div>
      </a>
      <button type="button" class="sidebar-collapse-btn" id="sidebar-collapse-btn" title="Collapse sidebar" aria-label="Collapse sidebar">
        <i data-lucide="panel-left-close" style="width:17px;height:17px;"></i>
      </button>
    </div>

    <nav class="sidebar-nav" aria-label="Patient portal navigation">
      ${q.map(u=>`
        <a href="${p(u.href)}" class="sidebar-link ${u.key===t?"active":""}" title="${u.label}">
          <i data-lucide="${u.icon}"></i>
          <span class="nav-label">${u.label}</span>
        </a>
      `).join("")}
    </nav>

    <div class="sidebar-footer">
      <button type="button" class="sidebar-link danger-link" id="sidebar-logout-btn" title="Logout">
        <i data-lucide="log-out"></i>
        <span class="nav-label">Logout</span>
      </button>
    </div>
  `;const l=m(n.NOTIFICATIONS,[]),v=l.filter(u=>u.unread).length;a.innerHTML=`
    <div class="topbar-left">
      <button type="button" class="topbar-menu-btn" id="topbar-menu-btn" aria-label="Toggle menu">
        <i data-lucide="menu" style="width:19px;height:19px;"></i>
      </button>
      <form class="topbar-search" id="topbar-search-form">
        <i data-lucide="search"></i>
        <input type="search" id="topbar-search-input" placeholder="Search doctors, specializations, hospitals..." aria-label="Search doctors" />
      </form>
    </div>

    <div class="topbar-right">
      <a href="${p("/pages/appointments.html?book=1")}" class="btn btn-primary btn-sm">
        <i data-lucide="plus"></i>
        <span>Book Appointment</span>
      </a>

      <div class="notif-wrapper">
        <button type="button" class="notif-btn" id="notif-toggle-btn" aria-label="Notifications">
          <i data-lucide="bell" style="width:19px;height:19px;"></i>
          ${v>0?`<span class="notif-badge" id="notif-count-badge">${v}</span>`:""}
        </button>
        <div class="notif-dropdown" id="notif-dropdown">
          <div class="notif-dropdown-header">
            <strong style="font-size:0.9rem;">Notifications</strong>
            <button type="button" class="btn btn-ghost btn-sm" id="mark-all-read-btn" style="padding:0.2rem 0.5rem; font-size:0.78rem;">Mark all read</button>
          </div>
          <div class="notif-list" id="notif-list-items">
            ${A(l)}
          </div>
        </div>
      </div>

      <a href="${p("/pages/profile.html")}" class="profile-chip" title="My Profile">
        <img src="${c(p(e.avatar||"/images/patient-avatar.jpg"))}" alt="${c(e.fullName)}" id="topbar-avatar-img" />
        <div class="profile-chip-meta">
          <span class="profile-chip-name" id="topbar-user-name">${c(e.fullName)}</span>
          <span class="profile-chip-id">${c(e.patientCode||"#HC-88219")}</span>
        </div>
      </a>
    </div>
  `;const b=document.getElementById("sidebar-collapse-btn"),f=document.getElementById("topbar-menu-btn");b==null||b.addEventListener("click",()=>{i.classList.toggle("sidebar-collapsed"),g(n.SIDEBAR_COLLAPSED,i.classList.contains("sidebar-collapsed"))}),f==null||f.addEventListener("click",()=>{window.innerWidth<=900?i.classList.toggle("mobile-sidebar-open"):(i.classList.toggle("sidebar-collapsed"),g(n.SIDEBAR_COLLAPSED,i.classList.contains("sidebar-collapsed")))}),o==null||o.addEventListener("click",()=>{i.classList.remove("mobile-sidebar-open")}),(S=document.getElementById("sidebar-logout-btn"))==null||S.addEventListener("click",F),(L=document.getElementById("topbar-search-form"))==null||L.addEventListener("submit",u=>{u.preventDefault();const I=document.getElementById("topbar-search-input").value.trim();I?window.location.href=`${p("/pages/doctors.html")}?q=${encodeURIComponent(I)}`:window.location.href=p("/pages/doctors.html")});const y=document.getElementById("notif-toggle-btn"),h=document.getElementById("notif-dropdown");return y==null||y.addEventListener("click",u=>{u.stopPropagation(),h==null||h.classList.toggle("open")}),document.addEventListener("click",u=>{h&&!h.contains(u.target)&&u.target!==y&&h.classList.remove("open")}),(D=document.getElementById("mark-all-read-btn"))==null||D.addEventListener("click",()=>{const u=m(n.NOTIFICATIONS,[]).map(R=>({...R,unread:!1}));g(n.NOTIFICATIONS,u),document.getElementById("notif-list-items").innerHTML=A(u);const I=document.getElementById("notif-count-badge");I&&I.remove(),C(),z("All notifications marked as read.","info")}),C(),e}function A(t){return t.length?t.map(e=>`
      <a href="${c(e.link?p(e.link):"#")}" class="notif-item ${e.unread?"unread":""}">
        <span style="width:8px;height:8px;border-radius:50%;margin-top:6px;flex-shrink:0;background:${e.unread?"var(--primary)":"var(--border-strong)"};"></span>
        <div style="min-width:0;">
          <div style="font-size:0.84rem; font-weight:600; color:var(--text);">${c(e.title)}</div>
          <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">${c(e.message)}</div>
          <div style="font-size:0.72rem; color:var(--text-light); margin-top:4px;">${c(e.time)}</div>
        </div>
      </a>
    `).join(""):'<div style="padding:1.5rem; text-align:center; color:var(--text-muted); font-size:0.85rem;">No notifications yet.</div>'}function G(){w();const t=document.getElementById("site-header"),e=document.getElementById("mobile-nav-toggle"),i=document.getElementById("landing-nav-actions");e==null||e.addEventListener("click",()=>{t==null||t.classList.toggle("mobile-open")}),M()&&i&&(i.innerHTML=`
      <a href="${p("/pages/dashboard.html")}" class="btn btn-primary btn-sm">
        <i data-lucide="layout-dashboard"></i>
        <span>Open Dashboard</span>
      </a>
    `);const a=document.getElementById("featured-doctors-grid");if(a){const r=m(n.DOCTORS,[]).slice(0,4);a.innerHTML=r.map(l=>`
        <article class="card card-hover doctor-card-public">
          <div class="doctor-card-top">
            <img src="${c(p(l.image))}" alt="${c(l.name)}" class="doctor-avatar" />
            <div style="min-width:0;">
              <h3 style="font-size:1.02rem; font-weight:700; color:#0F172A;">${c(l.name)}</h3>
              <p class="text-sm text-primary fw-600">${c(l.specialization)}</p>
              <p class="text-xs text-muted">${c(l.experience)} yrs exp • ${c(l.hospital)}</p>
            </div>
          </div>
          <div class="flex items-center justify-between text-sm">
            <span class="badge badge-teal"><span class="badge-dot"></span>${c(l.availability)}</span>
            <span class="fw-600" style="color:#0F172A;">★ ${l.rating} <span class="text-muted text-xs">(${l.reviews})</span></span>
          </div>
          <div class="doctor-meta-row">
            <span>Consultation Fee: <strong>₹${l.fee}</strong></span>
            <a href="${p("/pages/doctors.html")}?book=${encodeURIComponent(l.id)}" class="btn btn-soft btn-sm">Book Now</a>
          </div>
        </article>
      `).join("")}const o=document.getElementById("landing-search-form");o==null||o.addEventListener("submit",r=>{var y,h,S;r.preventDefault();const l=((y=document.getElementById("landing-search-query"))==null?void 0:y.value.trim())||"",v=((h=document.getElementById("landing-search-spec"))==null?void 0:h.value)||"",b=((S=document.getElementById("landing-search-avail"))==null?void 0:S.value)||"",f=new URLSearchParams;l&&f.set("q",l),v&&f.set("spec",v),b&&f.set("avail",b),window.location.href=`${p("/pages/doctors.html")}?${f.toString()}`}),document.querySelectorAll(".spec-pill[data-spec]").forEach(r=>{r.addEventListener("click",()=>{const l=r.getAttribute("data-spec");window.location.href=`${p("/pages/doctors.html")}?spec=${encodeURIComponent(l)}`})}),C()}document.getElementById("landing-page-root")&&G();export{n as S,p as a,V as b,E as c,z as d,c as e,Y as f,m as g,g as h,X as i,J as j,M as k,w as l,C as r,j as s,W as u};
