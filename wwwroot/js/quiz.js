let score = 0;

function correct(btn) {
    if (btn.dataset.done) return;
    btn.dataset.done = "true";
    score += 5;
    document.getElementById("score").innerText = score;
    btn.style.background = "lightgreen";
}

function wrong() {
    alert("❌ Incorrect answer. Try again.");
}

function finish() {
    alert("Quiz completed! Your score: " + score);
}
