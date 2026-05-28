const slider = document.getElementById("waveSlider");
const waveValue = document.getElementById("waveValue");
const colorName = document.getElementById("colorName");
const colorDesc = document.getElementById("colorDesc");
const energyValue = document.getElementById("energyValue");
const pointer = document.getElementById("pointer");

function updateSpectrum() {
    const wave = Number(slider.value);
    waveValue.textContent = wave;

    const percent = (wave - 380) / (750 - 380);
    pointer.style.left = `${percent * 100}%`;

    // Energy calculation (E = hc / lambda)
    const h = 6.626e-34;
    const c = 3e8;
    const lambda = wave * 1e-9;

    const energyJoule = (h * c) / lambda;
    const energyEV = energyJoule / 1.602e-19;
    energyValue.textContent = energyEV.toFixed(2) + " eV";

    if (wave < 450) {
        colorName.textContent = "Violet";
        colorDesc.textContent = "Violet light has the shortest wavelength and highest energy in the visible spectrum.";
    } else if (wave < 485) {
        colorName.textContent = "Blue";
        colorDesc.textContent = "Blue light is energetic and plays a role in alertness and circadian rhythm.";
    } else if (wave < 500) {
        colorName.textContent = "Cyan";
        colorDesc.textContent = "Cyan lies between blue and green, commonly seen in digital color models.";
    } else if (wave < 565) {
        colorName.textContent = "Green";
        colorDesc.textContent = "Green is where human vision is most sensitive.";
    } else if (wave < 590) {
        colorName.textContent = "Yellow";
        colorDesc.textContent = "Yellow light is bright and easily noticeable to the human eye.";
    } else if (wave < 625) {
        colorName.textContent = "Orange";
        colorDesc.textContent = "Orange light has lower energy and a warm visual effect.";
    } else {
        colorName.textContent = "Red";
        colorDesc.textContent = "Red light has the longest wavelength and lowest energy in the visible spectrum.";
    }
}

updateSpectrum();
slider.addEventListener("input", updateSpectrum);
