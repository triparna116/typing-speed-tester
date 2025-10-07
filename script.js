const paragraphs = [
    "JavaScript is fun and powerful.",
    "Typing tests help improve speed and accuracy.",
    "Practice regularly to increase your typing skills and confidence.",
    "Accuracy matters more than speed when you are learning to type efficiently.",
    "Consistent practice leads to significant improvement in your typing performance."
];

const textDisplay = document.getElementById("text-display");
const textInput = document.getElementById("text-input");
const startRestartBtn = document.getElementById("start-restart-btn"); // Changed to single button
const timerDisplay = document.getElementById("timer");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const resultBox = document.getElementById("results");
const paragraphSelector = document.getElementById("paragraph-selector"); // For multiple paragraphs

let startTime, timerInterval, timerRunning = false;
let originalText = ""; // Store the original paragraph text
let correctChars = 0, incorrectChars = 0, totalTypedChars = 0; // Added totalTypedChars

// Initialize the selector with paragraphs
function initParagraphSelector() {
    paragraphs.forEach((p, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = p.substring(0, 50) + "..."; // Show first 50 chars
        paragraphSelector.appendChild(option);
    });
}


// Load paragraph based on selection or random
function loadParagraph(index = null) {
    let selectedText;
    if (index !== null && paragraphs[index]) {
        selectedText = paragraphs[index];
    } else {
        const randomIndex = Math.floor(Math.random() * paragraphs.length);
        selectedText = paragraphs[randomIndex];
    }

    originalText = selectedText; // Store original text
    textDisplay.innerHTML = originalText.split('').map(char => `<span>${char}</span>`).join(''); // Wrap each char in span
    textInput.value = "";
    textInput.disabled = false;
    textInput.focus();
    resultBox.innerHTML = "";
    startRestartBtn.textContent = "Restart Test"; // Change button text
    resetStats();
}

// Reset stats
function resetStats() {
    clearInterval(timerInterval);
    timerRunning = false;
    timerDisplay.textContent = "Time: 0s";
    wpmDisplay.textContent = "WPM: 0";
    accuracyDisplay.textContent = "Accuracy: 0%";
    correctChars = 0;
    incorrectChars = 0;
    totalTypedChars = 0;
}

function startTimer() {
    startTime = new Date();
    timerRunning = true;
    timerInterval = setInterval(() => {
        const timeElapsed = Math.floor((new Date() - startTime) / 1000);
        timerDisplay.textContent = `Time: ${timeElapsed}s`;
    }, 1000);
}

// Handle typing input
textInput.addEventListener("input", () => {
    if (!timerRunning) startTimer();

    const inputText = textInput.value;
    const textChars = originalText.split('');
    totalTypedChars = inputText.length; // Update total typed characters

    correctChars = 0;
    incorrectChars = 0;

    let displayHTML = "";
    for (let i = 0; i < textChars.length; i++) {
        let charSpan = textDisplay.children[i]; // Get the specific span for this character
        if (!charSpan) continue; // Should not happen if textDisplay is correctly initialized

        if (inputText[i] === undefined) { // Not yet typed
            charSpan.style.color = "gray"; // Or default color
        } else if (inputText[i] === textChars[i]) { // Correctly typed
            charSpan.style.color = "lightgreen";
            correctChars++;
        } else { // Incorrectly typed
            charSpan.style.color = "red";
            incorrectChars++;
        }
    }

    // Handle extra characters typed by the user (beyond originalText length)
    if (inputText.length > originalText.length) {
        // You can add logic here to mark extra typed chars as incorrect,
        // or prevent typing beyond the original text.
        // For simplicity, we'll just count them as incorrect in totalTypedChars
        // and let accuracy calculation handle it.
        incorrectChars += (inputText.length - originalText.length);
    }
    
    // Ensure WPM and accuracy are updated in real-time if desired,
    // though typically done at endTest.
    // calculateWPMAndAccuracy(); // Optional real-time update

    if (inputText === originalText) {
        endTest();
    }
});

function calculateWPMAndAccuracy() {
    const timeElapsed = (new Date() - startTime) / 1000; // in seconds
    if (timeElapsed === 0) { // Avoid division by zero
        wpmDisplay.textContent = "WPM: 0";
        accuracyDisplay.textContent = "Accuracy: 0%";
        return;
    }

    const wordsTyped = correctChars / 5; // A common estimate for words
    const wpm = Math.round((wordsTyped / timeElapsed) * 60);

    let calculatedAccuracy = 0;
    if (totalTypedChars > 0) {
        // Accuracy based on actual typed characters vs correct ones
        calculatedAccuracy = Math.round((correctChars / totalTypedChars) * 100);
    } else if (correctChars > 0 && incorrectChars === 0) {
        calculatedAccuracy = 100; // If some correct chars typed and no incorrect ones
    }
    
    wpmDisplay.textContent = `WPM: ${wpm}`;
    accuracyDisplay.textContent = `Accuracy: ${calculatedAccuracy}%`;
}


function endTest() {
    clearInterval(timerInterval);
    timerRunning = false;
    textInput.disabled = true;

    calculateWPMAndAccuracy(); // Final calculation at the end

    const wpm = parseInt(wpmDisplay.textContent.replace('WPM: ', ''));
    const accuracy = parseInt(accuracyDisplay.textContent.replace('Accuracy: ', ''));

    resultBox.innerHTML = `
        <h3>✅ Test Completed!</h3>
        <p>WPM: ${wpm}</p>
        <p>Accuracy: ${accuracy}%</p>
        <p>Correct Characters: ${correctChars}</p>
        <p>Incorrect Characters: ${incorrectChars}</p>
        <button id="try-again-btn" style="padding: 10px 20px; margin-top: 10px; cursor: pointer; background-color: #007bff; color: white; border: none; border-radius: 5px;">Try Again</button>
    `;
    
    document.getElementById("try-again-btn").addEventListener("click", () => {
        loadParagraph(paragraphSelector.value); // Load selected paragraph again
        startRestartBtn.textContent = "Start Test"; // Reset button text
    });
}


// Event listeners
startRestartBtn.addEventListener("click", () => {
    loadParagraph(paragraphSelector.value); // Load selected paragraph
});

paragraphSelector.addEventListener("change", () => {
    // If test is not running, just load new paragraph immediately
    if (!timerRunning) {
        loadParagraph(paragraphSelector.value);
        startRestartBtn.textContent = "Start Test";
    } else {
        // If test is running, user might want to confirm before changing
        // For simplicity here, we'll just restart with the new selection.
        loadParagraph(paragraphSelector.value);
        startRestartBtn.textContent = "Restart Test";
    }
});


// Initial setup
initParagraphSelector();
loadParagraph(0); // Load the first paragraph initially
startRestartBtn.textContent = "Start Test"; // Initial button text