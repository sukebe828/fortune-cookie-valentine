// Fortune Database
const fortunes = [
    "Love is just around the corner. Turn left! ❤️",
    "Your heart is a magnet for miracles today. ✨",
    "Someone secretly admires your smile. 😊",
    "A romantic surprise is coming your way soon! 🎁",
    "True love starts with loving yourself. 💖",
    "You will make a lasting impression on someone special. 🌹",
    "The love you give returns to you tenfold. 💫",
    "Follow your heart, it knows the way. 🗺️",
    "Romance is in the air... take a deep breath! 🌬️",
    "You are worthy of a great love story. 📖",
    "Your kindness is your most attractive quality. 🌟",
    "Expect the unexpected in matters of the heart. 🔮",
    "A sweet gesture will make your day. 🍬",
    "Happiness looks gorgeous on you. 😍",
    "You are loved more than you know. 💌",
    "Your soulmate is closer than you think. 💑",
    "Love is not about finding the perfect person, but seeing an imperfect person perfectly. 👓",
    "Today is a perfect day to say 'I love you'. 🗣️",
    "Your vibes are attracting your tribe... and a special someone. 👯‍♀️",
    "Don't wait for love, create it. 🎨",
    "A small act of love will ripple out endlessly. 🌊",
    "You radiate warmth and light. ☀️",
    "Cupid has his eye on you. 🏹",
    "Love is the only gold. 💰",
    "Your heart is blooming like a flower in spring. 🌸",
    "Prepare for a heart-fluttering moment. 💓",
    "You are the missing puzzle piece in someone's life. 🧩",
    "Love fits you perfectly. 👗",
    "Your laugh is someone's favorite song. 🎵",
    "Open your heart to new possibilities. 🚪"
];

// Elements
const cookieContainer = document.getElementById('cookie-container');
const cookie = document.getElementById('cookie');
const tapHint = document.getElementById('tap-hint');
const fortuneCard = document.getElementById('fortune-card');
const fortuneText = document.getElementById('fortune-text');
const resetBtn = document.getElementById('reset-btn');
const shareBtn = document.getElementById('share-btn');

// State
let isCracked = false;

// Functions
function crackCookie() {
    if (isCracked) return;

    // 1. Add Shake Animation
    cookie.classList.remove('animate-float');
    cookie.classList.add('shake-anim');

    // 2. Delay for shake effect, then 'break'
    setTimeout(() => {
        cookie.classList.remove('shake-anim');
        cookieContainer.classList.add('opacity-0', 'pointer-events-none');

        // Hide Hint
        tapHint.style.display = 'none';

        // Reveal Fortune
        revealFortune();
    }, 600);

    isCracked = true;
}

function revealFortune() {
    // Pick specific random fortune
    const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
    fortuneText.textContent = randomFortune;

    // Show Card
    fortuneCard.classList.remove('hidden');
    // Small delay to allow display:block to apply before opacity transition
    setTimeout(() => {
        fortuneCard.classList.remove('scale-95', 'opacity-0');
        fortuneCard.classList.add('scale-100', 'opacity-100');
    }, 50);
}

function resetCookie() {
    // Hide Card
    fortuneCard.classList.remove('scale-100', 'opacity-100');
    fortuneCard.classList.add('scale-95', 'opacity-0');

    setTimeout(() => {
        fortuneCard.classList.add('hidden');

        // Reset Cookie
        cookieContainer.classList.remove('opacity-0', 'pointer-events-none');
        cookie.classList.add('animate-float');
        tapHint.style.display = 'block';

        isCracked = false;
    }, 500); // Wait for transition
}

async function shareFortune() {
    const text = `Received a Valentine's Fortune: "${fortuneText.textContent}" ❤️ Uncover yours at:`;
    const url = window.location.href;

    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Valentine\'s Fortune',
                text: text,
                url: url
            });
        } catch (err) {
            console.log('Error sharing:', err);
        }
    } else {
        // Fallback for desktop: Copy to clipboard
        navigator.clipboard.writeText(`${text} ${url}`);
        const originalText = shareBtn.innerHTML;
        shareBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        setTimeout(() => {
            shareBtn.innerHTML = originalText;
        }, 2000);
    }
}

// Event Listeners
cookieContainer.addEventListener('click', crackCookie);
resetBtn.addEventListener('click', resetCookie);
shareBtn.addEventListener('click', shareFortune);

// Optional: Add basic sound effect logic here if file exists
// const crackSound = new Audio('crack.mp3');
// ... inside crackCookie(): crackSound.play();
