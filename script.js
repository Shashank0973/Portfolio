const navs = document.querySelectorAll('.nav-list li');
const cube = document.querySelector('.box');
const sections = document.querySelectorAll('.section');

// NAVIGATION
navs.forEach((nav, idx) => {
    nav.addEventListener('click', () => {

        // active nav
        document.querySelector('.nav-list li.active').classList.remove('active');
        nav.classList.add('active');

        // cube rotate
        cube.style.transform = `rotateY(${idx * -90}deg)`;

        // section switch
        document.querySelector('.section.active').classList.remove('active');
        sections[idx].classList.add('active');

        // FIX CONTACT ANIMATION
        const contact = document.querySelector('.contact');
        if (idx === 4) {
            contact.classList.add('action-contact');
        } else {
            contact.classList.remove('action-contact');
        }
    });
});


// ✅ TYPING ANIMATION (IMPROVED)
const typingAnimationElement = document.getElementById('typing-animation');

const typingTexts = [
    'Full Stack Developer',
    'MERN Developer',
    'DSA Enthusiast'
];

let textIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < typingTexts[textIndex].length) {
        typingAnimationElement.textContent += typingTexts[textIndex][charIndex];
        charIndex++;
        setTimeout(type, 100);
    } else {
        setTimeout(erase, 1500);
    }
}

function erase() {
    if (charIndex > 0) {
        typingAnimationElement.textContent =
            typingTexts[textIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 50);
    } else {
        textIndex = (textIndex + 1) % typingTexts.length;
        setTimeout(type, 300);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    setTimeout(type, 500);
});


// ✅ RESUME TAB FIX (SAFE VERSION)
const resumeLists = document.querySelectorAll('.resume-list');
const resumeBoxs = document.querySelectorAll('.resume-box');

resumeLists.forEach((list, idx) => {
    list.addEventListener('click', () => {

        const activeList = document.querySelector('.resume-list.active');
        const activeBox = document.querySelector('.resume-box.active');

        if (activeList) activeList.classList.remove('active');
        if (activeBox) activeBox.classList.remove('active');

        list.classList.add('active');
        resumeBoxs[idx].classList.add('active');
    });
});