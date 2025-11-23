
        const texts = [
    "I don't need loud words, just your whisper is enough to soothe every worry in my heart.",
    "You are the most beautiful gift I have received. Thank you for beautifying my life with endless warmth and kindness.",
    // "learned this year,but every",
    // "experience transform us into the",
    // "people we are today",
];

let index = 0;
const typingElement = document.getElementById('typing');
const typingSpeed = 80; // Kecepatan mengetik
const whatsappButton = document.getElementById('whatsapp-button'); // Tombol WhatsApp

function typeText() {
    if (index < texts.length) {
        const paragraph = document.createElement('p'); 
        paragraph.textContent = ''; 
        typingElement.appendChild(paragraph); 
        let charIndex = 0;

        function typeChar() {
            if (charIndex < texts[index].length) {
                paragraph.textContent += texts[index].charAt(charIndex);
                charIndex++;
                setTimeout(typeChar, typingSpeed);
            } else {
                index++; 
                if (index < texts.length) {
                    setTimeout(typeText, 1000); 
                } else {
                    // Tampilkan tombol WhatsApp setelah semua teks selesai diketik
                    whatsappButton.style.display = 'block';
                }
            }
        }

        typeChar();
    }
}

typeText(); // Mulai animasi mengetik
