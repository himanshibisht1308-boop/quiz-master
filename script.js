let quizData = [
  {
    question: "What is the full form of JS?",
    options: ["java script", "script js", "cascaing style sheet", "hyper language"],
    correctIndex: 0
  },
  {
    question: "What are the symbols used for single-line comments?",
    options: ["**", "&&", "==", "//"],
    correctIndex: 3
  },
  {
    question: "Which method is used to print output in the browser console?",
    options: ["print()", "console.log", "prompt()", "alert()"],
    correctIndex: 1
  },
  {
    question: "Which keyword is used to declare a variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    correctIndex: 2
  },
  {
    question: "What is the full form of DOM?",
    options: ["document object model", "objectmodel", "window object", "document"],
    correctIndex: 0
  }
];

let currentQuestion = 0;
let score = 0;

let startBtn = document.querySelector("#startBtn");
let quizBox = document.querySelector("#quiz");
let questionEl = document.querySelector("#question");
let optionBtns = document.querySelectorAll(".option");
let resultEl = document.querySelector("#result");
let restartBtn = document.querySelector("#restartBtn");

if (startBtn) {
  startBtn.addEventListener("click", function () {
    window.location.href = "quiz.html";
  });
}

function loadQuestion() {
  let data = quizData[currentQuestion];
  questionEl.innerText = data.question;

  optionBtns.forEach(function (btn, index) {
    btn.innerText = data.options[index];
  });
}

function checkAnswer(index) {
  if (index === quizData[currentQuestion].correctIndex) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    localStorage.setItem("score", score);
    window.location.href = "result.html";
  }
}

if (quizBox) {
  loadQuestion();
}

optionBtns.forEach(function (btn, index) {
  btn.addEventListener("click", function () {
    checkAnswer(index);
  });
});

if (resultEl) {
  let finalScore = localStorage.getItem("score");
  resultEl.innerText = "You got " + finalScore + " out of " + quizData.length + " correct!";
}

if (restartBtn) {
  restartBtn.addEventListener("click", function () {
    localStorage.clear();
    window.location.href = "index.html";
  });
}
