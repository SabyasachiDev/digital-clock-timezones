// Default time zones to display
const DEFAULT_TIMEZONES = [
    'America/New_York',
    'Europe/London',
    'Asia/Tokyo',
    'Australia/Sydney',
    'Asia/Dubai'
];

// Store active timezones
let activeTimezones = [...DEFAULT_TIMEZONES];

// DOM elements
const clocksContainer = document.getElementById('clocksContainer');
const timezonInput = document.getElementById('timezonInput');
const addBtn = document.getElementById('addBtn');
const resetBtn = document.getElementById('resetBtn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadTimezones();
    renderClocks();
    updateClocks();
    // Update clocks every second
    setInterval(updateClocks, 1000);
});

// Add event listeners
addBtn.addEventListener('click', addTimezone);
resetBtn.addEventListener('click', resetToDefault);
timezonInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTimezone();
    }
});

// Load timezones from localStorage
function loadTimezones() {
    const saved = localStorage.getItem('timezones');
    if (saved) {
        activeTimezones = JSON.parse(saved);
    }
}

// Save timezones to localStorage
function saveTimezones() {
    localStorage.setItem('timezones', JSON.stringify(activeTimezones));
}

// Add new timezone
function addTimezone() {
    const timezone = timezonInput.value.trim();
    
    if (!timezone) {
        alert('Please enter a timezone');
        return;
    }

    // Validate timezone
    if (!isValidTimezone(timezone)) {
        alert(`"${timezone}" is not a valid timezone.\nExample: America/New_York`);
        timezonInput.value = '';
        return;
    }

    // Check if already added
    if (activeTimezones.includes(timezone)) {
        alert('This timezone is already added!');
        timezonInput.value = '';
        return;
    }

    // Add timezone
    activeTimezones.push(timezone);
    saveTimezones();
    renderClocks();
    timezonInput.value = '';
}

// Remove timezone
function removeTimezone(timezone) {
    activeTimezones = activeTimezones.filter(tz => tz !== timezone);
    saveTimezones();
    renderClocks();
}

// Reset to default timezones
function resetToDefault() {
    activeTimezones = [...DEFAULT_TIMEZONES];
    saveTimezones();
    renderClocks();
    timezonInput.value = '';
}

// Check if timezone is valid
function isValidTimezone(tz) {
    try {
        Intl.DateTimeFormat(undefined, { timeZone: tz });
        return true;
    } catch (ex) {
        return false;
    }
}

// Render clock cards
function renderClocks() {
    if (activeTimezones.length === 0) {
        clocksContainer.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <h2>📍 No time zones added</h2>
                <p>Add a timezone above to get started!</p>
            </div>
        `;
        return;
    }

    clocksContainer.innerHTML = activeTimezones.map(timezone => `
        <div class="clock-card" data-timezone="${timezone}">
            <div class="timezone-name">
                <span class="city">${formatTimezoneLabel(timezone)}</span>
                <button class="remove-btn" onclick="removeTimezone('${timezone}')">×</button>
            </div>
            <div class="digital-time" id="time-${timezone}">--:--:--</div>
            <div class="timezone-offset" id="offset-${timezone}"></div>
        </div>
    `).join('');
}

// Update all clocks
function updateClocks() {
    activeTimezones.forEach(timezone => {
        const timeElement = document.getElementById(`time-${timezone}`);
        const offsetElement = document.getElementById(`offset-${timezone}`);

        if (timeElement) {
            const time = getTimeInTimezone(timezone);
            const offset = getTimezoneOffset(timezone);
            
            timeElement.textContent = time;
            offsetElement.textContent = `UTC ${offset}`;
        }
    });
}

// Get formatted time for timezone
function getTimeInTimezone(timezone) {
    const date = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: timezone
    });

    return formatter.format(date);
}

// Get timezone offset
function getTimezoneOffset(timezone) {
    const date = new Date();
    
    // Get UTC time
    const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
    
    // Get time in target timezone
    const tzDate = new Date(date.toLocaleString('en-US', { timeZone: timezone }));
    
    // Calculate offset
    const offset = (tzDate - utcDate) / (1000 * 60 * 60);
    const sign = offset >= 0 ? '+' : '';
    const offsetStr = offset % 1 === 0 ? offset.toString() : offset.toFixed(1);
    
    return `${sign}${offsetStr}`;
}

// Format timezone label (convert America/New_York to New York, etc.)
function formatTimezoneLabel(timezone) {
    const parts = timezone.split('/');
    if (parts.length === 1) return timezone;
    
    // Get the city name (last part)
    const city = parts[parts.length - 1]
        .replace(/_/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    
    return city;
}