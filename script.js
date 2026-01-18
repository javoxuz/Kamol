const messages = [
    "Tentakmisiz?",
    "O'ylab ko'ring??",
    "Ko'tku?",
    "Baribir ko't...",
    "Ishoning ko't!",
    "Mendan so'rang ko't u...",
    "Aldayabsiz Kamol ko't...",
    "Ko'tga yordam berish ham ko'tlik...",
    "Ok siz ham ko'takansiz...",
    "Bo'ldi qil ko't ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}