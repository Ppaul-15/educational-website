const plates = [
    { img: "plate1.png", answer: "74" },
    { img: "plate2.png", answer: "45" },
    { img: "plate3.png", answer: "57" },
    { img: "plate4.png", answer: "6" },
    { img: "plate5.png", answer: "29" },
    { img: "plate6.png", answer: "57" },
    { img: "plate7.png", answer: "3" },
    { img: "plate8.png", answer: "64" },
    { img: "plate9.png", answer: "97" },
    { img: "plate10.png", answer: "3" }
];

let current = 0;
let score = 0;

const plateImage = document.getElementById("plateImage");
const userAnswer = document.getElementById("userAnswer");
const progressText = document.getElementById("progressText");

function submitAnswer() {
    if (userAnswer.value.trim() === plates[current].answer) {
        score++;
    }

    current++;
    userAnswer.value = "";

    if (current < plates.length) {
        plateImage.src = "../assets/ishihara/" + plates[current].img;
        progressText.textContent = `Question ${current + 1} of ${plates.length}`;
    } else {
        showResult();
    }
}

function showResult() {
    let resultMessage = "";
    let color = "";

    if (score >= 8) {
        resultMessage = "Normal Color Vision";
        color = "#2ecc71";
    } else if (score >= 6) {
        resultMessage = "Mild Color Vision Difficulty";
        color = "#f1c40f";
    } else {
        resultMessage = "Possible Color Vision Deficiency";
        color = "#e74c3c";
    }

    document.querySelector(".test-container").innerHTML = `
        <h1>Test Result</h1>

        <p style="font-size:1.3rem;color:${color};margin-top:20px">
            ${resultMessage}
        </p>

        <p style="margin-top:10px">
            You identified <b>${score}</b> out of <b>${plates.length}</b> plates correctly.
        </p>

        <p style="opacity:0.7;font-size:0.9rem;margin-top:15px">
            This test is for educational purposes only and not a medical diagnosis.
        </p>

        <a href="../hub.html" class="back-btn">Back to Home</a>
    `;
}
