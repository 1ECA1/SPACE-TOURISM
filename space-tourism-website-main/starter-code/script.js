const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.nav-links');
const menuIcon = document.querySelector('#menu-icon');

menu.addEventListener('click', function() {
    menu.classList.toggle('is-active');
    menuLinks.classList.toggle('active');

    // OPTIONAL: Swap image src if you have a close icon
    
    if (menu.classList.contains('is-active')) {
        menuIcon.src="./assets/shared/icon-close.svg" ;
    } else {
        menuIcon.src = './assets/shared/icon-hamburger.svg';
    }
    
});

// Change name to match your HTML 'showTab'
let autoTimer;
const destinationTabs = ['moon', 'mars', 'europa', 'titan'];
const techTabs = ['capsule', 'spaceport', 'vehicle'];
const crewTabs = ['commander', 'engineer', 'pilot', 'specialist']
let destIdx = 0;
let techIdx = 0;
let crewIdx = 0;

function showTab(tabId) {
    const targetElement = document.getElementById(tabId);
    if (!targetElement) return;

    // 1. Identify if we are in 'destination' or 'technology'
    const parentContainer = targetElement.closest('.tabs');
    const allSections = parentContainer.querySelectorAll('section');

    // 2. Hide all sections in this specific group
    allSections.forEach(sec => sec.style.display = 'none');

    // 3. Show the selected section
    targetElement.style.display = 'block';

    // 4. Update the active CSS class for the nav buttons
    const navLinks = parentContainer.querySelectorAll('.destination-nav a, .circle .dot');
    navLinks.forEach(link => {
        // Check if the link's onclick contains the tabId
        if (link.getAttribute('onclick').includes(`'${tabId}'`)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // 5. Trigger the "Slide from Left" animation on the image
    const img = targetElement.querySelector('img');
    if (img) {
        img.style.animation = 'none';
        void img.offsetWidth; // Force browser reflow
        img.style.animation = 'slideFromLeft 0.7s ease-out forwards';
    }
}

// 2-Second Auto-Slide Logic
function startAutoSlide() {
    autoTimer = setInterval(() => {
        // Cycle Destination
        destIdx = (destIdx + 1) % destinationTabs.length;
        showTab(destinationTabs[destIdx]);

        // Cycle Technology
        techIdx = (techIdx + 1) % techTabs.length;
        showTab(techTabs[techIdx]);

        crewIdx = (crewIdx + 1) % crewTabs.length;
        showTab(crewTabs[crewIdx])
    }, 2000);
}

// Reset timer on manual click
document.addEventListener('click', (e) => {
    if (e.target.hasAttribute('onclick')) {
        clearInterval(autoTimer);
        startAutoSlide();
    }
});

startAutoSlide();