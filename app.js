// const word = [
//     "abandon", "beacon", "candy", "dove", "eagle", "flame", "grape", "happy", "ice", "jungle",
//     "kingdom", "lunar", "mango", "noble", "ocean", "petal", "quest", "river", "shadow", "train",
//     "umbrella", "vivid", "whale", "basket", "yellow", "zebra", "angel", "brave", "crane", "dusk",
//     "enigma", "frost", "glow", "honey", "index", "juice", "knight", "lunar", "magic", "night",
//     "oasis", "pearl", "quill", "rose", "scent", "tiger", "unity", "vortex", "wind", "xray",
//     "yogurt", "zoned", "atlas", "bliss", "cider", "dawn", "epoch", "flame", "gauge", "heaven",
//     "irony", "jolly", "koala", "lamb", "mint", "neon", "opal", "plum", "quartz", "ruby",
//     "sunset", "tango", "urban", "vogue", "wave", "xerox", "yearn", "zephyr", "aqua", "bold",
//     "crisp", "dove", "edge", "forge", "grace", "hush", "ink", "jade", "kite", "leaf",
//     "mist", "navy", "oak", "pale", "quilted", "rare", "stone", "tone", "urban", "vibes",
//     "wisp", "yacht", "zeal", "arc", "blaze", "core", "dust", "echo", "flint", "gaze",
//     "halo", "iron", "june", "kale", "lime", "moss", "nest", "ore", "peach", "quail",
//     "ridge", "snow", "tide", "use", "vow", "window", "xmas", "yoga", "zoo", "amber",
//     "breeze", "clover", "drift", "enjoy", "flame", "grin", "hatch", "icicle", "jazz", "knack",
//     "latch", "mocha", "nail", "open", "pale", "quiz", "rust", "sail", "tide", "ugly",
//     "vowed", "wool", "xenon", "yawned", "zone", "awe", "belt", "charm", "dome", "elixir",
//     "fawn", "gala", "hop", "inc", "june", "knot", "lump", "moon", "noon", "opal",
//     "pier", "quiver", "ride", "stare", "twin", "unit", "vase", "wax", "yolk", "zoom",
//     "arrow", "brick", "cloud", "dune", "eagle", "frost", "grip", "haze", "ignite", "jacket",
//     "lure", "mesh", "nest", "ogre", "puff", "quilt", "rave", "swoop", "track", "urge",
//     "view", "windy", "yell", "zen", "bolt", "clip", "deep", "echo", "flare", "gaze",
//     "heron", "iris", "jolt", "key", "lily", "mint", "nook", "olive", "plow", "quill",
//     "rust", "sage", "tick", "uniform", "vibe", "whip", "yarn", "zoomed", "art", "blow",
//     "core", "dove", "eagle", "foam", "gloom", "hand", "ice", "joke", "knee", "loaf",
//     "melt", "note", "open", "pale", "quill", "roar", "slug", "tear", "urge", "blank",
//     "wait", "yawn", "zinc"
// ];

// const textContainer = document.getElementById("text-container");
// const timerElement = document.getElementById("timer");
// const tryAgainButton = document.getElementById("try-again");
// const finalScoreElement = document.getElementById("final-score");

// let totalTyped = "";
// let currentCharIndex = 0;
// let error = 0;
// let longText = generateLongText();
// let timeLeft = 60;
// let timeInterval;
// let typingStarted = false;

// // Shuffle array
// function shuffleArray(array) {
//     for (let i = array.length - 1; i > 0; i--) {
//         const j = Math.floor(Math.random() * (i + 1));
//         [array[i], array[j]] = [array[j], array[i]];
//     }
//     return array;
// }

// // Generate long text
// function generateLongText() {
//     const shuffled = shuffleArray([...word]);
//     return shuffled.join(" ");
// }

// function startTimer() {
//     if (!typingStarted) {
//         typingStarted = true;
//         timeInterval = setInterval(() => {
//             timeLeft--;
//             timerElement.textContent = `Time left: ${timeLeft}s`;

//             if (timeLeft <= 0) {
//                 clearInterval(timeInterval);
//                 endTest();
//             }
//         }, 1000);
//     }
// }

// function endTest() {
//     timerElement.textContent = "Time's up!";
//     finalScoreElement.textContent = `Final WPM: ${calculateWPM()}`;
//     textContainer.style.display = "none";
//     tryAgainButton.style.display = "block";
// }

// function calculateWPM() {
//     const wordsTyped = totalTyped.trim().split(/\s+/).length;
//     const adjustedWPM = Math.max(wordsTyped - error, 0);
//     return adjustedWPM;
// }

// // Typing logic
// document.addEventListener("keydown", (e) => {
//     startTimer();

//     if (e.key === "Backspace") {
//         if (totalTyped.length > 0) {
//             currentCharIndex = Math.max(currentCharIndex - 1, 0);
//             totalTyped = totalTyped.slice(0, -1);
//         }
//     } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
//         totalTyped += e.key;
//         currentCharIndex++;
//     }

//     const textArray = longText.split("");

//     textContainer.innerHTML = "";
//     error = 0;

//     for (let i = 0; i < textArray.length; i++) {
//         const span = document.createElement("span");

//         if (i < totalTyped.length) {
//             if (totalTyped[i] === textArray[i]) {
//                 span.classList.add("correct");
//             } else {
//                 span.classList.add("error");
//                 error++;
//             }
//         }

//         span.textContent = textArray[i];
//         textContainer.appendChild(span);
//     }

//     if (totalTyped.length >= 20) {
//         const scrollAmount = (totalTyped.length - 20) * 14;
//         textContainer.scrollLeft = scrollAmount;
//     }
// });

// // Reset test
// function resetTest() {
//     clearInterval(timeInterval);
//     timeLeft = 60;
//     timerElement.textContent = `Time left: ${timeLeft}s`;
//     finalScoreElement.textContent = "";
//     textContainer.style.display = "block";
//     tryAgainButton.style.display = "none";
//     totalTyped = "";
//     typingStarted = false;
//     currentCharIndex = 0;
//     error = 0;
//     textContainer.scrollLeft = 0;
//     longText = generateLongText();
//     init();
// }

// tryAgainButton.addEventListener("click", resetTest);

// // Device check
// function isMobileDevice() {
//     return /mobi|android/i.test(navigator.userAgent) || window.innerWidth < 800;
// }

// function showMobileMessage() {
//     textContainer.textContent = "This typing test is not available on mobile.";
// }

// function init() {
//     if (isMobileDevice()) {
//         showMobileMessage();
//     } else {
//         textContainer.innerText = longText;
//         timerElement.textContent = `Time left: ${timeLeft}s`;
//     }
// }

// // Start
// init();






const wordsArray = [
    "abandon", "beacon", "candy", "dove", "eagle", "flame", "grape", "happy", "ice", "jungle",
    "kingdom", "lunar", "mango", "noble", "ocean", "petal", "quest", "river", "shadow", "train",
    "umbrella", "vivid", "whale", "basket", "yellow", "zebra", "angel", "brave", "crane", "dusk",
    "enigma", "frost", "glow", "honey", "index", "juice", "knight", "magic", "night",
    "oasis", "pearl", "quill", "rose", "scent", "tiger", "unity", "vortex", "wind", "xray",
    "yogurt", "zoned", "atlas", "bliss", "cider", "dawn", "epoch", "gauge", "heaven",
    "irony", "jolly", "koala", "lamb", "mint", "neon", "opal", "plum", "quartz", "ruby",
    "sunset", "tango", "urban", "vogue", "wave", "xerox", "yearn", "zephyr"
];

const textContainer = document.getElementById("text-container");
const timerElement = document.getElementById("timer");
const tryAgainButton = document.getElementById("try-again");
const finalScoreElement = document.getElementById("final-score");

let longText = "";
let currentCharIndex = 0;
let errors = 0;
let timeLeft = 60;
let timer = null;
let typingStarted = false;

// 1. Setup the Game
function init() {
    // Reset variables
    currentCharIndex = 0;
    errors = 0;
    timeLeft = 60;
    typingStarted = false;
    textContainer.style.display = "flex";
    tryAgainButton.style.display = "none";
    finalScoreElement.textContent = "";
    timerElement.textContent = `Time left: ${timeLeft}s`;
    
    // Generate and Shuffle Text
    const shuffled = [...wordsArray].sort(() => Math.random() - 0.5);
    longText = shuffled.join(" ");
    
    // Create SPANs for every character
    textContainer.innerHTML = "";
    longText.split("").forEach(char => {
        const span = document.createElement("span");
        span.textContent = char;
        textContainer.appendChild(span);
    });
    textContainer.scrollLeft = 0;
}

// 2. Start Timer
function startTimer() {
    if (typingStarted) return;
    typingStarted = true;
    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = `Time left: ${timeLeft}s`;
        if (timeLeft <= 0) endGame();
    }, 1000);
}

// 3. End Game
function endGame() {
    clearInterval(timer);
    const wpm = Math.max(0, Math.round((currentCharIndex / 5) - errors));
    finalScoreElement.textContent = `WPM: ${wpm} | Errors: ${errors}`;
    textContainer.style.display = "none";
    tryAgainButton.style.display = "block";
}

// 4. Handle Typing
document.addEventListener("keydown", (e) => {
    // Ignore function keys like F5, CapsLock, etc.
    if (e.key === "Shift" || e.key === "Alt" || e.key === "Control" || timeLeft <= 0) return;

    startTimer();

    const spans = textContainer.querySelectorAll("span");

    if (e.key === "Backspace") {
        if (currentCharIndex > 0) {
            currentCharIndex--;
            spans[currentCharIndex].classList.remove("correct", "error");
        }
    } 
    // Check if it's a single character (letter, space, punctuation)
    else if (e.key.length === 1) {
        const expectedChar = longText[currentCharIndex];

        if (e.key === expectedChar) {
            spans[currentCharIndex].classList.add("correct");
        } else {
            spans[currentCharIndex].classList.add("error");
            errors++;
        }
        
        currentCharIndex++;

        // Auto-scroll the container as we type
        if (currentCharIndex > 5) {
            const charWidth = spans[0].offsetWidth;
            textContainer.scrollLeft = (currentCharIndex - 5) * charWidth;
        }
    }
    
    // If user reaches the end of the text
    if (currentCharIndex >= longText.length) {
        endGame();
    }
});

tryAgainButton.addEventListener("click", init);

// Start on load
init();