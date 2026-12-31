
// =====================================
// FLOATING HEARTS
// =====================================

const heartContainer = document.getElementById("hearts");

function createHeart() {
    if (!heartContainer) return;

    const heart = document.createElement("span");

    heart.classList.add("heart");
    heart.innerHTML = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 18) + "px";
    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 850);
