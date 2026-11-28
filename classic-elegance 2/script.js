
/* =================================
   1. NAMA TAMU OTOMATIS
================================= */

const guestName = document.getElementById("guestName");

const params = new URLSearchParams(window.location.search);

const guest = params.get("to");

if (guest) {
    guestName.textContent = guest;
}


/* =================================
   2. BUKA UNDANGAN
================================= */

const cover = document.getElementById("cover");

const mainInvitation = document.getElementById("mainInvitation");

const openButton = document.getElementById("openInvitation");

const music = document.getElementById("weddingMusic");

const musicToggle = document.getElementById("musicToggle");

let invitationOpened = false;

openButton.addEventListener("click", async function () {

    if (invitationOpened) return;

    invitationOpened = true;

    // Sembunyikan cover
    cover.style.display = "none";

    // Tampilkan undangan utama
    mainInvitation.classList.remove("hidden");

    mainInvitation.classList.add("show");

    // Tampilkan tombol musik
    musicToggle.classList.remove("hidden");

    // Putar musik setelah interaksi pengguna
    try {

        await music.play();

        musicToggle.classList.add("playing");

    } catch (error) {

        console.log("Musik belum dapat diputar:", error);

    }

    // Mulai dari bagian paling atas undangan
    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    // Aktifkan sistem video
    setupVideoObserver();

});


/* =================================
   3. TOMBOL MUSIK
================================= */

musicToggle.addEventListener("click", async function () {

    if (music.paused) {

        try {

            await music.play();

            musicToggle.classList.add("playing");

        } catch (error) {

            console.log(error);

        }

    } else {

        music.pause();

        musicToggle.classList.remove("playing");

    }

});


/* =================================
   4. VIDEO SCROLL SYSTEM
================================= */

let videoObserver;

function setupVideoObserver() {

    const videos = document.querySelectorAll(".section-video");

    if (videoObserver) {
        videoObserver.disconnect();
    }

    videoObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            const video = entry.target;

            if (entry.isIntersecting) {

                // Mulai dari awal setiap kali section terlihat
                video.currentTime = 0;

                video.play().catch(error => {
                    console.log("Video gagal diputar:", error);
                });

            } else {

                // Hentikan video ketika keluar dari area tampilan
                video.pause();

                // Siapkan untuk diputar ulang ketika kembali
                video.currentTime = 0;

            }

        });

    }, {

        threshold: 0.5

    });

    videos.forEach(video => {

        videoObserver.observe(video);

    });

}


/* =================================
   5. COUNTDOWN PERNIKAHAN
================================= */

// 10 Agustus 2028 pukul 08.00 WIB
const weddingDate = new Date("2028-08-10T08:00:00+07:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const days = document.getElementById("days");

    const hours = document.getElementById("hours");

    const minutes = document.getElementById("minutes");

    const seconds = document.getElementById("seconds");

    if (distance <= 0) {

        days.textContent = "00";
        hours.textContent = "00";
        minutes.textContent = "00";
        seconds.textContent = "00";

        return;

    }

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));

    const h = Math.floor((distance / (1000 * 60 * 60)) % 24);

    const m = Math.floor((distance / (1000 * 60)) % 60);

    const s = Math.floor((distance / 1000) % 60);

    days.textContent = String(d).padStart(2, "0");

    hours.textContent = String(h).padStart(2, "0");

    minutes.textContent = String(m).padStart(2, "0");

    seconds.textContent = String(s).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


/* =================================
   7. COPY NOMOR REKENING
================================= */

const copyAccount1 = document.getElementById("copyAccount1");
const copyAccount2 = document.getElementById("copyAccount2");

copyAccount1.addEventListener("click", async function () {

    const accountNumber = document.getElementById("accountNumber1").textContent.trim();

    await copyText(accountNumber, "Nomor rekening Aul berhasil disalin!");

});

copyAccount2.addEventListener("click", async function () {

    const accountNumber = document.getElementById("accountNumber2").textContent.trim();

    await copyText(accountNumber, "Nomor rekening Sain berhasil disalin!");

});


async function copyText(text, successMessage) {

    try {

        if (navigator.clipboard && window.isSecureContext) {

            await navigator.clipboard.writeText(text);

        } else {

            const temp = document.createElement("textarea");

            temp.value = text;
            temp.style.position = "fixed";
            temp.style.opacity = "0";

            document.body.appendChild(temp);

            temp.select();

            const copied = document.execCommand("copy");

            temp.remove();

            if (!copied) throw new Error("Copy gagal");

        }

        alert(successMessage);

    } catch (error) {

        alert("Tidak dapat menyalin. Silakan coba kembali.");

    }

}

/* =================================
   8. KONFIGURASI RSVP
================================= */

// Ganti dengan URL Web App Google Apps Script milikmu.
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzz2KYbzmRPbcPwX7CIQenQrQFoiNQDRO-5gIrOh8BenoFQUGETEgAonxCDrTFRbojl/exec";


/* =================================
   9. MENGIRIM RSVP
================================= */

const rsvpForm = document.getElementById("rsvpForm");

const rsvpStatus = document.getElementById("rsvpStatus");

const submitRSVP = document.getElementById("submitRSVP");

rsvpForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const attendance = document.getElementById("attendance").value;

    const message = document.getElementById("message").value.trim();

    if (!name || !attendance || !message) {

        rsvpStatus.textContent = "Lengkapi semua kolom terlebih dahulu.";

        return;

    }

    if (SCRIPT_URL === "MASUKKAN_URL_GOOGLE_APPS_SCRIPT") {

        rsvpStatus.textContent = "URL Google Apps Script belum diatur.";

        return;

    }

    submitRSVP.disabled = true;

    submitRSVP.textContent = "Mengirim...";

    rsvpStatus.textContent = "Sedang mengirim ucapan...";

    try {

        const body = new URLSearchParams({

            name: name,

            attendance: attendance,

            message: message

        });

        // no-cors digunakan untuk pengiriman lintas domain.
        // Browser tidak dapat membaca respons dari mode ini.
        await fetch(SCRIPT_URL, {

            method: "POST",

            mode: "no-cors",

            body: body

        });

        rsvpStatus.textContent =
            "Permintaan telah dikirim. Silakan periksa buku tamu beberapa saat lagi.";

        rsvpForm.reset();

        setTimeout(loadGuestMessages, 4000);

    } catch (error) {

        rsvpStatus.textContent =
            "Pengiriman gagal. Silakan coba kembali.";

        console.error(error);

    } finally {

        submitRSVP.disabled = false;

        submitRSVP.textContent = "Kirim Ucapan";

    }

});


/* =================================
   10. MENAMPILKAN BUKU TAMU
================================= */

function loadGuestMessages() {

    if (SCRIPT_URL === "MASUKKAN_URL_GOOGLE_APPS_SCRIPT") {

        return;

    }

    const callbackName =
        "guestbookCallback_" + Date.now();

    const script = document.createElement("script");

    const timeout = setTimeout(() => {

        cleanup();

        document.getElementById("guestMessages").textContent =
            "Buku tamu belum dapat dimuat.";

    }, 15000);

    function cleanup() {

        clearTimeout(timeout);

        delete window[callbackName];

        script.remove();

    }

    window[callbackName] = function (data) {

        cleanup();

        const container = document.getElementById("guestMessages");

        container.replaceChildren();

        if (!data || !Array.isArray(data.messages) ||
            data.messages.length === 0) {

            container.textContent = "Belum ada ucapan.";

            return;

        }

        data.messages.forEach(item => {

            const card = document.createElement("div");

            card.className = "message-card";

            const name = document.createElement("h4");

            name.textContent = item.name;

            const attendance = document.createElement("small");

            attendance.textContent = "Kehadiran: " + item.attendance;

            const message = document.createElement("p");

            message.textContent = item.message;

            card.append(name, attendance, message);

            container.appendChild(card);

        });

    };

    script.onerror = function () {

        cleanup();

        document.getElementById("guestMessages").textContent =
            "Gagal memuat buku tamu.";

    };

    const separator = SCRIPT_URL.includes("?") ? "&" : "?";

    script.src =
        SCRIPT_URL +
        separator +
        "action=read&callback=" +
        encodeURIComponent(callbackName);

    document.body.appendChild(script);

}

// Muat buku tamu ketika halaman dibuka
document.addEventListener("DOMContentLoaded", function () {
    loadGuestMessages();
});
