const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyperlinks Text Management Language",
            "High Tech Modern Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        answer: 1
    },
    {
        question: "Which is not a JavaScript framework?",
        options: ["React", "Angular", "Vue", "Django"],
        answer: 3
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "/* */", "#", "<!-- -->"],
        answer: 0
    },
    {
        question: "Which HTML tag is used to include JavaScript?",
        options: ["&lt;script&gt;", "&lt;js&gt;", "&lt;javascript&gt;", "&lt;code&gt;"],
        answer: 0
    }
];

const questionContainer = document.getElementById("questionContainer");
const quizForm = document.getElementById("quizForm");
const result = document.getElementById("result");
const timerDisplay = document.getElementById("time");
const progressBar = document.getElementById("progress");

function loadQuestions() {
    quizData.forEach((q, index) => {
        const div = document.createElement("div");
        div.classList.add("question");

        let optionsHTML = "";

        q.options.forEach((option, i) => {
            optionsHTML += `
                <label>
                    <input type="radio" name="question${index}" value="${i}">
                    <span>${option}</span>
                </label>
            `;
        });

        div.innerHTML = `
            <p>${index + 1}. ${q.question}</p>
            ${optionsHTML}
        `;

        questionContainer.appendChild(div);
    });
}

loadQuestions();

let timeLeft = 60;

const countdown = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
        clearInterval(countdown);
        quizForm.dispatchEvent(new Event("submit"));
    }
}, 1000);

quizForm.addEventListener("submit", function(e) {
    e.preventDefault();
    clearInterval(countdown);

    let score = 0;

    quizData.forEach((q, index) => {
        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        if (selected && parseInt(selected.value) === q.answer) {
            score++;
        }
    });

    const percentage = ((score / quizData.length) * 100).toFixed(0);

    let message;

    if (percentage == 100) {
        message = "Excellent Performance!";
    } else if (percentage >= 60) {
        message = "Good Job!";
    } else {
        message = "Keep Practicing!";
    }

    result.innerHTML = `
        You scored ${score} out of ${quizData.length} <br>
        Percentage: ${percentage}% <br>
        ${message}
    `;

    progressBar.style.width = "100%";

    document.querySelectorAll("input").forEach(input => {
        input.disabled = true;
    });
});