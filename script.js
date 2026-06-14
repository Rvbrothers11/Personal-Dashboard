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