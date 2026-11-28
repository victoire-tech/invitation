
// ======================================
// 1. NAMA TAMU DARI LINK UNDANGAN
// ======================================

const params = new URLSearchParams(window.location.search);
const guest = params.get("to");

const guestName = document.getElementById("guestName");

if (guest && guestName) {
  guestName.textContent = guest.replace(/\+/g, " ");
}


// ======================================
// 2. BUKA UNDANGAN
// ======================================

const cover = document.getElementById("cover");
const invitation = document.getElementById("invitation");
const openButton = document.getElementById("openInvitation");
const music = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");

let videoObserver = null;

openButton.addEventListener("click", async () => {

  // Sembunyikan cover
  cover.style.display = "none";

  // Tampilkan isi undangan
  invitation.classList.remove("hidden");

  // Tampilkan tombol musik
  musicToggle.classList.remove("hidden");

  // Mulai musik setelah interaksi pengguna
  music.volume = 0.5;

  try {
    await music.play();
    musicToggle.textContent = "♫";
  } catch (error) {
    console.log("Musik belum dapat diputar:", error);
  }

  // Aktifkan pengaturan video setelah undangan dibuka
  startVideoObserver();
});


// ======================================
// 3. VIDEO OTOMATIS SAAT SCROLL
// ======================================

function startVideoObserver() {

  const videos = document.querySelectorAll(".scroll-video");

  if (videoObserver) {
    videoObserver.disconnect();
  }

  videoObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      const video = entry.target;

      if (entry.isIntersecting) {

        // Video yang terlihat diputar dari awal
        video.pause();
        video.currentTime = 0;

        video.play().catch((error) => {
          console.log("Video tidak dapat diputar:", error);
        });

      } else {

        // Video yang keluar dari layar dihentikan
        video.pause();

        // Kembalikan posisi ke detik pertama
        video.currentTime = 0;

      }

    });

  }, {
    threshold: 0.5
  });

  videos.forEach((video) => {
    video.muted = true;
    video.playsInline = true;
    videoObserver.observe(video);
  });

}


// ======================================
// 4. TOMBOL PLAY / PAUSE MUSIK
// ======================================

musicToggle.addEventListener("click", async () => {

  if (music.paused) {

    try {
      await music.play();
      musicToggle.textContent = "♫";
    } catch (error) {
      console.log("Musik tidak dapat diputar:", error);
    }

  } else {

    music.pause();
    musicToggle.textContent = "♪";

  }

});


// ======================================
// 5. TOMBOL SALIN NOMOR REKENING
// ======================================

// GANTI dengan nomor rekening yang sebenarnya
const accountNumber = "1234567890";

const copyButton = document.getElementById("copyAccount");
const copyMessage = document.getElementById("copyMessage");

copyButton.addEventListener("click", async () => {

  try {

    await navigator.clipboard.writeText(accountNumber);

    copyMessage.textContent = "Nomor rekening berhasil disalin!";

  } catch (error) {

    // Cara alternatif jika Clipboard API tidak tersedia
    const temporaryInput = document.createElement("textarea");

    temporaryInput.value = accountNumber;
    document.body.appendChild(temporaryInput);

    temporaryInput.select();
    document.execCommand("copy");

    temporaryInput.remove();

    copyMessage.textContent = "Nomor rekening berhasil disalin!";

  }

});


// ======================================
// 6. FORM RSVP
// ======================================

const rsvpForm = document.getElementById("rsvpForm");
const rsvpMessage = document.getElementById("rsvpMessage");

// Isi URL Web App Google Apps Script setelah dibuat.
// Kosongkan dahulu jika RSVP hanya ingin diuji di browser.
const scriptURL = "";

rsvpForm.addEventListener("submit", async (event) => {

  event.preventDefault();

  const formData = new FormData(rsvpForm);

  if (!scriptURL) {
    rsvpMessage.textContent =
      "Form berhasil diisi. Hubungkan Google Sheets agar RSVP tersimpan.";
    return;
  }

  const submitButton = rsvpForm.querySelector("button[type='submit']");

  submitButton.disabled = true;
  submitButton.textContent = "Mengirim...";

  try {

    await fetch(scriptURL, {
      method: "POST",
      body: new URLSearchParams(formData),
      mode: "no-cors"
    });

    rsvpMessage.textContent =
      "Permintaan RSVP telah dikirim. Terima kasih!";

    rsvpForm.reset();

  } catch (error) {

    rsvpMessage.textContent =
      "Pengiriman gagal. Silakan coba kembali.";

    console.error(error);

  } finally {

    submitButton.disabled = false;
    submitButton.textContent = "Kirim RSVP";

  }

});
