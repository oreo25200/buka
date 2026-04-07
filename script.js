// Array narasi sesuai permintaan
const stories = [
    "aku masih mencintaimu... sampai sekarang, perasaan itu nggak pernah benar-benar pergi. bahkan setelah semua yang terjadi, setelah kepergian kamu tadi karena aku, setelah semua yang udah berubah, rasa ini tetap ada. tetap utuh. tetap dalam.",
    "aku pikir waktu bakal bantu aku melupakan kamu. aku pikir kesibukan bisa bikin aku berhenti mikirin kamu. aku pikir semua ini cuma fase yang nantinya akan hilang dengan sendirinya.",
    "tapi nyatanya, nggak.",
    "kamu masih tinggal di sini. di hati aku. di sudut yang paling nggak bisa aku sentuh. dan sekeras apa pun aku berusaha untuk melupakan, kamu selalu berhasil muncul lagi. entah lewat mimpi, entah lewat kenangan kecil, atau lewat kamu semangatin aku,kamu selalu ada buat aku. semuanya masih terekam jelas.",
    "setelah kamu pergi, hidup aku berubah. bukan cuma karena aku kehilangan seseorang, tapi karena aku kehilangan bagian dari diriku sendiri. kamu bukan cuma seseorang yang pernah hadir, kamu adalah seseorang yang pernah jadi bagian dari segalanya.",
    "kamu pernah jadi alasan aku bangun pagi dengan semangat, jadi alasan aku tersenyum tanpa alasan, jadi alasan aku merasa cukup, meskipun dunia lagi berat-beratnya.",
    "dan sekarang, setelah kamu pergi, aku jadi orang yang berbeda. aku belajar pura-pura bahagia. aku belajar berpura-pura kuat. aku belajar menyembunyikan luka di balik tawa. karena aku tau, nggak semua orang peduli, dan nggak semua orang mengerti.",
    "orang-orang cuma lihat aku dari luar. mereka pikir aku udah bisa move on, udah bisa nerima semuanya. padahal, dalam hati aku masih berantakan.",
    "aku masih sering kepikiran tentang kita."
];

let currentStoryIndex = 0;
let isTyping = false;

// 1. Fungsi Mulai
function startJourney() {
    // Putar musik!
    const bgm = document.getElementById('bgm');
    bgm.volume = 0.5; // atur volume tidak terlalu keras
    bgm.play().catch(e => console.log('Autoplay dicegah oleh browser, tapi tenang lagu main sebentar lagi.'));

    document.getElementById('screen-start').classList.remove('active');
    document.getElementById('screen-story').classList.add('active');

    typeWriter(stories[currentStoryIndex]);
}

// 2. Efek Mengetik
function typeWriter(text) {
    if (isTyping) return;
    isTyping = true;

    const textElement = document.getElementById('typed-text');
    const btnNext = document.getElementById('btn-next');

    textElement.innerHTML = '';
    btnNext.style.display = 'none';

    let i = 0;
    const speed = 40; // Kecepatan ketik (ms/karakter)

    function type() {
        if (i < text.length) {
            textElement.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            isTyping = false;
            btnNext.style.display = 'inline-block';

            // Jika cerita sudah habis, ganti tulisan tombol
            if (currentStoryIndex === stories.length - 1) {
                btnNext.innerHTML = 'Nah, sekarang... ❤️';
            }
        }
    }

    type();
}

// 3. Tombol Lanjut
function nextStory() {
    if (isTyping) return;

    currentStoryIndex++;

    if (currentStoryIndex < stories.length) {
        typeWriter(stories[currentStoryIndex]);
    } else {
        // Tampilkan layar terakhir (Foto & Pertanyaan)
        document.getElementById('screen-story').classList.remove('active');
        document.getElementById('screen-final').classList.add('active');

        setupNoButton();
    }
}

// 4. Logika Tombol "Enggak" yang Kabur
function setupNoButton() {
    const btnNo = document.getElementById('btn-no');

    // Pastikan tombol di-set posisinya agar bisa lari
    btnNo.style.position = 'absolute';
    btnNo.style.right = '0'; // posisi awal sejajar di kanan "Iya"

    const moveButton = () => {
        const x = Math.random() * (window.innerWidth - btnNo.offsetWidth - 50);
        const y = Math.random() * (window.innerHeight - btnNo.offsetHeight - 50);

        btnNo.style.left = `${x}px`;
        btnNo.style.top = `${y}px`;
        btnNo.style.right = 'auto'; // reset right
    };

    btnNo.addEventListener('mouseover', moveButton);
    btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Mencegah klik di HP
        moveButton();
    });
}

// 5. Fungsi Diterima (Sudah dipindah ke link HTML langsung)
function acceptLove() {}

// 6. Buat Hati Mengudara
function createExplosion() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 2 + 3) + 's'; // acak 3-5 detik

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 300); // Tiap 300ms buat hati
}

// 7. Background Bintang-Bintang
function createStars() {
    const container = document.getElementById('particles-container');
    const starCount = 50;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');

        const size = Math.random() * 3 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;

        star.style.animationDelay = `${Math.random() * 5}s`;
        star.style.animationDuration = `${Math.random() * 10 + 5}s`;

        container.appendChild(star);
    }
}

// Inisialisasi awal
document.addEventListener('DOMContentLoaded', createStars);
