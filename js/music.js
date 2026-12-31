
const audio = document.getElementById("backgroundAudio");
const toggleButton = document.getElementById("musicToggle");
const volumeControl = document.getElementById("musicVolume");
const statusText = document.getElementById("musicStatus");

if (audio && toggleButton && volumeControl && statusText) {

    const savedVolume = localStorage.getItem("ourMusicVolume");

    audio.volume = savedVolume !== null
        ? Number(savedVolume)
        : 0.4;

    volumeControl.value = audio.volume;

    function updateMusicDisplay() {
        toggleButton.textContent = audio.paused ? "♫" : "Ⅱ";
        statusText.textContent = audio.paused
            ? "Music paused"
            : "Now playing...";
    }

    toggleButton.addEventListener("click", async () => {
        if (audio.paused) {
            try {
                await audio.play();
                localStorage.setItem("ourMusicPlaying", "true");
            } catch (error) {
                statusText.textContent = "Tap to play ♡";
            }
        } else {
            audio.pause();
            localStorage.setItem("ourMusicPlaying", "false");
        }

        updateMusicDisplay();
    });

    volumeControl.addEventListener("input", () => {
        audio.volume = Number(volumeControl.value);
        localStorage.setItem("ourMusicVolume", audio.volume);
    });

    audio.addEventListener("play", updateMusicDisplay);
    audio.addEventListener("pause", updateMusicDisplay);

    updateMusicDisplay();
}
