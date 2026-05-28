const red = document.getElementById("red");
const green = document.getElementById("green");
const blue = document.getElementById("blue");

const colorBox = document.getElementById("colorBox");
const rVal = document.getElementById("rVal");
const gVal = document.getElementById("gVal");
const bVal = document.getElementById("bVal");
const rgbText = document.getElementById("rgbText");
const waveText = document.getElementById("waveText");

function updateColor() {
    const r = red.value;
    const g = green.value;
    const b = blue.value;

    colorBox.style.background = `rgb(${r}, ${g}, ${b})`;
    rVal.textContent = r;
    gVal.textContent = g;
    bVal.textContent = b;

    rgbText.textContent = `rgb(${r}, ${g}, ${b})`;
    waveText.textContent = estimateWavelength(Number(r), Number(g), Number(b));
}

function estimateWavelength(r, g, b) {
    if (r > g && r > b) return "~ 620-750 nm (Red region)";
    if (g > r && g > b) return "~ 495-570 nm (Green region)";
    if (b > r && b > g) return "~ 450-495 nm (Blue region)";
    if (r > 200 && g > 200) return "~ 570-590 nm (Yellow)";
    if (r > 200 && b > 200) return "~ 380-450 nm (Magenta)";
    return "Mixed / Composite Light";
}

red.addEventListener("input", updateColor);
green.addEventListener("input", updateColor);
blue.addEventListener("input", updateColor);

updateColor();
