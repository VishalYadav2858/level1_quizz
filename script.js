
/* =========================================
   RAPIDFIRE - TIMED QUIZ GAME
========================================= */

// 1. QUIZ SETTINGS

const TOTAL_TIME = 15;
const REQUIRED_QUESTIONS = 12;

// 2. QUESTIONS ARRAY

const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which CSS property changes text color?",
        options: [
            "font-style",
            "text-color",
            "color",
            "background-color"
        ],
        answer: 2
    },
    {
        question: "Which keyword declares a block-scoped variable in JavaScript?",
        options: [
            "var",
            "let",
            "define",
            "dim"
        ],
        answer: 1
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: [
            "<!-- -->",
            "##",
            "//",
            "**"
        ],
        answer: 2
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        answer: 1
    },
    {
        question: "Which method selects an element by its ID?",
        options: [
            "document.querySelectorAll()",
            "document.getElementById()",
            "document.getElementsByClass()",
            "document.findId()"
        ],
        answer: 1
    },
    {
        question: "Which CSS layout system is designed for one-dimensional layouts?",
        options: [
            "Grid",
            "Float",
            "Flexbox",
            "Position"
        ],
        answer: 2
    },
    {
        question: "What does JSON stand for?",
        options: [
            "JavaScript Object Notation",
            "Java Source Open Network",
            "JavaScript Online Notation",
            "Java Object Naming"
        ],
        answer: 0
    },
    {
        question: "Which array method adds an item to the end?",
        options: [
            "pop()",
            "shift()",
            "push()",
            "unshift()"
        ],
        answer: 2
    },
    {
        question: "Which operator checks strict equality in JavaScript?",
        options: [
            "==",
            "===",
            "=",
            "!="
        ],
        answer: 1
    },
    {
        question: "Which HTML attribute provides alternative text for an image?",
        options: [
            "title",
            "src",
            "alt",
            "href"
        ],
        answer: 2
    },
    {
        question: "Which function runs code after a specified delay?",
        options: [
            "setInterval()",
            "setTimeout()",
            "delay()",
            "wait()"
        ],
        answer: 1
    }
];

// 3. GET HTML ELEMENTS

const introSection = document.getElementById("introSection");
const quizSection = document.getElementById("quizSection");
const resultsSection = document.getElementById("resultsSection");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const nextBtn = document.getElementById("nextBtn");

const questionCounter = document.getElementById("questionCounter");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");

const timeLeft = document.getElementById("timeLeft");
const timerFill = document.getElementById("timerFill");
const timer = document.getElementById("timer");

const progressText = document.getElementById("progressText");
const scoreText = document.getElementById("scoreText");
const answerFeedback = document.getElementById("answerFeedback");

const finalScore = document.getElementById("finalScore");
const scorePercentage = document.getElementById("scorePercentage");
const correctCount = document.getElementById("correctCount");
const wrongCount = document.getElementById("wrongCount");

const resultsIcon = document.getElementById("resultsIcon");
const resultsTitle = document.getElementById("resultsTitle");
const resultsDescription = document.getElementById("resultsDescription");
const highScoreMessage = document.getElementById("highScoreMessage");

const introBestScore = document.getElementById("introBestScore");
const currentYear = document.getElementById("currentYear");

// 4. QUIZ STATE VARIABLES

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let timeRemaining = TOTAL_TIME;

let timerInterval = null;
let hasAnswered = false;
let quizActive = false;

// 5. HIGH SCORE STORAGE

const HIGH_SCORE_KEY = "rapidFireHighScore";

function getHighScore() {
    return Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;
}

function updateHighScore() {
    const bestScore = getHighScore();

    if (score > bestScore) {
        localStorage.setItem(HIGH_SCORE_KEY, score);
        return true;
    }

    return false;
}

function displayHighScore() {
    introBestScore.textContent =
        `${getHighScore()} / ${REQUIRED_QUESTIONS}`;
}

// 6. SHUFFLE QUESTIONS

function shuffleQuestions(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[randomIndex]] =
            [shuffled[randomIndex], shuffled[i]];
    }

    return shuffled;
}

// 7. START QUIZ

function startQuiz() {
    clearInterval(timerInterval);

    shuffledQuestions = shuffleQuestions(questions);

    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    timeRemaining = TOTAL_TIME;
    hasAnswered = false;
    quizActive = true;

    introSection.hidden = true;
    resultsSection.hidden = true;
    quizSection.hidden = false;

    updateScore();
    showQuestion();
}

// 8. DISPLAY QUESTION

function showQuestion() {
    clearInterval(timerInterval);

    if (currentQuestionIndex >= shuffledQuestions.length) {
        endQuiz();
        return;
    }

    hasAnswered = false;
    timeRemaining = TOTAL_TIME;

    const currentQuestion =
        shuffledQuestions[currentQuestionIndex];

    questionCounter.textContent =
        `QUESTION ${currentQuestionIndex + 1} / ${REQUIRED_QUESTIONS}`;

    progressText.textContent =
        `Question ${currentQuestionIndex + 1} of ${REQUIRED_QUESTIONS}`;

    questionText.textContent = currentQuestion.question;

    answerFeedback.textContent = "";
    answerFeedback.className = "answer-feedback";

    nextBtn.disabled = true;

    optionsContainer.replaceChildren();

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "option-btn";

        const letter = document.createElement("span");
        letter.className = "option-letter";
        letter.textContent = String.fromCharCode(65 + index);

        const optionText = document.createElement("span");
        optionText.textContent = option;

        button.append(letter, optionText);

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsContainer.appendChild(button);
    });

    updateTimerDisplay();
    startTimer();
}

// 9. TIMER DISPLAY

function updateTimerDisplay() {
    timeLeft.textContent = timeRemaining;

    const percentage =
        (timeRemaining / TOTAL_TIME) * 100;

    timerFill.style.width = `${percentage}%`;

    if (timeRemaining <= 5) {
        timer.classList.add("timer-danger");
    } else {
        timer.classList.remove("timer-danger");
    }
}

// 10. START COUNTDOWN

function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        if (!quizActive || hasAnswered) {
            clearInterval(timerInterval);
            return;
        }

        timeRemaining--;

        updateTimerDisplay();

        if (timeRemaining <= 0) {
            handleTimeOut();
        }
    }, 1000);
}

// 11. HANDLE ANSWER SELECTION

function selectAnswer(selectedIndex) {
    if (!quizActive || hasAnswered) {
        return;
    }

    hasAnswered = true;
    clearInterval(timerInterval);

    const currentQuestion =
        shuffledQuestions[currentQuestionIndex];

    const correctIndex = currentQuestion.answer;

    const optionButtons =
        optionsContainer.querySelectorAll(".option-btn");

    optionButtons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && index !== correctIndex) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
        correctAnswers++;

        answerFeedback.textContent = "✓ Correct answer! Great job.";
        answerFeedback.classList.add("correct-text");
    } else {
        wrongAnswers++;

        answerFeedback.textContent =
            `✗ Incorrect! Correct answer: ${currentQuestion.options[correctIndex]}`;

        answerFeedback.classList.add("wrong-text");
    }

    updateScore();

    nextBtn.disabled = false;

    nextBtn.textContent =
        currentQuestionIndex === REQUIRED_QUESTIONS - 1
            ? "See Results →"
            : "Next Question →";
}

// 12. HANDLE TIMER EXPIRY

function handleTimeOut() {
    if (!quizActive || hasAnswered) {
        return;
    }

    hasAnswered = true;
    clearInterval(timerInterval);

    wrongAnswers++;

    const currentQuestion =
        shuffledQuestions[currentQuestionIndex];

    const correctIndex = currentQuestion.answer;

    const optionButtons =
        optionsContainer.querySelectorAll(".option-btn");

    optionButtons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
        }
    });

    answerFeedback.textContent =
        `⏰ Time's up! Correct answer: ${currentQuestion.options[correctIndex]}`;

    answerFeedback.classList.add("wrong-text");

    updateScore();

    nextBtn.disabled = false;

    nextBtn.textContent =
        currentQuestionIndex === REQUIRED_QUESTIONS - 1
            ? "See Results →"
            : "Next Question →";
}

// 13. UPDATE SCORE

function updateScore() {
    scoreText.textContent = `Score: ${score}`;
}

// 14. MOVE TO NEXT QUESTION

function nextQuestion() {
    if (!hasAnswered || !quizActive) {
        return;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex >= shuffledQuestions.length) {
        endQuiz();
    } else {
        showQuestion();
    }
}

// 15. END QUIZ AND SHOW RESULTS

function endQuiz() {
    clearInterval(timerInterval);

    quizActive = false;

    quizSection.hidden = true;
    introSection.hidden = true;
    resultsSection.hidden = false;

    const percentage =
        Math.round((score / REQUIRED_QUESTIONS) * 100);

    finalScore.textContent =
        `${score} / ${REQUIRED_QUESTIONS}`;

    scorePercentage.textContent = `${percentage}%`;

    correctCount.textContent = correctAnswers;
    wrongCount.textContent = wrongAnswers;

    if (percentage === 100) {
        resultsIcon.textContent = "🏆";
        resultsTitle.textContent = "Perfect Score!";
        resultsDescription.textContent =
            "Outstanding! You answered every question correctly.";
    } else if (percentage >= 75) {
        resultsIcon.textContent = "🎉";
        resultsTitle.textContent = "Excellent Work!";
        resultsDescription.textContent =
            "You have strong web development knowledge.";
    } else if (percentage >= 50) {
        resultsIcon.textContent = "👏";
        resultsTitle.textContent = "Good Effort!";
        resultsDescription.textContent =
            "You're getting there. Keep practicing!";
    } else {
        resultsIcon.textContent = "💪";
        resultsTitle.textContent = "Keep Learning!";
        resultsDescription.textContent =
            "Practice makes progress. Try again!";
    }

    const isNewRecord = updateHighScore();

    highScoreMessage.textContent = isNewRecord
        ? "🌟 New personal best! Your high score has been saved."
        : `🏆 Your best score: ${getHighScore()} / ${REQUIRED_QUESTIONS}`;

    displayHighScore();
}

// 16. RESTART QUIZ

function restartQuiz() {
    clearInterval(timerInterval);

    resultsSection.hidden = true;
    startQuiz();
}

// 17. EVENT LISTENERS

startBtn.addEventListener("click", startQuiz);

nextBtn.addEventListener("click", nextQuestion);

restartBtn.addEventListener("click", restartQuiz);

// 18. INITIAL PAGE SETUP

currentYear.textContent = new Date().getFullYear();

displayHighScore();

console.log("RapidFire quiz loaded successfully!");
