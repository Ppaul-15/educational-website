const tiles = document.querySelectorAll(".color-tile");
const resultBox = document.getElementById("resultBox");
const resultText = document.getElementById("resultText");

let selectedColors = [];

tiles.forEach(tile => {
    tile.addEventListener("click", () => {
        if (selectedColors.length < 2 && !tile.classList.contains("selected")) {
            tile.classList.add("selected");
            selectedColors.push(tile);
        }
    });
});

function mixColors() {
    if (selectedColors.length !== 2) {
        resultText.textContent = "Please select exactly two colors.";
        return;
    }

    let r = 0, g = 0, b = 0;

    selectedColors.forEach(tile => {
        r += parseInt(tile.dataset.r);
        g += parseInt(tile.dataset.g);
        b += parseInt(tile.dataset.b);
    });

    r = Math.min(255, Math.floor(r / 2));
    g = Math.min(255, Math.floor(g / 2));
    b = Math.min(255, Math.floor(b / 2));

    resultBox.style.background = `rgb(${r}, ${g}, ${b})`;
    resultText.textContent = `Resulting Color: rgb(${r}, ${g}, ${b})`;

    // Reset
    selectedColors.forEach(tile => tile.classList.remove("selected"));
    selectedColors = [];
}
