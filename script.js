let gameSeq = [];
let userSeq = [];
let btns = ["red", "green", "blue", "yellow"];

let started = false;
let level = 0;
let highScore = localStorage.getItem("highScore") || 0;

document.getElementById("highScore").innerText = highScore;

// Start Game (Keyboard + Mobile Tap)
document.addEventListener("keypress", startGame);
document.addEventListener("click", startGame);

function startGame() {
    if (!started) {
        started = true;
        level = 0;
        gameSeq = [];
        nextLevel();
    }
}

function nextLevel() {
    userSeq = [];
    level++;

    document.querySelector("h2").innerText = "Level " + level;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];

    gameSeq.push(randColor);

    flashButton(randColor);
    playSound(randColor);
}

function flashButton(color) {
    let btn = document.querySelector("#" + color);
    btn.classList.add("flash");

    setTimeout(() => {
        btn.classList.remove("flash");
    }, 250);
}

// Click events
let allBtns = document.querySelectorAll(".btn");
allBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        let color = this.id;
        userSeq.push(color);

        flashButton(color);
        playSound(color);

        checkAnswer(userSeq.length - 1);
    });
});

function checkAnswer(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(nextLevel, 700);
        }
    } else {
        gameOver();
    }
}

function gameOver() {
    playSound("wrong");

    document.querySelector("h2").innerText = "Game Over! Tap or Press Any Key to Restart";

    document.body.classList.add("wrong");
    setTimeout(() => document.body.classList.remove("wrong"), 300);

    if (level - 1 > highScore) {
        highScore = level - 1;
        localStorage.setItem("highScore", highScore);
        document.getElementById("highScore").innerText = highScore;
    }

    started = false;
}

function playSound(color) {
    let audio = new Audio("sounds/" + color + ".mp3");
    audio.play();
}
