// --- Game State ---
let gameSeq = [];
let playerSeq = [];
let btns = ["red", "green", "blue", "yellow"];

let started = false;
let level = 0;
let highScore = localStorage.getItem("simonHighScore") || 0;
let isSoundEnabled = true;
let isAcceptingInput = false;

// --- Audio Context Setup ---
const AudioContext = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioContext();

const tones = {
    red: 329.6,   // E4
    green: 415.3, // G#4
    blue: 277.2,  // C#4
    yellow: 246.9 // B3
};

function playTone(color, type = 'sine', duration = 0.3) {
    if (!isSoundEnabled) return;
    
    // Resume context if suspended (browser auto-play policy)
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    let freq = tones[color] || 440;
    
    if (color === 'wrong') {
        freq = 150;
        type = 'sawtooth';
        duration = 0.5;
    } else if (color === 'success') {
        freq = 600;
        type = 'sine';
        duration = 0.1;
    }

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
}

// --- DOM Elements ---
const statusText = document.getElementById("status-text");
const highScoreDisplay = document.getElementById("high-score");
const centerIndicator = document.getElementById("center-indicator");
const toggleSoundBtn = document.getElementById("toggle-sound");
const allBtns = document.querySelectorAll(".btn");

// Initialize High Score
highScoreDisplay.innerText = highScore;

// --- Event Listeners ---
document.addEventListener("keydown", startGameHandler);
document.addEventListener("click", (e) => {
    // Start game if clicking outside of game buttons
    if (!e.target.classList.contains('btn') && !e.target.closest('#toggle-sound')) {
        startGameHandler(e);
    }
});

toggleSoundBtn.addEventListener("click", () => {
    isSoundEnabled = !isSoundEnabled;
    toggleSoundBtn.style.opacity = isSoundEnabled ? "1" : "0.5";
});

allBtns.forEach(btn => {
    btn.addEventListener("click", btnPress);
});

// --- Game Logic ---
function startGameHandler(e) {
    if (!started && (e.type === 'click' || e.code === 'Space' || e.key === 'Enter' || !e.key)) {
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        started = true;
        document.body.classList.remove('game-over');
        centerIndicator.className = 'w-4 h-4 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.8)] transition-colors duration-300';
        levelUp();
    }
}

function btnFlash(btn, color) {
    btn.classList.add("flash");
    playTone(color);
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn, color) {
    btn.classList.add("userflash");
    playTone(color);
    setTimeout(() => {
        btn.classList.remove("userflash");
    }, 150);
}

function gameOverFlash() {
    document.body.classList.add("game-over");
    playTone('wrong');
    centerIndicator.className = 'w-4 h-4 rounded-full bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)] transition-colors duration-300';
    setTimeout(() => {
        document.body.classList.remove("game-over");
    }, 400);
}

async function playSequence() {
    isAcceptingInput = false;
    for (let i = 0; i < gameSeq.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 500));
        let color = gameSeq[i];
        let btn = document.getElementById(color);
        btnFlash(btn, color);
    }
    isAcceptingInput = true;
}

function levelUp() {
    playerSeq = [];
    level++;
    statusText.innerHTML = `Level <span class="text-white">${level}</span>`;
    
    // Level up success feedback
    if(level > 1) {
        playTone('success');
    }

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    gameSeq.push(randColor);
    
    playSequence();
}

function btnPress() {
    if (!started || !isAcceptingInput) return;

    let btn = this;
    let userColor = btn.getAttribute("id");
    
    userFlash(btn, userColor);
    playerSeq.push(userColor);
    
    checkAnswer(playerSeq.length - 1);
}

function checkAnswer(idx) {
    if (playerSeq[idx] === gameSeq[idx]) {
        if (playerSeq.length === gameSeq.length) {
            isAcceptingInput = false;
            setTimeout(levelUp, 800);
        }
    } else {
        handleGameOver();
    }
}

function handleGameOver() {
    let score = level - 1;
    
    if (score > highScore) {
        highScore = score;
        localStorage.setItem("simonHighScore", highScore);
        highScoreDisplay.innerText = highScore;
        
        statusText.innerHTML = `New High Score! <b class="text-white">${score}</b> <br><span class="text-sm mt-2 block animate-pulse text-gray-500">Press anywhere to restart</span>`;
    } else {
        statusText.innerHTML = `Game Over! Score: <b class="text-white">${score}</b> <br><span class="text-sm mt-2 block animate-pulse text-gray-500">Press anywhere to restart</span>`;
    }
    
    gameOverFlash();
    reset();
}

function reset() {
    gameSeq = [];
    playerSeq = [];
    started = false;
    level = 0;
    isAcceptingInput = false;
}