// DOM Elements
const navLinks = document.querySelectorAll('.nav-links li');
const pages = document.querySelectorAll('.page');
const currentDateEl = document.getElementById('current-date');
const currentTimeEl = document.getElementById('current-time');
const timeInBtn = document.getElementById('time-in');
const timeOutBtn = document.getElementById('time-out');
const todayStatus = document.getElementById('today-status');
const dailyHours = document.getElementById('daily-hours');
const attendanceRate = document.getElementById('attendance-rate');
const attendanceRecords = document.getElementById('attendance-records');
const historyRecords = document.getElementById('history-records');
const startDate = document.getElementById('history-start-date');
const endDate = document.getElementById('history-end-date');
const exportBtn = document.getElementById('export-history');
const monthlyChart = document.getElementById('monthly-chart');

// State Management
let currentUser = {
    id: 'LCH001',
    name: 'Juan dela Cruz',
    department: 'Kitchen Operations',
    position: 'Head Roaster',
    email: 'juan.delacruz@jacolbelechon.com',
    phone: '+63 912 345 6789',
    schedule: '8:00 AM - 6:00 PM',
    yearsOfService: '3 years',
    specialization: 'Traditional Cebu Lechon Roasting',
    certifications: ['Food Safety and Handling', 'HACCP Certified'],
    skills: ['Spice Mixing', 'Meat Preparation', 'Team Leadership']
};

let attendanceData = [];
let isTimedIn = false;
let currentTimeInTimestamp = null;
let hoursCounterInterval;

// Navigation
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Remove active class from all links and pages
        navLinks.forEach(l => l.classList.remove('active'));
        pages.forEach(p => p.classList.remove('active'));

        // Add active class to clicked link and corresponding page
        link.classList.add('active');
        const pageId = link.getAttribute('data-page');
        document.getElementById(pageId).classList.add('active');

        // Update charts if on reports page
        if (pageId === 'reports') {
            updateCharts();
        }
    });
});

// Clock Functions
function updateDateTime() {
    const now = new Date();
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
    
    currentDateEl.textContent = now.toLocaleDateString('en-US', dateOptions);
    currentTimeEl.textContent = now.toLocaleTimeString('en-US', timeOptions);
}

// Update clock every second
setInterval(updateDateTime, 1000);
updateDateTime(); // Initial call

// Attendance Functions
timeInBtn.addEventListener('click', () => {
    if (!isTimedIn) {
        const now = new Date();
        const scheduleStart = new Date();
        scheduleStart.setHours(8, 0, 0); // 8:00 AM
        const scheduleEnd = new Date();
        scheduleEnd.setHours(18, 0, 0); // 6:00 PM

        currentTimeInTimestamp = now.getTime();
        isTimedIn = true;
        
        timeInBtn.disabled = true;
        timeOutBtn.disabled = false;
        
        // Check if late
        let status = 'Present';
        if (now > scheduleStart && (now.getTime() - scheduleStart.getTime()) > 15 * 60 * 1000) { // 15 minutes grace period
            status = 'Late';
            todayStatus.textContent = 'Late Arrival';
            todayStatus.style.color = '#EAB308'; // Yellow warning color
        } else {
            todayStatus.textContent = 'Currently Working';
            todayStatus.style.color = '#22C55E'; // Green success color
        }
        
        // Add to attendance records
        const record = {
            date: now.toLocaleDateString(),
            timeIn: now.toLocaleTimeString(),
            timeOut: '',
            totalHours: 0,
            status: status
        };
        
        attendanceData.unshift(record);
        updateAttendanceTable();
        saveAttendanceData();
        
        // Start updating real-time hours
        startHoursCounter();
    }
});

timeOutBtn.addEventListener('click', () => {
    if (isTimedIn) {
        const now = new Date();
        const scheduleEnd = new Date();
        scheduleEnd.setHours(18, 0, 0); // 6:00 PM
        
        const timeOutTimestamp = now.getTime();
        const totalHours = ((timeOutTimestamp - currentTimeInTimestamp) / (1000 * 60 * 60)).toFixed(2);
        
        isTimedIn = false;
        currentTimeInTimestamp = null;
        
        timeInBtn.disabled = false;
        timeOutBtn.disabled = true;
        todayStatus.textContent = 'Timed Out';
        todayStatus.style.color = '#2C1810';
        
        // Update last record
        if (attendanceData.length > 0) {
            attendanceData[0].timeOut = now.toLocaleTimeString();
            attendanceData[0].totalHours = totalHours;
            
            // Check if early time out
            if (now < scheduleEnd) {
                attendanceData[0].status += ' (Early Out)';
            }
            
            updateAttendanceTable();
            saveAttendanceData();
        }
        
        // Stop updating real-time hours
        stopHoursCounter();
        dailyHours.textContent = `${totalHours} hours`;
    }
});

function startHoursCounter() {
    // Update immediately
    updateCurrentHours();
    // Then update every minute
    hoursCounterInterval = setInterval(updateCurrentHours, 60000);
}

function stopHoursCounter() {
    if (hoursCounterInterval) {
        clearInterval(hoursCounterInterval);
    }
}

function updateCurrentHours() {
    if (isTimedIn && currentTimeInTimestamp) {
        const now = new Date();
        const currentHours = ((now.getTime() - currentTimeInTimestamp) / (1000 * 60 * 60)).toFixed(2);
        dailyHours.textContent = `${currentHours} hours`;
    }
}

// Table Functions
function updateAttendanceTable() {
    if (attendanceRecords) {
        attendanceRecords.innerHTML = '';
        attendanceData.forEach(record => {
            const row = document.createElement('tr');
            const statusClass = record.status.toLowerCase().includes('late') ? 'status-late' : 
                              record.status.toLowerCase().includes('early') ? 'status-early' :
                              'status-present';
            
            row.innerHTML = `
                <td>${record.date}</td>
                <td>${record.timeIn}</td>
                <td>${record.timeOut || '-'}</td>
                <td>${record.totalHours || '-'}</td>
                <td class="${statusClass}">${record.status}</td>
            `;
            attendanceRecords.appendChild(row);
        });
    }

    if (historyRecords) {
        historyRecords.innerHTML = '';
        let filteredData = [...attendanceData];
        if (startDate && startDate.value && endDate && endDate.value) {
            const start = new Date(startDate.value);
            const end = new Date(endDate.value);
            filteredData = attendanceData.filter(record => {
                const recordDate = new Date(record.date);
                return recordDate >= start && recordDate <= end;
            });
        }
        
        filteredData.forEach(record => {
            const row = document.createElement('tr');
            const statusClass = record.status.toLowerCase().includes('late') ? 'status-late' : 
                              record.status.toLowerCase().includes('early') ? 'status-early' :
                              'status-present';
            
            row.innerHTML = `
                <td>${record.date}</td>
                <td>${record.timeIn}</td>
                <td>${record.timeOut || '-'}</td>
                <td>${record.totalHours || '-'}</td>
                <td class="${statusClass}">${record.status}</td>
            `;
            historyRecords.appendChild(row);
        });

        updateSummaryStats(filteredData);
    }
}

function updateSummaryStats(data) {
    const presentDays = data.filter(record => record.status === 'Present').length;
    const lateDays = data.filter(record => record.status.includes('Late')).length;
    const absentDays = data.filter(record => record.status === 'Absent').length;

    document.getElementById('present-days').textContent = presentDays;
    document.getElementById('late-days').textContent = lateDays;
    document.getElementById('absent-days').textContent = absentDays;
}

// Chart Functions
function updateCharts() {
    if (monthlyChart) {
        const monthlyData = {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Hours Worked',
                data: [45, 43, 44, 42],
                backgroundColor: 'rgba(37, 99, 235, 0.2)',
                borderColor: 'rgba(37, 99, 235, 1)',
                borderWidth: 1
            }]
        };

        new Chart(monthlyChart, {
            type: 'bar',
            data: monthlyData,
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Hours'
                        },
                        max: 50
                    }
                },
                plugins: {
                    title: {
                        display: true,
                        text: 'Monthly Work Hours Overview'
                    }
                }
            }
        });
    }
}

// Local Storage Functions
function saveAttendanceData() {
    localStorage.setItem('attendanceData', JSON.stringify(attendanceData));
}

function loadAttendanceData() {
    const saved = localStorage.getItem('attendanceData');
    if (saved) {
        attendanceData = JSON.parse(saved);
        updateAttendanceTable();
    }
}

// Event Listeners
if (startDate && endDate) {
    startDate.addEventListener('change', updateAttendanceTable);
    endDate.addEventListener('change', updateAttendanceTable);
}

if (exportBtn) {
    exportBtn.addEventListener('click', () => {
        const data = {
            startDate: startDate.value,
            endDate: endDate.value,
            attendanceData: attendanceData
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'attendance_report.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });
}

// Logout Function
function logout() {
    window.location.href = 'login.html';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set user name in header
    document.getElementById('user-name').textContent = currentUser.name;
    
    // Add logout button
    const userInfo = document.querySelector('.user-info');
    const logoutBtn = document.createElement('button');
    logoutBtn.className = 'action-btn';
    logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
    logoutBtn.style.marginLeft = '1rem';
    logoutBtn.addEventListener('click', logout);
    userInfo.appendChild(logoutBtn);
    
    // Load attendance data and initialize UI
    loadAttendanceData();
    timeOutBtn.disabled = true;
    dailyHours.textContent = '0 hours';
    
    // Check if there's an ongoing session
    const lastRecord = attendanceData[0];
    if (lastRecord && !lastRecord.timeOut) {
        isTimedIn = true;
        currentTimeInTimestamp = new Date(lastRecord.date + ' ' + lastRecord.timeIn).getTime();
        timeInBtn.disabled = true;
        timeOutBtn.disabled = false;
        todayStatus.textContent = 'Currently Working';
        todayStatus.style.color = '#22C55E';
        startHoursCounter();
    }
}); 