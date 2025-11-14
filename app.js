const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showSlide(index) {
    slides.forEach((s, i) => s.classList.toggle("active", i === index));
}

setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}, 15000);

function updateClock() {
    const timeEl = document.getElementById("time");
    const dateEl = document.getElementById("date");
    const now = new Date();

    console.log(now);

    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const date = now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

    timeEl.textContent = time;
    dateEl.textContent = date;
}

updateClock();
setInterval(updateClock, 1000);

// Determine today's weekday
const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const todayIndex = new Date().getDay();
const todayName = days[todayIndex];

// SheetBest URLs
const urls = {
    notices: 'https://sheet.best/api/sheets/09ca670e-108a-4f74-a286-5641dbab0682/tabs/Notices',
    timetable: 'https://sheet.best/api/sheets/09ca670e-108a-4f74-a286-5641dbab0682/tabs/Timetable',
    events: 'https://sheet.best/api/sheets/09ca670e-108a-4f74-a286-5641dbab0682/tabs/ESUG'
};

fetch(urls.notices)
    .then(res => res.json())
    .then(data => {
    const container = document.getElementById('notices');
    container.innerHTML = '<h1>NOTICES</h1>' +
        data.map(item => `<div class="notice-box">${item.Notices}</div>`).join('');
    })
    .catch(err => {
    document.getElementById('notices').innerHTML = '<h1>NOTICES</h1><p>Unable to load notices.</p>';
    });

fetch(urls.timetable)
.then(res => res.json())
.then(data => {
const container = document.getElementById('timetable');
const grouped = {};
const todayData = data.filter(item => item.day === todayName); // Add "day" column in your sheet

todayData.forEach(({ level, time, course }) => {
    if (!grouped[level]) grouped[level] = [];
    grouped[level].push(`<p>${time} – ${course}</p>`);
});

container.innerHTML = `<h1>${todayName.toUpperCase()} TIMETABLE</h1>` +
    Object.entries(grouped).map(([level, entries]) => `
    <div class="timetable-box">
        <h3>${level}</h3>
        ${entries.join('')}
    </div>
    `).join('');
})
.catch(err => {
document.getElementById('timetable').innerHTML = `<h1>${todayName.toUpperCase()} TIMETABLE</h1><p>Error loading timetable.</p>`;
});

fetch(urls.events)
.then(res => res.json())
.then(data => {
const container = document.getElementById('events');
container.innerHTML = '<h1>ESUG WEEK</h1>' +
    data.map(({ date, description }) => `
    <div class="event-card">
        <h4>${date}</h4>
        <p>${description}</p>
    </div>`).join('');
})
.catch(err => {
document.getElementById('events').innerHTML = '<h1>ESUG WEEK</h1><p>Error loading events.</p>';
});