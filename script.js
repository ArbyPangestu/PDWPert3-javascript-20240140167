
function toggleMute() {
    const video = document.getElementById("aot-video");
    const soundBtn = document.getElementById("unmute-btn");

    if (video.muted) {
        video.muted = false; // Menyalakan suara
        soundBtn.innerText = "🔇 Matikan Suara Video";
        soundBtn.style.background = "#dad7cd";
        soundBtn.style.color = "#000";
    } else {
        video.muted = true; // Mematikan suara
        soundBtn.innerText = "🔊 Hidupkan Suara Video";
        soundBtn.style.background = "transparent";
        soundBtn.style.color = "#dad7cd";
    }
}

Date();

function jamBerjalan() {
    let tanggal = new Date();
    document.getElementById("tanggal").innerHTML = tanggal.toString(); 
}

// Menjalankan waktu saat halaman dimuat
document.addEventListener("DOMContentLoaded", function() {
    jamBerjalan(); 
    setInterval(jamBerjalan, 1000); // Update setiap 1 detik
});

// untuk menampilkan alert tampil()
function tampil() {
    alert("Ini adalah button. Pasukan Pengintai, serang!!");
}

// Untuk menampilkan alert show()
function show() {
    alert("Ini adalah pop up untuk tulisan perkenalan. Halo, nama saya Arby Pangestu. Shinzo wo Sasageyo!");
}