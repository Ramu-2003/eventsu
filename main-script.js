// ======= SIMULATED DATABASE =======

const eventDatabase = [
{
id:1,
name:"AI Hackathon",
date:"2026-02-20",
venue:"Main Hall",
image:"https://images.unsplash.com/photo-1581092335397-9583eb92d232"
},
{
id:2,
name:"Cultural Fest",
date:"2026-02-25",
venue:"Open Ground",
image:"https://images.unsplash.com/photo-1505373877841-8d25f7d46678"
},
{
id:3,
name:"Web Workshop",
date:"2026-02-18",
venue:"Lab 3",
image:"https://images.unsplash.com/photo-1492724441997-5dc865305da7"
}
];

// Load saved registrations
let registeredEvents = JSON.parse(localStorage.getItem("registered")) || [];

document.addEventListener("DOMContentLoaded",()=>{
loadEvents();
updateDashboard();
updateOverview();
});

// ======= LOAD EVENTS PAGE =======

function loadEvents(){
let container = document.getElementById("eventList");
if(!container) return;

container.innerHTML="";

eventDatabase.forEach(event=>{

let isRegistered = registeredEvents.includes(event.id);

container.innerHTML += `
<div class="card event-card">
<img src="${event.image}">
<h3>${event.name}</h3>
<p>Date: ${event.date}</p>
<p>Venue: ${event.venue}</p>
<button class="register-btn ${isRegistered ? 'registered' : ''}"
onclick="registerEvent(${event.id})">
${isRegistered ? 'Registered' : 'Register'}
</button>
</div>
`;
});
}

// ======= REGISTER FUNCTION =======

function registerEvent(id){
if(!registeredEvents.includes(id)){
registeredEvents.push(id);
localStorage.setItem("registered",JSON.stringify(registeredEvents));
}
loadEvents();
updateDashboard();
updateOverview();
}

// ======= DASHBOARD UPDATE =======

function updateDashboard(){
let total = document.getElementById("registeredCount");
if(total){
total.innerText = registeredEvents.length;
}
}

// ======= OVERVIEW UPDATE =======

function updateOverview1(){
let reg = document.getElementById("overviewRegistered");
let comp = document.getElementById("overviewCompleted");

if(reg) reg.innerText = registeredEvents.length;
if(comp) comp.innerText = Math.floor(registeredEvents.length/2);
}
