/**
 * CYBER SNAKE - Main Game Logic
 *
 * This script handles the game loop, snake movement, collision detection,
 * score tracking, levels rendering, and transitions between sub-screens leveraging LocalStorage.
 */

// --- DOM Elements ---
// HTML5 Canvas Context
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

// User Interface View Screens
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const gameOverScreen = document.getElementById("game-over-screen");
const leaderboardScreen = document.getElementById("leaderboard-screen");

// Action Buttons
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const viewLeaderboardBtn = document.getElementById("view-leaderboard-btn");
const backBtn = document.getElementById("back-btn");

// Text Displays
const currentScoreDisplay = document.getElementById("current-score");
const currentLevelDisplay = document.getElementById("current-level");
const finalScoreDisplay = document.getElementById("final-score");
const leaderboardList = document.getElementById("leaderboard-list");

// --- Game Constants & Variables ---
const gridSize = 20;                       // Size of each grid cell on the board in pixels
const tileCount = canvas.width / gridSize; // Quantity of tiles mapping linearly across dimensions

let snake = [];                            // Array hosting all distinct grid segments of the snake body
let food = {};                             // Object wrapping currently active food X & Y locations 
let dx = 0;                                // Active Movement Velocity across the X axis
let dy = -1;                               // Active Movement Velocity across the Y axis (Starts moving up)
let score = 0;                             // Tracks chronological score progression
let level = 1;                             // Monitors food eaten mapped loosely as player level
let speed = 120;                           // Rendering and physical engine looping latency length
let gameLoopInterval;                      // Handle referencing to root interval
let gameActive = false;                    // General toggle determining user-input ingestion

// Data structure identifier bridging LocalStorage calls
const STORAGE_KEY = "cyberSnakeLeaders";

/**
 * Bootstraps standard configuration states to instantiate a new gameplay session.
 * Wipes out prior state anomalies.
 */
function initGame() {
    // Reset snake coordinates to center board, length 1
    snake = [
        { x: Math.floor(tileCount / 2), y: Math.floor(tileCount / 2) }
    ];
    
    // Reset velocities (Moving UP as standard)
    dx = 0;
    dy = -1;
    
    // Start generic state blocks
    score = 0;
    level = 1;
    speed = 120; // Default execution latency rate (ms)
    
    currentScoreDisplay.textContent = score;
    currentLevelDisplay.textContent = level;
    
    // Create first objective target
    spawnFood();
    
    // Switch CSS classes enabling play view port
    showScreen(gameScreen);
    gameActive = true;
    
    // Reclaim loop processes 
    if (gameLoopInterval) clearInterval(gameLoopInterval);
    gameLoopInterval = setInterval(gameLoop, speed);
}

/**
 * Infinite clock looping logical updates with UI modifications mapping to device frame sequences.
 * Drives generic simulation progression.
 */
function gameLoop() {
    if (!gameActive) return; // Cutoff
    
    update(); // Alter game state and compute math models
    draw();   // Renders graphics representations over raw parameters
}

/**
 * Calculates interactions including border collision limits, snake self-overlap,
 * and tracks movement propagation along object body indexes.
 */
function update() {
    // Determine extrapolated head collision bounds
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    
    // Wall Checking Block - Check outer limit bounds bounds
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        return gameOver(); // Intercept and terminate game state 
    }
    
    // Self-Collision Block - Triggers game over if head passes through existing body index
    for (let i = 0; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
            return gameOver();
        }
    }
    
    // Movement translation (Propagates new coordinate location tracking)
    snake.unshift(head);
    
    // Check if bounds overlaps mapping food item parameters
    if (head.x === food.x && head.y === food.y) {
        // Apply player metric gains and increase level
        score += 10;
        level += 1;
        
        currentScoreDisplay.textContent = score;
        currentLevelDisplay.textContent = level;
        
        // Increase loop simulation bounds based on specified interval conditions
        // Prompts speed progression strictly targeting 10 chunk increments
        if (level % 10 === 0) {
            speed = Math.max(40, speed - 15);
            clearInterval(gameLoopInterval);
            gameLoopInterval = setInterval(gameLoop, speed);
        }
        
        // Generate new position structure mapped randomly
        spawnFood();
    } else {
        // Eject final array element so segment tracks properly along grid maps 
        // mimicking crawling visually without extending body bounds
        snake.pop();
    }
}

/**
 * Translates application metrics into visual representations over HTML Canvas APIs
 * Draws environment assets configuring cyberpunk visual modifications natively mapped.
 */
function draw() {
    // Refresh display overlay to clear persistent trails
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Render Cybernetic target (food parameters)
    ctx.fillStyle = "#f0f"; // Pink variation
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#f0f";
    // Draw target with subtracted inner dimensions
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
    
    // Iterate parameters generating full character body length 
    snake.forEach((segment, index) => {
        // Brighten head parameters compared to secondary body modules 
        ctx.fillStyle = index === 0 ? "#0fa" : "#0f0";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#0f0";
        
        // Draw coordinate mapped onto board geometry mapping standard tile size 
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
    });
    
    // Normalizing API shadow modifications
    ctx.shadowBlur = 0;
}

/**
 * Emits random coordinates allocating parameters mapping to new targets
 * Confirms elements validate structure constraints mapped independently from physical player presence 
 */
function spawnFood() {
    let validPos = false;
    while (!validPos) {
        food = {
            x: Math.floor(Math.random() * tileCount),
            y: Math.floor(Math.random() * tileCount)
        };
        
        validPos = true;
        // Intercept block avoiding item overlaps nested inside snake grid nodes 
        for (let segment of snake) {
            if (segment.x === food.x && segment.y === food.y) {
                validPos = false;
                break;
            }
        }
    }
}

/**
 * Handles Game termination parameters mapping logic and transitions the User Interfacing Screen Mode.
 */
function gameOver() {
    gameActive = false;
    clearInterval(gameLoopInterval);
    
    // Route current state values dynamically into LocalStorage parsing execution limits 
    saveScore(score);
    
    // Reconfigure text overlay output
    finalScoreDisplay.textContent = score;
    showScreen(gameOverScreen);
}

/**
 * Controls HTML document visibility based on explicitly routed panel objects 
 * @param {HTMLElement} screenElement - Div instance mapped statically holding DOM subsets
 */
function showScreen(screenElement) {
    // Hide components masking logic structure subsets 
    startScreen.classList.remove("active");
    gameScreen.classList.remove("active");
    gameOverScreen.classList.remove("active");
    leaderboardScreen.classList.remove("active");
    
    // Append active state onto parsed component array 
    screenElement.classList.add("active");
}

/**
 * Captures user mechanical actions translating keys down mapping parameters intercepting dx and dy modifiers tracking global snake variables.
 */
window.addEventListener("keydown", (e) => {
    // Ignore input commands mapping out-of-loop states preventing logical failures 
    if (!gameActive) return;
    
    // Controls evaluation block capturing generic keyboard controls mappings  
    switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
            // Exclude backwards self-traversal mappings  
            if (dy === 1) break; 
            dx = 0; dy = -1;
            break;
        case "ArrowDown":
        case "s":
        case "S":
            if (dy === -1) break;
            dx = 0; dy = 1;
            break;
        case "ArrowLeft":
        case "a":
        case "A":
            if (dx === 1) break;
            dx = -1; dy = 0;
            break;
        case "ArrowRight":
        case "d":
        case "D":
            if (dx === -1) break;
            dx = 1; dy = 0;
            break;
    }
});

// --- Local Storage Management ---

/**
 * Takes validated scores parsing arrays matching bounds inside Native APIs persisting values through cycles.
 * Operates safely handling edge scenarios mapped directly.
 * 
 * @param {number} newScore - Generated calculation derived post operation 
 */
function saveScore(newScore) {
    if (newScore <= 0) return; // Prevent zero accumulation pollution 

    // Retrieves values or builds default structure bounds
    const storedData = localStorage.getItem(STORAGE_KEY);
    let scores = storedData ? JSON.parse(storedData) : [];
    
    // Formulate JSON mapping parameter objects 
    scores.push({
        score: newScore,
        date: new Date().toLocaleDateString()
    });
    
    // Computes top representations recursively generating math mappings 
    scores.sort((a, b) => b.score - a.score);
    
    // Ejects index slices truncating array into max 5 records maintaining bounds requirements
    scores = scores.slice(0, 5);
    
    // Formally rewrites stringified bounds onto persistent LocalStorage Object 
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
}

/**
 * Evaluates document bounds checking Storage metrics translating output objects rendering list models over HTML structure limits. 
 */
function loadLeaderboard() {
    leaderboardList.innerHTML = ""; // Clear existing UI allocations 
    
    const storedData = localStorage.getItem(STORAGE_KEY);
    const scores = storedData ? JSON.parse(storedData) : [];
    
    // Handing exception states lacking initial variables 
    if (scores.length === 0) {
        leaderboardList.innerHTML = "<li><span>NO DATA YET</span><span>---</span></li>";
        return;
    }
    
    // Traverses dynamically structured arrays drawing new UI components handling representations sequentially  
    scores.forEach((entry, index) => {
        const li = document.createElement("li");
        li.innerHTML = `<span>#${index + 1}</span> <span>${entry.score} PTS</span>`;
        leaderboardList.appendChild(li);
    });
}

// --- Application Button Listeners ---

// Initialize Game Action Mappings intercepting UI
startBtn.addEventListener("click", initGame);

// Relaunch Application mapping generic reset state triggers 
restartBtn.addEventListener("click", initGame);

// Load UI views fetching updated leaderboard statistics and translating view modifiers 
viewLeaderboardBtn.addEventListener("click", () => {
    loadLeaderboard();
    showScreen(leaderboardScreen);
});

// Navigate out of Leaderboard menus intercepting start screen defaults 
backBtn.addEventListener("click", () => {
    showScreen(startScreen);
});
