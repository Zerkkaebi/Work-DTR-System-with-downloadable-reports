// DOM Elements
const navLinks = document.querySelectorAll('.nav-links li');
const pages = document.querySelectorAll('.page');
const currentDate = document.getElementById('current-date');
const currentTime = document.getElementById('current-time');

// Update current date and time
function updateDateTime() {
    const now = new Date();
    currentDate.textContent = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    currentTime.textContent = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

// Initialize date and time
updateDateTime();
setInterval(updateDateTime, 1000);

// Navigation
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Remove active class from all links and pages
        navLinks.forEach(l => l.classList.remove('active'));
        pages.forEach(p => p.classList.remove('active'));

        // Add active class to clicked link
        link.classList.add('active');

        // Show corresponding page
        const pageId = link.getAttribute('data-page');
        document.getElementById(pageId).classList.add('active');
    });
});

// Employee Management
const employeeSearch = document.getElementById('employee-search');
const employeeList = document.getElementById('employee-list');

// Sample employee data (replace with actual data from backend)
const employees = [
    {
        id: 'LCH001',
        name: 'Juan dela Cruz',
        department: 'Kitchen',
        position: 'Head Roaster',
        status: 'Active'
    }
];

// Populate employee list
function populateEmployeeList(employees) {
    employeeList.innerHTML = '';
    employees.forEach(employee => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.department}</td>
            <td>${employee.position}</td>
            <td>${employee.status}</td>
            <td>
                <button class="action-btn" onclick="editEmployee('${employee.id}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn" onclick="deleteEmployee('${employee.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        employeeList.appendChild(row);
    });
}

// Search functionality
employeeSearch.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredEmployees = employees.filter(employee =>
        employee.name.toLowerCase().includes(searchTerm) ||
        employee.id.toLowerCase().includes(searchTerm) ||
        employee.department.toLowerCase().includes(searchTerm)
    );
    populateEmployeeList(filteredEmployees);
});

// Initialize employee list
populateEmployeeList(employees);

// Attendance Management
const attendanceStartDate = document.getElementById('attendance-start-date');
const attendanceEndDate = document.getElementById('attendance-end-date');
const departmentFilter = document.getElementById('department-filter');
const attendanceList = document.getElementById('attendance-list');

// Sample attendance data (replace with actual data from backend)
const attendanceRecords = [
    {
        employeeId: 'LCH001',
        name: 'Juan dela Cruz',
        date: '2024-03-20',
        timeIn: '08:00',
        timeOut: '17:00',
        status: 'Present'
    }
];

// Populate attendance list
function populateAttendanceList(records) {
    attendanceList.innerHTML = '';
    records.forEach(record => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${record.employeeId}</td>
            <td>${record.name}</td>
            <td>${record.date}</td>
            <td>${record.timeIn}</td>
            <td>${record.timeOut}</td>
            <td>${record.status}</td>
            <td>
                <button class="action-btn" onclick="editAttendance('${record.employeeId}', '${record.date}')">
                    <i class="fas fa-edit"></i>
                </button>
            </td>
        `;
        attendanceList.appendChild(row);
    });
}

// Filter attendance records
function filterAttendanceRecords() {
    const startDate = attendanceStartDate.value;
    const endDate = attendanceEndDate.value;
    const department = departmentFilter.value;

    let filteredRecords = attendanceRecords;

    if (startDate && endDate) {
        filteredRecords = filteredRecords.filter(record =>
            record.date >= startDate && record.date <= endDate
        );
    }

    if (department !== 'all') {
        filteredRecords = filteredRecords.filter(record =>
            record.department.toLowerCase() === department.toLowerCase()
        );
    }

    populateAttendanceList(filteredRecords);
}

// Add event listeners for filters
attendanceStartDate.addEventListener('change', filterAttendanceRecords);
attendanceEndDate.addEventListener('change', filterAttendanceRecords);
departmentFilter.addEventListener('change', filterAttendanceRecords);

// Initialize attendance list
populateAttendanceList(attendanceRecords);

// Reports Management
const reportType = document.getElementById('report-type');
const reportStartDate = document.getElementById('report-start-date');
const reportEndDate = document.getElementById('report-end-date');
const reportChart = document.getElementById('report-chart');

// Initialize chart
let chart = null;

function generateReport() {
    const type = reportType.value;
    const startDate = reportStartDate.value;
    const endDate = reportEndDate.value;

    // Sample chart data (replace with actual data from backend)
    const data = {
        labels: ['Present', 'Absent', 'Late'],
        datasets: [{
            label: 'Attendance Overview',
            data: [65, 5, 10],
            backgroundColor: [
                'rgba(46, 204, 113, 0.5)',
                'rgba(231, 76, 60, 0.5)',
                'rgba(241, 196, 15, 0.5)'
            ],
            borderColor: [
                'rgb(46, 204, 113)',
                'rgb(231, 76, 60)',
                'rgb(241, 196, 15)'
            ],
            borderWidth: 1
        }]
    };

    // Destroy existing chart if it exists
    if (chart) {
        chart.destroy();
    }

    // Create new chart
    chart = new Chart(reportChart, {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Add event listeners for report generation
reportType.addEventListener('change', generateReport);
reportStartDate.addEventListener('change', generateReport);
reportEndDate.addEventListener('change', generateReport);

// Settings Management
const companyName = document.getElementById('company-name');
const workStart = document.getElementById('work-start');
const workEnd = document.getElementById('work-end');
const lateThreshold = document.getElementById('late-threshold');
const overtimeRate = document.getElementById('overtime-rate');

// Save settings
function saveSettings() {
    const settings = {
        companyName: companyName.value,
        workStart: workStart.value,
        workEnd: workEnd.value,
        lateThreshold: lateThreshold.value,
        overtimeRate: overtimeRate.value
    };

    // Save settings to backend (implement actual save functionality)
    console.log('Saving settings:', settings);
    alert('Settings saved successfully!');
}

// Add event listeners for settings
document.getElementById('backup-data').addEventListener('click', () => {
    // Implement backup functionality
    alert('Data backup initiated!');
});

document.getElementById('clear-cache').addEventListener('click', () => {
    // Implement cache clearing functionality
    alert('Cache cleared successfully!');
});

// Initialize settings
function loadSettings() {
    // Load settings from backend (implement actual load functionality)
    const settings = {
        companyName: 'Jacolbe\'s Lechon',
        workStart: '08:00',
        workEnd: '17:00',
        lateThreshold: '15',
        overtimeRate: '1.25'
    };

    companyName.value = settings.companyName;
    workStart.value = settings.workStart;
    workEnd.value = settings.workEnd;
    lateThreshold.value = settings.lateThreshold;
    overtimeRate.value = settings.overtimeRate;
}

// Load initial settings
loadSettings(); 