//Angka rahasia antara 1-10
const SecretNumber = Math.floor(Math.random() * 10) + 1;

// Jumlah Percobaan
let attempts = 3;

console.log("Hayo Tebak angka antara 1-10. Kamu punya 3 kesempatan!");

//Bagian Pindah page
function nextScreen(nextId) {
    //Menyembunyikan semua elemen yang punya class 'screen'
    const startScreen = document.querySelector('.start-screen');
    if (startScreen) {
        startScreen.style.display = 'none' ;
    }

    //Menyembunyikan semua halaman (screen)
    const allScreen = document.querySelectorAll('.screen');
    allScreen.forEach(screen => {
        screen.style.display = 'none';
    })

    //Menampilkan screen sesuai ID
    const targetScreen = document.getElementById(nextId);
    if (targetScreen) {
        targetScreen.style.display = 'flex';
    }

}

//Fungsi cek jawaban
function checkAnswer() {
    const inputElement = document.getElementById('user-guess');
    const messageElement = document.getElementById('display-message');
    const livesElement = document.getElementById('lives-count');
    const resultText = document.getElementById('result-text');

    const guess = Number(inputElement.value);

    // Validasi kalau input kosong
    if (!inputElement.value) {
        alert("Isi angkanya dulu dong, beb!");
        return;
    }

    //Cek jawaban
    if (guess === SecretNumber) {
        // JIKA MENANG
        resultText.innerText = "SHEESH! You’re cracked at this! 🔥🏆";
        resultText.style.color = "#27ae60";
        nextScreen('screen-result');
    } else {
        attempts--;
        livesElement.innerText = attempts;

        if (attempts === 0) {
            // JIKA GAME OVER
            resultText.innerText = "Game Over. Skill issue detected ☠️ result :  " + SecretNumber;
            resultText.style.color = "#e74c3c";
            nextScreen('screen-result');
        } else {
            // JIKA SALAH TAPI MASIH ADA NYAWA
            if (guess > SecretNumber) {
                messageElement.innerText = "Noo.. Too high";
            } else {
                messageElement.innerText = "Noo.. Too low";
            }
            // Kosongkan input biar user gak capek hapus
            inputElement.value = "";
        }
    }
}
