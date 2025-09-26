const quotes = [
  "Practice makes perfect.",
  "Typing is a skill you can learn.",
  "Speed and accuracy matter.",
  "The quick brown fox jumps over the lazy dog.",
  "JavaScript is fun and powerful.",
];

const quoteDisplay = document.getElementById("quote");
const inputBox = document.getElementById("input-box");
const startBtn = document.getElementById("start-btn");
const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");

let timer;
let startTime;

startBtn.addEventListener("click", startTest);

function startTest() {
  // Reset everything for a new test
  inputBox.value = "";
  inputBox.disabled = false;
  inputBox.focus();
  
  // Reset button text in case it was "Restart"
  startBtn.innerText = "Start Test";
  
  // Pick a random quote
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteDisplay.innerText = randomQuote;
  
  // Disable the start button and reset stats
  startBtn.disabled = true;
  wpmDisplay.innerText = "0";
  timeDisplay.innerText = "0";

  // Start the timer
  startTime = new Date().getTime();
  timer = setInterval(updateTime, 1000);

  // Add the input event listener
  inputBox.addEventListener("input", checkMatch);
}

function updateTime() {
  const elapsedTime = Math.floor((new Date().getTime() - startTime) / 1000);
  timeDisplay.innerText = elapsedTime;
}

function checkMatch() {
  const enteredText = inputBox.value.trim();
  // Use .trim() to ensure both strings are compared without extra spaces
  const quoteText = quoteDisplay.innerText.trim();

  // If the entered text matches the full quote, the test is over
  if (enteredText === quoteText) {
    // Stop the timer
    clearInterval(timer);

    // Calculate and display WPM
    const totalTime = (new Date().getTime() - startTime) / 1000;
    const wordCount = quoteText.split(" ").length;
    const wpm = Math.round((wordCount / totalTime) * 60);
    wpmDisplay.innerText = wpm;
    
    // End the test
    inputBox.disabled = true;
    startBtn.disabled = false;
    startBtn.innerText = "Restart";

    // Remove the input listener to prevent it from running after the test is done
    inputBox.removeEventListener("input", checkMatch);
  }
}