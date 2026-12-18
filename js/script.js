document.addEventListener('DOMContentLoaded', () => {

    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ===== Тема =====
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            themeBtn.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
        });
    }

    // ===== Шрифт =====
    let currentFontSize = 16;
    const fontIncrease = document.getElementById('font-increase');
    const fontDecrease = document.getElementById('font-decrease');

    function applyFontSize() {
        document.documentElement.style.fontSize = currentFontSize + 'px';
    }

    if (fontIncrease) {
        fontIncrease.addEventListener('click', () => {
            if (currentFontSize < 28) {
                currentFontSize += 2;
                applyFontSize();
            }
        });
    }

    if (fontDecrease) {
        fontDecrease.addEventListener('click', () => {
            if (currentFontSize > 12) {
                currentFontSize -= 2;
                applyFontSize();
            }
        });
    }

    // ===== Контраст =====
    const contrastBtn = document.getElementById('contrast-toggle');
    if (contrastBtn) {
        contrastBtn.addEventListener('click', () => {
            document.body.classList.toggle('high-contrast');
        });
    }

    // ===== Наверх =====
    const toTopBtn = document.getElementById('to-top');
    if (toTopBtn) {
        toTopBtn.style.display = 'none';
        window.addEventListener('scroll', () => {
            toTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
        });
        toTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ===== Озвучка выделенного / всей страницы =====
    const speakBtn = document.getElementById('speak-toggle');
    let speaking = false;

    if (speakBtn && 'speechSynthesis' in window) {
        speakBtn.addEventListener('click', () => {
            if (speaking) {
                window.speechSynthesis.cancel();
                speaking = false;
                speakBtn.textContent = '🔊';
                return;
            }

            const selected = window.getSelection().toString().trim();
            let textToSpeak = selected;

            if (!textToSpeak) {
                const main = document.querySelector('main');
                textToSpeak = main ? main.innerText.replace(/\s+/g, ' ').trim() : '';
            }

            if (!textToSpeak) return;

            const utterance = new SpeechSynthesisUtterance(textToSpeak);
            utterance.lang = 'ru-RU';
            utterance.rate = 1;
            utterance.pitch = 1;

            utterance.onend = () => {
                speaking = false;
                speakBtn.textContent = '🔊';
            };

            window.speechSynthesis.speak(utterance);
            speaking = true;
            speakBtn.textContent = '⏹';
        });
    }
});