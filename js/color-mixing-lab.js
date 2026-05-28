const r = document.getElementById("r");
const g = document.getElementById("g");
const b = document.getElementById("b");

const rVal = document.getElementById("rVal");
const gVal = document.getElementById("gVal");
const bVal = document.getElementById("bVal");

const rgbMath = document.getElementById("rgbMath");
const rgbColor = document.getElementById("rgbColor");

const c = document.getElementById("c");
const m = document.getElementById("m");
const y = document.getElementById("y");

const cVal = document.getElementById("cVal");
const mVal = document.getElementById("mVal");
const yVal = document.getElementById("yVal");

const cmyMath = document.getElementById("cmyMath");
const cmyColor = document.getElementById("cmyColor");

function updateRGB() {
    rVal.textContent = r.value;
    gVal.textContent = g.value;
    bVal.textContent = b.value;

    const Y = Math.round(0.299 * r.value + 0.587 * g.value + 0.114 * b.value);

    rgbMath.innerHTML = `
        Y = 0.299 x ${r.value} + 0.587 x ${g.value} + 0.114 x ${b.value} <br>
        <b>Y = ${Y}</b>
    `;

    rgbColor.style.backgroundColor = `rgb(${Y}, ${Y}, ${Y})`;
}

function updateCMY() {
    cVal.textContent = c.value;
    mVal.textContent = m.value;
    yVal.textContent = y.value;

    const R = Math.round(255 * (1 - c.value / 100));
    const G = Math.round(255 * (1 - m.value / 100));
    const B = Math.round(255 * (1 - y.value / 100));

    cmyMath.innerHTML = `
        R = 255 x (1 - C/100) = ${R} <br>
        G = 255 x (1 - M/100) = ${G} <br>
        B = 255 x (1 - Y/100) = ${B}
    `;

    cmyColor.style.backgroundColor = `rgb(${R}, ${G}, ${B})`;
}

[r, g, b].forEach((slider) => slider.addEventListener("input", updateRGB));
[c, m, y].forEach((slider) => slider.addEventListener("input", updateCMY));

updateRGB();
updateCMY();
