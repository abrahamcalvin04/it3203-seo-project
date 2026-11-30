// quiz.js - it 3203 interactive quiz timer, grading, and reset logic

// 10 minute timer in seconds (10 * 60 = 600)
var totalSeconds = 600;
var timerVar = null;
var isSubmitted = false;

// bind event listeners once the dom finishes loading
document.addEventListener("DOMContentLoaded", function() {
    startTimer();

    var submitButton = document.getElementById("submitBtn");
    if (submitButton) {
        submitButton.addEventListener("click", function() {
            if (!isSubmitted) {
                gradeQuiz();
            }
        });
    }

    var resetButton = document.getElementById("resetBtn");
    if (resetButton) {
        resetButton.addEventListener("click", function() {
            resetAll();
        });
    }
});

// countdown timer function
function startTimer() {
    if (timerVar !== null) {
        clearInterval(timerVar);
    }

    timerVar = setInterval(function() {
        if (totalSeconds <= 0) {
            clearInterval(timerVar);
            var timerEl = document.getElementById("timer");
            if (timerEl) {
                timerEl.textContent = "00:00";
            }
            alert("10 minutes is up! Submitting your answers now.");
            gradeQuiz();
            return;
        }

        totalSeconds--;

        var mins = Math.floor(totalSeconds / 60);
        var secs = totalSeconds % 60;

        // format with leading zeros
        var displayMins = mins < 10 ? "0" + mins : mins;
        var displaySecs = secs < 10 ? "0" + secs : secs;

        var timerEl = document.getElementById("timer");
        if (timerEl) {
            timerEl.textContent = displayMins + ":" + displaySecs;
        }
    }, 1000);
}

// escape user-typed strings before inserting into html
function escapeHTML(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// helper to disable or enable all form inputs
function setInputsDisabled(status) {
    var inputs = document.getElementById("quizForm").getElementsByTagName("input");
    for (var i = 0; i < inputs.length; i++) {
        inputs[i].disabled = status;
    }
}

// helper to get checked values from a group of checkboxes
function getCheckedValues(name) {
    var checked = [];
    var boxes = document.getElementsByName(name);
    for (var i = 0; i < boxes.length; i++) {
        if (boxes[i].checked) {
            checked.push(boxes[i].value);
        }
    }
    return checked;
}

// helper to compare two arrays regardless of selection order
function arraysEqual(a, b) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) {
        if (b.indexOf(a[i]) === -1) return false;
    }
    return true;
}

// calculate score and display feedback
function gradeQuiz() {
    isSubmitted = true;
    clearInterval(timerVar);

    // lock inputs after submission
    setInputsDisabled(true);

    // calculate elapsed time
    var timeSpent = 600 - totalSeconds;
    var spentMins = Math.floor(timeSpent / 60);
    var spentSecs = timeSpent % 60;
    var timeString = spentMins + " minute(s) and " + spentSecs + " second(s)";

    var score = 0;
    var detailsHTML = "";

    // Question 1: Fill in blank (SERP)
    var q1Field = document.getElementById("q1");
    var q1Raw = q1Field ? q1Field.value.trim() : "";
    var q1Val = q1Raw.toLowerCase();
    if (q1Val === "search engine results page" || q1Val === "search engine results pages" || q1Val === "search engine result page") {
        score++;
        detailsHTML += "<p style='color: green;'><strong>Question 1:</strong> Correct! (+1)</p>";
    } else {
        detailsHTML += "<p style='color: red;'><strong>Question 1:</strong> Incorrect (0) - You wrote: '" + escapeHTML(q1Raw || "blank") + "'. Correct answer: Search Engine Results Page</p>";
    }

    // Question 2: Fill in blank (Organic Search)
    var q2Field = document.getElementById("q2");
    var q2Raw = q2Field ? q2Field.value.trim() : "";
    var q2Val = q2Raw.toLowerCase();
    if (q2Val === "organic search" || q2Val === "organic" || q2Val === "organic searches") {
        score++;
        detailsHTML += "<p style='color: green;'><strong>Question 2:</strong> Correct! (+1)</p>";
    } else {
        detailsHTML += "<p style='color: red;'><strong>Question 2:</strong> Incorrect (0) - You wrote: '" + escapeHTML(q2Raw || "blank") + "'. Correct answer: Organic Search</p>";
    }

    // Question 3: Radio (head)
    var q3Choice = document.querySelector('input[name="q3"]:checked');
    var q3Val = q3Choice ? q3Choice.value : "None";
    if (q3Val === "head") {
        score++;
        detailsHTML += "<p style='color: green;'><strong>Question 3:</strong> Correct! (+1)</p>";
    } else {
        detailsHTML += "<p style='color: red;'><strong>Question 3:</strong> Incorrect (0) - Selected: " + escapeHTML(q3Val) + ". Correct answer: In the HTML &lt;head&gt;</p>";
    }

    // Question 4: Radio (investigational)
    var q4Choice = document.querySelector('input[name="q4"]:checked');
    var q4Val = q4Choice ? q4Choice.value : "None";
    if (q4Val === "investigational") {
        score++;
        detailsHTML += "<p style='color: green;'><strong>Question 4:</strong> Correct! (+1)</p>";
    } else {
        detailsHTML += "<p style='color: red;'><strong>Question 4:</strong> Incorrect (0) - Selected: " + escapeHTML(q4Val) + ". Correct answer: Investigational</p>";
    }

    // Question 5: Radio (inp)
    var q5Choice = document.querySelector('input[name="q5"]:checked');
    var q5Val = q5Choice ? q5Choice.value : "None";
    if (q5Val === "inp") {
        score++;
        detailsHTML += "<p style='color: green;'><strong>Question 5:</strong> Correct! (+1)</p>";
    } else {
        detailsHTML += "<p style='color: red;'><strong>Question 5:</strong> Incorrect (0) - Selected: " + escapeHTML(q5Val) + ". Correct answer: Interaction to Next Paint (INP)</p>";
    }

    // Question 6: Checkboxes (discovery, crawling, rendering, indexing)
    var q6Ans = getCheckedValues("q6");
    var q6Correct = ["discovery", "crawling", "rendering", "indexing"];
    if (arraysEqual(q6Ans, q6Correct)) {
        score++;
        detailsHTML += "<p style='color: green;'><strong>Question 6:</strong> Correct! (+1)</p>";
    } else {
        detailsHTML += "<p style='color: red;'><strong>Question 6:</strong> Incorrect (0) - Correct choices: Discovery, Crawling, Rendering, and Indexing</p>";
    }

    // Question 7: Checkboxes (nodes, edges, depth)
    var q7Ans = getCheckedValues("q7");
    var q7Correct = ["nodes", "edges", "depth"];
    if (arraysEqual(q7Ans, q7Correct)) {
        score++;
        detailsHTML += "<p style='color: green;'><strong>Question 7:</strong> Correct! (+1)</p>";
    } else {
        detailsHTML += "<p style='color: red;'><strong>Question 7:</strong> Incorrect (0) - Correct choices: Views webpages as nodes, Views hyperlinks as edges, and Internal linking minimizes click depth</p>";
    }

    // Question 8: Checkboxes (dimensions, splitting, deferring)
    var q8Ans = getCheckedValues("q8");
    var q8Correct = ["dimensions", "splitting", "deferring"];
    if (arraysEqual(q8Ans, q8Correct)) {
        score++;
        detailsHTML += "<p style='color: green;'><strong>Question 8:</strong> Correct! (+1)</p>";
    } else {
        detailsHTML += "<p style='color: red;'><strong>Question 8:</strong> Incorrect (0) - Correct choices: Declaring dimensions for CLS, Splitting JS tasks for INP, and Deferring non-essential scripts</p>";
    }

    // Question 9: Checkboxes (error404, redirect, filters)
    var q9Ans = getCheckedValues("q9");
    var q9Correct = ["error404", "redirect", "filters"];
    if (arraysEqual(q9Ans, q9Correct)) {
        score++;
        detailsHTML += "<p style='color: green;'><strong>Question 9:</strong> Correct! (+1)</p>";
    } else {
        detailsHTML += "<p style='color: red;'><strong>Question 9:</strong> Incorrect (0) - Correct choices: Leaving a sold VDP as a 404 wastes link equity, 301 redirects keep buyers on the site, and unique filter URLs exhaust crawl budget</p>";
    }

    // Question 10: Checkboxes (json, unstructured, knowledge)
    var q10Ans = getCheckedValues("q10");
    var q10Correct = ["json", "unstructured", "knowledge"];
    if (arraysEqual(q10Ans, q10Correct)) {
        score++;
        detailsHTML += "<p style='color: green;'><strong>Question 10:</strong> Correct! (+1)</p>";
    } else {
        detailsHTML += "<p style='color: red;'><strong>Question 10:</strong> Incorrect (0) - Correct choices: Injects JSON-LD into head, Car schema turns unstructured pages into explicit attributes, and Feeds knowledge graphs</p>";
    }

    // pass/fail threshold (70% or 7/10)
    var passed = score >= 7;
    var statusColor = passed ? "green" : "red";
    var passText = passed ? "PASSED" : "FAILED (Needs Review)";

    var summaryHTML = "<p><strong>Overall Result: </strong><span style='color: " + statusColor + "; font-size: 1.2em; font-weight: bold;'>" + passText + "</span></p>" +
                      "<p><strong>Total Score: </strong>" + score + " / 10 (" + (score * 10) + "%)</p>" +
                      "<p><strong>Time Taken: </strong>" + timeString + "</p>";

    document.getElementById("summary").innerHTML = summaryHTML;
    document.getElementById("details").innerHTML = detailsHTML;

    // show results box and scroll smoothly
    var resultsBox = document.getElementById("results");
    if (resultsBox) {
        resultsBox.style.display = "block";
        resultsBox.scrollIntoView({ behavior: "smooth" });
    }
}

// reset quiz form, results, and timer
function resetAll() {
    var form = document.getElementById("quizForm");
    if (form) {
        form.reset();
    }

    setInputsDisabled(false);

    var resultsBox = document.getElementById("results");
    if (resultsBox) {
        resultsBox.style.display = "none";
    }
    document.getElementById("summary").innerHTML = "";
    document.getElementById("details").innerHTML = "";

    totalSeconds = 600;
    isSubmitted = false;
    var timerEl = document.getElementById("timer");
    if (timerEl) {
        timerEl.textContent = "10:00";
    }

    startTimer();
    window.scrollTo({ top: 0, behavior: "smooth" });
}
