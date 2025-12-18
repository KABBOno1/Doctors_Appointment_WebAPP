// Doctor Data
const doctors = [
    {name: "Dr. Mohammad Rahman", specialty: "Cardiologist", hospital: "Square Hospital", days: ["Saturday", "Monday", "Wednesday"], times: ["9:00 AM", "2:00 PM"], fee: 1500, phone: "01711-123456"},
    {name: "Dr. Fatema Begum", specialty: "Gynecologist", hospital: "United Hospital", days: ["Sunday", "Tuesday", "Thursday"], times: ["10:00 AM", "4:00 PM"], fee: 1200, phone: "01712-234567"},
    {name: "Dr. Abdul Karim", specialty: "Orthopedic Surgeon", hospital: "Labaid Hospital", days: ["Saturday", "Wednesday"], times: ["3:00 PM", "6:00 PM"], fee: 1800, phone: "01713-345678"},
    {name: "Dr. Nasrin Akter", specialty: "Pediatrician", hospital: "Apollo Hospital", days: ["Sunday", "Monday", "Thursday"], times: ["8:00 AM", "1:00 PM"], fee: 1000, phone: "01714-456789"},
    {name: "Dr. Kamal Hossain", specialty: "Neurologist", hospital: "BIRDEM Hospital", days: ["Tuesday", "Thursday"], times: ["11:00 AM", "5:00 PM"], fee: 1600, phone: "01715-567890"},
    {name: "Dr. Shireen Ahmed", specialty: "Dermatologist", hospital: "Square Hospital", days: ["Saturday", "Sunday", "Tuesday"], times: ["9:00 AM", "3:00 PM"], fee: 1100, phone: "01716-678901"},
    {name: "Dr. Rahim Uddin", specialty: "General Surgeon", hospital: "Popular Hospital", days: ["Monday", "Wednesday"], times: ["2:00 PM", "7:00 PM"], fee: 1400, phone: "01717-789012"},
    {name: "Dr. Ayesha Siddika", specialty: "ENT Specialist", hospital: "United Hospital", days: ["Sunday", "Thursday"], times: ["10:00 AM", "4:00 PM"], fee: 1300, phone: "01718-890123"},
    {name: "Dr. Mahbub Alam", specialty: "Urologist", hospital: "Labaid Hospital", days: ["Saturday", "Tuesday"], times: ["11:00 AM", "6:00 PM"], fee: 1500, phone: "01719-901234"},
    {name: "Dr. Razia Sultana", specialty: "Psychiatrist", hospital: "Apollo Hospital", days: ["Monday", "Wednesday", "Thursday"], times: ["9:00 AM", "2:00 PM"], fee: 1700, phone: "01720-012345"},
    {name: "Dr. Faruk Ahmed", specialty: "Gastroenterologist", hospital: "BIRDEM Hospital", days: ["Sunday", "Tuesday"], times: ["10:00 AM", "5:00 PM"], fee: 1400, phone: "01721-123456"},
    {name: "Dr. Sultana Parvin", specialty: "Ophthalmologist", hospital: "Square Hospital", days: ["Saturday", "Thursday"], times: ["8:00 AM", "1:00 PM"], fee: 1200, phone: "01722-234567"},
    {name: "Dr. Jahangir Kabir", specialty: "Pulmonologist", hospital: "Popular Hospital", days: ["Sunday", "Wednesday"], times: ["3:00 PM", "6:00 PM"], fee: 1600, phone: "01723-345678"},
    {name: "Dr. Hasina Khatun", specialty: "Endocrinologist", hospital: "United Hospital", days: ["Monday", "Thursday"], times: ["9:00 AM", "4:00 PM"], fee: 1500, phone: "01724-456789"},
    {name: "Dr. Anwar Hossain", specialty: "Oncologist", hospital: "Labaid Hospital", days: ["Tuesday", "Saturday"], times: ["11:00 AM", "5:00 PM"], fee: 2000, phone: "01725-567890"},
    {name: "Dr. Taslima Begum", specialty: "Rheumatologist", hospital: "Apollo Hospital", days: ["Sunday", "Wednesday"], times: ["10:00 AM", "3:00 PM"], fee: 1300, phone: "01726-678901"},
    {name: "Dr. Salim Khan", specialty: "Nephrologist", hospital: "BIRDEM Hospital", days: ["Saturday", "Monday"], times: ["2:00 PM", "6:00 PM"], fee: 1800, phone: "01727-789012"},
    {name: "Dr. Nargis Akter", specialty: "Hematologist", hospital: "Square Hospital", days: ["Tuesday", "Thursday"], times: ["9:00 AM", "2:00 PM"], fee: 1400, phone: "01728-890123"},
    {name: "Dr. Rafiq Islam", specialty: "Cardiologist", hospital: "Popular Hospital", days: ["Sunday", "Wednesday"], times: ["10:00 AM", "5:00 PM"], fee: 1600, phone: "01729-901234"},
    {name: "Dr. Rehana Parvin", specialty: "Gynecologist", hospital: "United Hospital", days: ["Monday", "Thursday"], times: ["8:00 AM", "1:00 PM"], fee: 1200, phone: "01730-012345"},
    {name: "Dr. Masum Rahman", specialty: "Orthopedic Surgeon", hospital: "Labaid Hospital", days: ["Saturday", "Tuesday"], times: ["3:00 PM", "7:00 PM"], fee: 1700, phone: "01731-123456"},
    {name: "Dr. Farhana Yasmin", specialty: "Pediatrician", hospital: "Apollo Hospital", days: ["Sunday", "Monday"], times: ["9:00 AM", "2:00 PM"], fee: 1000, phone: "01732-234567"},
    {name: "Dr. Habib Ullah", specialty: "Neurologist", hospital: "BIRDEM Hospital", days: ["Wednesday", "Thursday"], times: ["11:00 AM", "4:00 PM"], fee: 1600, phone: "01733-345678"},
    {name: "Dr. Sabina Khatun", specialty: "Dermatologist", hospital: "Square Hospital", days: ["Saturday", "Sunday"], times: ["10:00 AM", "3:00 PM"], fee: 1100, phone: "01734-456789"},
    {name: "Dr. Kamrul Hasan", specialty: "General Surgeon", hospital: "Popular Hospital", days: ["Tuesday", "Thursday"], times: ["2:00 PM", "6:00 PM"], fee: 1500, phone: "01735-567890"},
    {name: "Dr. Mina Begum", specialty: "ENT Specialist", hospital: "United Hospital", days: ["Monday", "Wednesday"], times: ["9:00 AM", "4:00 PM"], fee: 1300, phone: "01736-678901"},
    {name: "Dr. Shakil Ahmed", specialty: "Urologist", hospital: "Labaid Hospital", days: ["Sunday", "Thursday"], times: ["11:00 AM", "5:00 PM"], fee: 1500, phone: "01737-789012"},
    {name: "Dr. Nasima Akter", specialty: "Psychiatrist", hospital: "Apollo Hospital", days: ["Saturday", "Tuesday"], times: ["10:00 AM", "3:00 PM"], fee: 1700, phone: "01738-890123"},
    {name: "Dr. Aziz Rahman", specialty: "Gastroenterologist", hospital: "BIRDEM Hospital", days: ["Monday", "Wednesday"], times: ["2:00 PM", "7:00 PM"], fee: 1400, phone: "01739-901234"},
    {name: "Dr. Monira Khatun", specialty: "Ophthalmologist", hospital: "Square Hospital", days: ["Sunday", "Thursday"], times: ["8:00 AM", "1:00 PM"], fee: 1200, phone: "01740-012345"},
    {name: "Dr. Iqbal Hossain", specialty: "Pulmonologist", hospital: "Popular Hospital", days: ["Tuesday", "Saturday"], times: ["3:00 PM", "6:00 PM"], fee: 1600, phone: "01741-123456"},
    {name: "Dr. Shahnaz Parvin", specialty: "Endocrinologist", hospital: "United Hospital", days: ["Sunday", "Wednesday"], times: ["9:00 AM", "2:00 PM"], fee: 1500, phone: "01742-234567"},
    {name: "Dr. Mizanur Rahman", specialty: "Oncologist", hospital: "Labaid Hospital", days: ["Monday", "Thursday"], times: ["11:00 AM", "5:00 PM"], fee: 2000, phone: "01743-345678"},
    {name: "Dr. Parvin Sultana", specialty: "Rheumatologist", hospital: "Apollo Hospital", days: ["Saturday", "Tuesday"], times: ["10:00 AM", "4:00 PM"], fee: 1300, phone: "01744-456789"},
    {name: "Dr. Jasim Uddin", specialty: "Nephrologist", hospital: "BIRDEM Hospital", days: ["Sunday", "Thursday"], times: ["2:00 PM", "6:00 PM"], fee: 1800, phone: "01745-567890"},
    {name: "Dr. Shamsun Nahar", specialty: "Hematologist", hospital: "Square Hospital", days: ["Monday", "Wednesday"], times: ["9:00 AM", "3:00 PM"], fee: 1400, phone: "01746-678901"},
    {name: "Dr. Lutfur Rahman", specialty: "Cardiologist", hospital: "Popular Hospital", days: ["Tuesday", "Thursday"], times: ["10:00 AM", "5:00 PM"], fee: 1600, phone: "01747-789012"},
    {name: "Dr. Rowshan Ara", specialty: "Gynecologist", hospital: "United Hospital", days: ["Saturday", "Monday"], times: ["8:00 AM", "2:00 PM"], fee: 1200, phone: "01748-890123"},
    {name: "Dr. Jahirul Islam", specialty: "Orthopedic Surgeon", hospital: "Labaid Hospital", days: ["Sunday", "Wednesday"], times: ["3:00 PM", "7:00 PM"], fee: 1700, phone: "01749-901234"},
    {name: "Dr. Dilruba Yasmin", specialty: "Pediatrician", hospital: "Apollo Hospital", days: ["Tuesday", "Thursday"], times: ["9:00 AM", "1:00 PM"], fee: 1000, phone: "01750-012345"},
    {name: "Dr. Mostafa Kamal", specialty: "Neurologist", hospital: "BIRDEM Hospital", days: ["Saturday", "Monday"], times: ["11:00 AM", "4:00 PM"], fee: 1600, phone: "01751-123456"},
    {name: "Dr. Anjuman Ara", specialty: "Dermatologist", hospital: "Square Hospital", days: ["Sunday", "Wednesday"], times: ["10:00 AM", "3:00 PM"], fee: 1100, phone: "01752-234567"},
    {name: "Dr. Nurul Amin", specialty: "General Surgeon", hospital: "Popular Hospital", days: ["Monday", "Thursday"], times: ["2:00 PM", "6:00 PM"], fee: 1500, phone: "01753-345678"},
    {name: "Dr. Rubina Khatun", specialty: "ENT Specialist", hospital: "United Hospital", days: ["Saturday", "Tuesday"], times: ["9:00 AM", "4:00 PM"], fee: 1300, phone: "01754-456789"},
    {name: "Dr. Sohel Rana", specialty: "Urologist", hospital: "Labaid Hospital", days: ["Sunday", "Thursday"], times: ["11:00 AM", "5:00 PM"], fee: 1500, phone: "01755-567890"},
    {name: "Dr. Shahida Begum", specialty: "Psychiatrist", hospital: "Apollo Hospital", days: ["Monday", "Wednesday"], times: ["10:00 AM", "3:00 PM"], fee: 1700, phone: "01756-678901"},
    {name: "Dr. Harun Rashid", specialty: "Gastroenterologist", hospital: "BIRDEM Hospital", days: ["Tuesday", "Thursday"], times: ["2:00 PM", "7:00 PM"], fee: 1400, phone: "01757-789012"},
    {name: "Dr. Laila Arjumand", specialty: "Ophthalmologist", hospital: "Square Hospital", days: ["Saturday", "Sunday"], times: ["8:00 AM", "1:00 PM"], fee: 1200, phone: "01758-890123"},
    {name: "Dr. Shamim Ahmed", specialty: "Pulmonologist", hospital: "Popular Hospital", days: ["Monday", "Wednesday"], times: ["3:00 PM", "6:00 PM"], fee: 1600, phone: "01759-901234"},
    {name: "Dr. Khaleda Akter", specialty: "Endocrinologist", hospital: "United Hospital", days: ["Tuesday", "Thursday"], times: ["9:00 AM", "2:00 PM"], fee: 1500, phone: "01760-012345"},
    {name: "Dr. Aslam Hossain", specialty: "Oncologist", hospital: "Labaid Hospital", days: ["Sunday", "Wednesday"], times: ["11:00 AM", "5:00 PM"], fee: 2000, phone: "01761-123456"}
];

// Ambulance Data
const ambulances = [
    {name: "Square Hospital Ambulance", phone: "01713-000001", type: "ICU Ambulance", location: "Panthapath, Dhaka"},
    {name: "United Hospital Emergency", phone: "01713-000002", type: "Life Support", location: "Gulshan, Dhaka"},
    {name: "Apollo Hospital Ambulance", phone: "01713-000003", type: "General Ambulance", location: "Bashundhara, Dhaka"},
    {name: "Labaid Hospital Service", phone: "01713-000004", type: "ICU Ambulance", location: "Dhanmondi, Dhaka"},
    {name: "BIRDEM Ambulance", phone: "01713-000005", type: "General Ambulance", location: "Shahbagh, Dhaka"},
    {name: "Popular Hospital Emergency", phone: "01713-000006", type: "Life Support", location: "Dhanmondi, Dhaka"},
    {name: "Dhaka Medical Ambulance", phone: "01713-000007", type: "ICU Ambulance", location: "Bakshi Bazar, Dhaka"},
    {name: "City Ambulance Service", phone: "01713-000008", type: "General Ambulance", location: "Mohakhali, Dhaka"},
    {name: "Red Crescent Ambulance", phone: "01713-000009", type: "Life Support", location: "Karwan Bazar, Dhaka"},
    {name: "Quick Response Ambulance", phone: "01713-000010", type: "ICU Ambulance", location: "Uttara, Dhaka"}
];

// Global Variables
let filteredDoctors = [...doctors];
let selectedAmbulanceService = null;

// Initialize Application
function init() {
    initializeFilters();
    renderDoctors();
    attachEventListeners();
}

// Initialize Filter Dropdowns
function initializeFilters() {
    const hospitals = [...new Set(doctors.map(d => d.hospital))].sort();
    const specialties = [...new Set(doctors.map(d => d.specialty))].sort();

    const hospitalSelect = document.getElementById('hospitalFilter');
    const specialtySelect = document.getElementById('specialtyFilter');

    hospitals.forEach(hospital => {
        const option = document.createElement('option');
        option.value = hospital;
        option.textContent = hospital;
        hospitalSelect.appendChild(option);
    });

    specialties.forEach(specialty => {
        const option = document.createElement('option');
        option.value = specialty;
        option.textContent = specialty;
        specialtySelect.appendChild(option);
    });
}

// Create Doctor Card HTML
function createDoctorCard(doctor) {
    const initial = doctor.name.split(' ')[1] ? doctor.name.split(' ')[1][0] : doctor.name[0];
    return `
        <div class="doctor-card">
            <div class="doctor-header">
                <div class="doctor-avatar">${initial}</div>
                <div class="doctor-info">
                    <h3>${doctor.name}</h3>
                    <div class="specialty">${doctor.specialty}</div>
                </div>
            </div>
            <div class="doctor-details">
                <div class="detail-row">
                    <strong>🏥 Hospital:</strong> <span>${doctor.hospital}</span>
                </div>
                <div class="detail-row">
                    <strong>📅 Days:</strong> <span>${doctor.days.join(', ')}</span>
                </div>
                <div class="detail-row">
                    <strong>💰 Fee:</strong> <span>৳${doctor.fee}</span>
                </div>
                <div class="detail-row">
                    <strong>📞 Phone:</strong> <span>${doctor.phone}</span>
                </div>
            </div>
            <div class="schedule">
                <div class="schedule-title">⏰ Available Time Slots:</div>
                <div class="time-slots">
                    ${doctor.times.map(time => `<div class="time-slot">${time}</div>`).join('')}
                </div>
            </div>
            <button class="book-btn" onclick="bookAppointment('${escapeHtml(doctor.name)}', '${escapeHtml(doctor.hospital)}', '${escapeHtml(doctor.specialty)}')">
                Book Appointment
            </button>
        </div>
    `;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Render Doctors Grid
function renderDoctors() {
    const grid = document.getElementById('doctorsGrid');
    
    if (filteredDoctors.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-light);">
                <div style="font-size: 4em; margin-bottom: 20px;">🔍</div>
                <h3 style="font-size: 1.5em; margin-bottom: 10px; color: var(--dark);">No doctors found</h3>
                <p>Try adjusting your filters to see more results</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = filteredDoctors.map(doctor => createDoctorCard(doctor)).join('');
}

// Filter Doctors Based on Criteria
function filterDoctors() {
    const hospital = document.getElementById('hospitalFilter').value;
    const specialty = document.getElementById('specialtyFilter').value;
    const day = document.getElementById('dayFilter').value;
    const search = document.getElementById('searchFilter').value.toLowerCase();

    filteredDoctors = doctors.filter(doctor => {
        const matchHospital = !hospital || doctor.hospital === hospital;
        const matchSpecialty = !specialty || doctor.specialty === specialty;
        const matchDay = !day || doctor.days.includes(day);
        const matchSearch = !search || doctor.name.toLowerCase().includes(search);
        return matchHospital && matchSpecialty && matchDay && matchSearch;
    });

    renderDoctors();
}

// Generate Random Serial Number
function generateSerialNumber() {
    return String(Math.floor(Math.random() * 90) + 10).padStart(2, '0');
}

// Book Appointment
function bookAppointment(doctorName, hospital, specialty) {
    const modal = document.getElementById('bookingModal');
    const message = document.getElementById('modalMessage');
    const serialNum = document.getElementById('serialNumber');
    
    const serial = generateSerialNumber();
    
    message.innerHTML = `
        <p><strong>Doctor:</strong> ${doctorName}</p>
        <p><strong>Specialty:</strong> ${specialty}</p>
        <p><strong>Hospital:</strong> ${hospital}</p>
        <p style="margin-top: 20px; color: var(--success); font-weight: 600;">Your appointment has been successfully booked!</p>
    `;
    serialNum.textContent = `Serial Number: ${serial}`;
    modal.style.display = 'flex';
}

// Close Booking Modal
function closeModal() {
    document.getElementById('bookingModal').style.display = 'none';
}

// Show Page
function showPage(pageName) {
    const pages = document.querySelectorAll('.page');
    const tabs = document.querySelectorAll('.tab-btn');
    
    pages.forEach(page => page.classList.remove('active'));
    tabs.forEach(tab => tab.classList.remove('active'));
    
    document.getElementById(pageName).classList.add('active');
    
    const activeTab = document.querySelector(`.tab-btn[data-page="${pageName}"]`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    if (pageName === 'doctors-list') {
        renderDoctorsTable();
    } else if (pageName === 'ambulance') {
        renderAmbulances();
    }
}

// Render Doctors Table
function renderDoctorsTable() {
    const tbody = document.getElementById('doctorsTableBody');
    tbody.innerHTML = doctors.map((doctor, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${doctor.name}</td>
            <td>${doctor.specialty}</td>
            <td>${doctor.hospital}</td>
            <td>${doctor.days.join(', ')}</td>
            <td>${doctor.times.join(', ')}</td>
            <td>৳${doctor.fee}</td>
            <td>${doctor.phone}</td>
        </tr>
    `).join('');
}

// Render Ambulances
function renderAmbulances() {
    const grid = document.getElementById('ambulanceGrid');
    grid.innerHTML = ambulances.map(ambulance => `
        <div class="ambulance-card">
            <div class="ambulance-icon">🚑</div>
            <h3>${ambulance.name}</h3>
            <p><strong>Type:</strong> ${ambulance.type}</p>
            <p><strong>Location:</strong> ${ambulance.location}</p>
            <p><strong>Phone:</strong> ${ambulance.phone}</p>
            <button class="call-btn" onclick="selectAmbulance('${escapeHtml(ambulance.name)}', '${ambulance.phone}')">
                Book This Ambulance
            </button>
        </div>
    `).join('');
}

// Select Ambulance
function selectAmbulance(name, phone) {
    selectedAmbulanceService = {name, phone};
    document.getElementById('selectedAmbulance').textContent = name;
    showPage('ambulance-booking');
}

// Book Ambulance
function bookAmbulance(event) {
    event.preventDefault();
    
    const name = document.getElementById('patientName').value;
    const phone = document.getElementById('patientPhone').value;
    const location = document.getElementById('patientLocation').value;
    
    const modal = document.getElementById('ambulanceModal');
    const message = document.getElementById('ambulanceMessage');
    
    message.innerHTML = `
        <p style="font-size: 1.2em; color: var(--dark); margin: 20px 0;">
            <strong>Ambulance booked by ${name}</strong>
        </p>
        <p><strong>Service:</strong> ${selectedAmbulanceService.name}</p>
        <p><strong>Contact:</strong> ${selectedAmbulanceService.phone}</p>
        <p><strong>Pickup Location:</strong> ${location}</p>
        <p><strong>Your Phone:</strong> ${phone}</p>
        <p style="font-size: 1.3em; color: var(--success); margin-top: 20px; font-weight: bold;">
            ✅ This service is FREE!
        </p>
        <p style="color: var(--text-light); margin-top: 10px;">
            The ambulance will arrive at your location shortly.
        </p>
    `;
    
    modal.style.display = 'flex';
    
    // Reset form
    document.getElementById('patientName').value = '';
    document.getElementById('patientPhone').value = '';
    document.getElementById('patientLocation').value = '';
}

// Close Ambulance Modal
function closeAmbulanceModal() {
    document.getElementById('ambulanceModal').style.display = 'none';
    showPage('ambulance');
}

// Call Emergency
function callEmergency() {
    if (confirm('🚨 Emergency Hotline: 01617791655\n\nDo you want to call emergency services?')) {
        window.location.href = 'tel:01617791655';
    }
}

// Attach Event Listeners
function attachEventListeners() {
    document.getElementById('hospitalFilter').addEventListener('change', filterDoctors);
    document.getElementById('specialtyFilter').addEventListener('change', filterDoctors);
    document.getElementById('dayFilter').addEventListener('change', filterDoctors);
    document.getElementById('searchFilter').addEventListener('input', filterDoctors);
}

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', init);