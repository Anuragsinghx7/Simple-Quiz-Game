//DOM elemets
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-button");
const questionText = document.getElementById("question-text");
const answerSection = document.getElementById("answer-section");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-button");
const progressBar = document.getElementById("progress");

//question bank
const questions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "Paris", correct: true },
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Madrid", correct: false },
    ],
  },

  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Venus", correct: false },
    ],
  },

  {
    question: "Who wrote the national anthem of India?",
    answers: [
      { text: "Rabindranath Tagore", correct: true },
      { text: "Bankim Chandra Chatterjee", correct: false },
      { text: "Sarojini Naidu", correct: false },
      { text: "Subhas Chandra Bose", correct: false },
    ],
  },

  {
    question: "Which is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
      { text: "Arctic Ocean", correct: false },
    ],
  },

  {
    question: "How many continents are there on Earth?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false },
    ],
  },
];
//define some variables
let currentQuestionIndex;
let score;
let answerDisabled = false;

totalQuestionsSpan.textContent = questions.length;
maxScoreSpan.textContent = questions.length;
//event Listners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  //reset state
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = score;
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  addQuestion();
}
function addQuestion() {
  answerDisabled = false;
  const currentQuestion = questions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressLevel = (currentQuestionIndex / questions.length) * 100;
  progressBar.style.width = progressLevel + "%";
  questionText.textContent = currentQuestion.question;

  //creating answers
  answerSection.innerHTML = "";
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-button");
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answerSection.appendChild(button);
  });
}
function selectAnswer(event) {
  if (answerDisabled) return;
  answerDisabled = true;
  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";
  Array.from(answerSection.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("wrong");
    }
  });
  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      addQuestion();
    } else {
      quizScreen.classList.remove("active");
      resultScreen.classList.add("active");
      reviewresult();
    }
  }, 1000);
}
function reviewresult() {
  finalScoreSpan.textContent = score;
  const percent = (finalScoreSpan.textContent / maxScoreSpan.textContent) * 100;
  percent == 100
    ? (resultMessage.textContent = "Perfect")
    : percent >= 80
      ? (resultMessage.textContent = "Excellent")
      : percent >= 50
        ? (resultMessage.textContent = "You did Good")
        : (resultMessage.textContent = "Can do Better");
}
function restartQuiz() {
  resultScreen.classList.remove("active");
  startQuiz();
}
