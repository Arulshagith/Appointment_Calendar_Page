let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
let editIndex = null;

const modal = document.getElementById("modal");
const list = document.getElementById("appointmentList");
const calendar = document.getElementById("calendar");

function openModal(index = null) {
modal.style.display = "block";
editIndex = index;

if (index !== null) {
const a = appointments[index];
patient.value = a.patient;
doctor.value = a.doctor;
hospital.value = a.hospital;
specialty.value = a.specialty;
date.value = a.date;
time.value = a.time;
reason.value = a.reason;
}
}

function closeModal() {
modal.style.display = "none";
document.querySelectorAll("input, textarea").forEach(i => i.value = "");
}

function saveAppointment() {
if (!patient.value || !doctor.value || !date.value || !time.value) {
alert("Mandatory fields missing");
return;
}

const data = {
patient: patient.value,
doctor: doctor.value,
hospital: hospital.value,
specialty: specialty.value,
date: date.value,
time: time.value,
reason: reason.value
};

if (editIndex !== null) {
appointments[editIndex] = data;
} else {
appointments.push(data);
}

localStorage.setItem("appointments", JSON.stringify(appointments));
closeModal();
render();
}

function deleteAppointment(i) {
appointments.splice(i, 1);
localStorage.setItem("appointments", JSON.stringify(appointments));
render();
}

function render() {
list.innerHTML = "";
calendar.innerHTML = "";

// Calendar (simple 1–31)
for (let d = 1; d <= 31; d++) {
const cell = document.createElement("div");
cell.className = "day";
cell.innerHTML = `<b>${d}</b>`;
appointments.forEach(a => {
if (new Date(a.date).getDate() === d) {
cell.innerHTML += `<div class="event">${a.patient} - ${a.time}</div>`;
}
});
calendar.appendChild(cell);
}

appointments.forEach((a, i) => {
list.innerHTML += `
<tr>
<td>${a.patient}</td>
<td>${a.doctor}</td>
<td>${a.hospital}</td>
<td>${a.specialty}</td>
<td>${a.date}</td>
<td>${a.time}</td>
<td>
<button onclick="openModal(${i})">Edit</button>
<button onclick="deleteAppointment(${i})">Delete</button>
</td>
</tr>`;
});
}

document.getElementById("searchPatient").oninput =
document.getElementById("searchDoctor").oninput =
document.getElementById("filterDate").oninput = function () {
const p = searchPatient.value.toLowerCase();
const d = searchDoctor.value.toLowerCase();
const f = filterDate.value;

const rows = list.querySelectorAll("tr");
rows.forEach(r => {
const show =
r.children[0].innerText.toLowerCase().includes(p) &&
r.children[1].innerText.toLowerCase().includes(d) &&
(!f || r.children[4].innerText === f);
r.style.display = show ? "" : "none";
});
};

render();
