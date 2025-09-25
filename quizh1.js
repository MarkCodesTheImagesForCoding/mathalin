var questions = ["What number is this? (2)", "What number is this? (7)", "What number is this? (3)"];
var answers = [["seven", "two", "nine", "ten"], ["seven", "six", "nine", "ten"], ["three", "four", "five", "six"]];
var correctAnswers = ["two", "seven", "three"];
const h1forr1 = document.getElementById("h1forr1");
const opt1 = document.getElementById("opt1");
const opt2 = document.getElementById("opt2");
const opt3 = document.getElementById("opt3");
const opt4 = document.getElementById("opt4");
const info = document.getElementById("info");
var pts = 0
var currentQuestion = 0;
function alertu(param) {
    info.innerHTML = param;
}
function activatequestion() {
    if (!(currentQuestion >= questions.length)) {
        h1forr1.textContent = questions[currentQuestion];
        opt1.textContent = answers[currentQuestion][0];
        opt2.textContent = answers[currentQuestion][1];
        opt3.textContent = answers[currentQuestion][2];
        opt4.textContent = answers[currentQuestion][3];
    } else {
        opt1.style.display = "none"
        opt2.style.display = "none"
        opt3.style.display = "none"
        opt4.style.display = "none"
        h1forr1.textContent = "Quiz Complete! Correct: " + pts + " out of " + questions.length
    }
}
activatequestion()
opt1.addEventListener("click", function() {
    if (opt1.textContent === correctAnswers[currentQuestion]) {
        alertu("Correct answer! You earned 1 point.");
        currentQuestion++;
        pts++;
        activatequestion();
    } else {
        alertu("Incorrect answer! No pts awarded for previous question.");
        currentQuestion++;
        activatequestion();
    }
})
opt2.addEventListener("click", function() {
    if (opt2.textContent === correctAnswers[currentQuestion]) {
        alertu("Correct answer! You earned 1 point.");
        currentQuestion++;
        activatequestion();
        pts++
    } else {
        alertu("Incorrect answer! No pts awarded for previous question.");
        currentQuestion++;
        activatequestion();
    }
})
opt3.addEventListener("click", function() {
    if (opt3.textContent === correctAnswers[currentQuestion]) {
        alertu("Correct answer! You earned 1 point.");
        currentQuestion++;
        activatequestion();
        pts++
    } else {
        alertu("Incorrect answer! No pts awarded for previous question.");
        currentQuestion++;
        activatequestion();
    }
})
opt4.addEventListener("click", function() {
    if (opt4.textContent === correctAnswers[currentQuestion]) {
        alertu("Correct answer! You earned 1 point.");
        currentQuestion++;
        pts++
        activatequestion();
    } else {
        alertu("Incorrect answer! No pts awarded for previous question.");
        currentQuestion++;
        activatequestion();
    }
})