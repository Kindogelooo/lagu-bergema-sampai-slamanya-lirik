// =========================================================================
// DATA LIRIK: "Bergema Sampai Selamanya" - Nadhif Basalamah
// Waktu telah disesuaikan dengan perkiraan vokal resmi (lebih cepat).
// =========================================================================

const lyricsData = [
    // [waktu_mulai_detik, "Teks Lirik"]
    
    // --- INTRO & VERSE 1 (Mulai vokal sekitar detik ke-6) ---
    [0.0, "--- Instrumentalia Intro ---"], 
    [3.0, "Aku ingin jadi teman nyamanmu"],         // ~3.0 detik
    [9.0, "Tempat kau hilangkan keluh kesahmu"],    // ~9.0 detik
    [14.2, "Kita berbincang tak karuan tanpa beban"], // ~14.2 detik
    [20.5, "Dan juga khayalan tentang masa depan"], // ~20.5 detik

    // --- PRE-CHORUS ---
    [27.5, "Ku tak ingin cepat berlalu (berlalu)"], // ~27.5 detik
    [33.4, "Waktu yang kupunya denganmu"],          // ~33.4 detik
    [37.0, "Kita berdansa dan tertawa, gandeng tangan"], // ~37.0 detik
    [43.2, "Semoga bergema sampai selamanya"],      // ~43.2 detik

    // --- CHORUS 1 ---
    [50.5, "Dunia pasti ada akhirnya"],             // ~50.5 detik
    [57.9, "Bintang-bintang pun ada umurnya"],      // ~57.9 detik
    [62.3, "Maka tenang saja, kita di sini berdua, ha-ah"], // ~62.3 detik
    [72.8, "Nikmati sementara yang ada"],           // ~72.8 detik

    // --- BRIDGE ---
    [86.0, "Bersandar padaku"],                     // ~86.0 detik
    [89.9, "Taruh di bahuku"],                      // ~89.9 detik
    [92.3, "Relakan semua, bebas semaumu (bebas semaumu)"], // ~92.3 detik
    [98.0, "Percayalah, ini sayang terlewatkan (terlewatkan)"], // ~98.0 detik
    [104.9, "Kusampaikan dalam nyanyian"], 
    [107.0, "Bergema sampai s'lamanya"],

    // --- CHORUS 2 (Pengulangan) ---
    [132.8, "Dunia pasti ada akhirnya"],
    [138.8, "Bintang-bintang pun ada umurnya"],
    [148.2, "Maka tenang saja, kita di sini berdua"],
    [155.0, "Nikmati sementara yang ada"],
    
    // --- CHORUS 3 (Pengulangan & Ending) ---
    [160.0, "Dunia pasti ada akhirnya"],
    [165.7, "Bintang-bintang pun ada umurnya"],
    [171.1, "Maka tenang saja, kita di sini berdua"],
    [180.0, "Nikmati sementara yang ada"],

    // --- OUTRO ---
    [185.1, "Semoga bergema selamanya"],
    [190.5, ""], 
    [193.0, "Lagu Selesai."]
];

// =========================================================================
// FUNGSI UTAMA JAVASCRIPT KARAOKE (Logika Tetap Sama)
// =========================================================================

const audio = document.getElementById('lagu');
const lyricDisplay = document.getElementById('current-line');
let currentLyricIndex = 0;

audio.addEventListener('timeupdate', () => {
    const currentTime = audio.currentTime;
    
    if (currentLyricIndex < lyricsData.length && currentTime >= lyricsData[currentLyricIndex][0]) {
        
        // Logika untuk menampilkan teks atau mengosongkan jika ada jeda
        if (lyricsData[currentLyricIndex][1] !== "") {
            lyricDisplay.classList.remove('active-line');
            lyricDisplay.textContent = lyricsData[currentLyricIndex][1];
            lyricDisplay.classList.add('active-line');
        } else {
            lyricDisplay.textContent = "";
            lyricDisplay.classList.remove('active-line');
        }
        
        currentLyricIndex++;
    }
});

audio.addEventListener('ended', () => {
    lyricDisplay.textContent = "Lagu Selesai! Putar ulang?";
    lyricDisplay.classList.remove('active-line');
    currentLyricIndex = 0; 
});

if (lyricsData.length > 0) {
    lyricDisplay.textContent = "Tekan tombol PLAY pada audio player di atas untuk memulai.";
    lyricDisplay.classList.remove('active-line');
}