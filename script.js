const navIcons = document.querySelectorAll('.nav-icon');
const viewSections = document.querySelectorAll('.view-section');

navIcons.forEach(icon => {
    icon.addEventListener('.click', () => {
        navIcons.forEach(nav => nav.classList.remove('active'));
        viewSections.forEach(view => view.classList.remove('active'));

        icon.classList.add('active');

        const targetId = icon.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});

function updateClock() {
    const now = new Date();
    document.getElementById('time-display').innerText = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit'});
    document.getElementById('date-display').innerText = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'});
}
updateClock();
setInterval(updateClock, 1000);

document.getElementById('search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const query = document.getElementById('search-input').value;
    if (query) window.location.href = `https://www.google.com/search?q=${query}`;
});

