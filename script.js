let hamburger_button = document.querySelector('.nav-toggle');
let nav_links = document.getElementById('nav-links');
let nav = document.querySelector('nav');

function openNav() {
    nav_links.classList.add('open');
    hamburger_button.setAttribute('aria-expanded', 'true');
    document.body.classList.add('dim');
}

function closeNav() {
    nav_links.classList.remove('open');
    hamburger_button.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('dim');
}

hamburger_button.addEventListener('click', function() {
    if (nav_links.classList.contains('open')) {
        closeNav();
    } else {
        openNav();
    }
});

const links = nav_links.querySelectorAll('a');
links.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        closeNav();
    });
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && nav_links.classList.contains('open')) {
        closeNav();
    }
});

document.addEventListener('click', function(event) {
    if (!nav.contains(event.target) && nav_links.classList.contains('open')) {
        closeNav();
    }
});