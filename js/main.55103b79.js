document.addEventListener('DOMContentLoaded', () => {

    // Mobile Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('open');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // Menu Categories Tab Switcher
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuCategories = document.querySelectorAll('.menu-category');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');

            tabBtns.forEach(b => b.classList.remove('active'));
            menuCategories.forEach(cat => cat.classList.remove('active'));

            btn.classList.add('active');
            const targetCategory = document.getElementById(tabId);
            if (targetCategory) {
                targetCategory.classList.add('active');
            }
        });
    });

    // Sticky Header visual adjustment on scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0.6rem 0';
            header.style.backgroundColor = 'rgba(15, 18, 16, 0.98)';
        } else {
            header.style.padding = '1rem 0';
            header.style.backgroundColor = 'rgba(15, 18, 16, 0.9)';
        }
    });

});