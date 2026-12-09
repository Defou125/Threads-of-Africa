const TOTAL = 5;      // questions in a round
let order = [];       // the fabrics for this round, shuffled
let index = 0;        // which question we are on
let score = 0;
let answered = false;

// Return a shuffled copy of a list
function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

// Start a new round
function startRound() {
  order = shuffle(FABRICS).slice(0, TOTAL);
  index = 0;
  score = 0;
  document.getElementById("quizArea").classList.remove("d-none");
  document.getElementById("endArea").classList.add("d-none");
  showQuestion();
}

// Show the current question with four answer buttons
function showQuestion() {
  answered = false;
  const correct = order[index];

  document.getElementById("counter").textContent = "Question " + (index + 1) + " of " + TOTAL;
  document.getElementById("score").textContent = "Score: " + score;
  document.getElementById("quizImg").src = correct.image;
  document.getElementById("feedback").innerHTML = "";
  document.getElementById("nextBtn").classList.add("d-none");

  // The right answer plus three wrong ones, in a random order
  const wrong = shuffle(FABRICS.filter(function (f) { return f.id !== correct.id; })).slice(0, 3);
  const options = shuffle([correct].concat(wrong));

  const box = document.getElementById("answers");
  box.innerHTML = "";
  options.forEach(function (option) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-outline-dark btn-lg text-start";
    button.textContent = option.name;
    button.addEventListener("click", function () { choose(button, option, correct); });
    box.appendChild(button);
  });
}

// Check the answer and give instant feedback
function choose(button, picked, correct) {
  if (answered) return;
  answered = true;

  document.querySelectorAll("#answers button").forEach(function (b) {
    b.disabled = true;
    if (b.textContent === correct.name) b.className = "btn btn-success btn-lg text-start";
  });

  const feedback = document.getElementById("feedback");
  if (picked.id === correct.id) {
    score++;
    feedback.innerHTML = '<div class="alert alert-success mb-0"><strong>Correct!</strong> ' + correct.made + '</div>';
  } else {
    button.className = "btn btn-danger btn-lg text-start";
    feedback.innerHTML = '<div class="alert alert-danger mb-0"><strong>Not quite.</strong> This is ' + correct.name + '. ' + correct.made + '</div>';
  }

  document.getElementById("score").textContent = "Score: " + score;
  const next = document.getElementById("nextBtn");
  next.textContent = index === TOTAL - 1 ? "See my score" : "Next question";
  next.classList.remove("d-none");
}

// Move on, or show the final score after the last question
document.getElementById("nextBtn").addEventListener("click", function () {
  index++;
  if (index < TOTAL) {
    showQuestion();
  } else {
    document.getElementById("quizArea").classList.add("d-none");
    document.getElementById("endArea").classList.remove("d-none");
    document.getElementById("finalScore").textContent = "You scored " + score + " out of " + TOTAL;
  }
});

document.getElementById("againBtn").addEventListener("click", startRound);

startRound();