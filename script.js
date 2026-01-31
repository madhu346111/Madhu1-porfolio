
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});


const roles = ["Frontend Developer", "UI UX Designer", "Java Developer"];
let roleIndex = 0;
const roleText = document.getElementById('role-text');

setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleText.textContent = roles[roleIndex];
}, 2000);

