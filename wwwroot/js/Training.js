document.addEventListener('DOMContentLoaded', () => {
    let score = 0;
    const username = document.getElementById('usernameDisplay').innerText;

    const scoreEl = document.getElementById('score');
    const hintEl = document.getElementById('hint');
    const finishBtn = document.getElementById('finishBtn');
    const leaderboardBtn = document.getElementById('leaderboardBtn');

    function updateScore() {
        scoreEl.innerText = score;
    }

    function showHint(text) {
        hintEl.innerText = text;
        setTimeout(() => {
            hintEl.innerText = "Hover over the small points to see hazards!";
        }, 5000);
    }

    // Hazard points hover
    document.querySelectorAll('.hazardPoint').forEach(point => {
        const parent = point.parentElement;
        const text = parent.querySelector('a-text');
        const hazardName = parent.getAttribute('data-hazard');

        parent.addEventListener('mouseenter', () => {
            text.setAttribute('value', hazardName);
            text.setAttribute('visible', true);
            point.setAttribute('color', 'green');
            score += 10;
            updateScore();
        });

        parent.addEventListener('mouseleave', () => {
            text.setAttribute('visible', false);
        });
    });

    // Finish Training
    finishBtn.addEventListener('click', () => {
        // Instead of submitting via fetch, redirect to leaderboard with query params
        window.location.href = `/Leaderboard?user=${encodeURIComponent(username)}&score=${score}`;
    });

    // Leaderboard button (optional if you want a separate button)
    if (leaderboardBtn) {
        leaderboardBtn.addEventListener('click', () => {
            window.location.href = '/Leaderboard';
        });
    }
});
