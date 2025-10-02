// --- Registration Page JS ---
if (document.body.classList.contains("register-page")) {
    const registerBtn = document.getElementById("registerBtn");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const registerMessage = document.getElementById("registerMessage");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    registerBtn.addEventListener("click", () => {
        const username = usernameInput.value.trim();
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        if (!username || !password || !confirmPassword) {
            registerMessage.textContent = "All fields are required!";
            return;
        }

        if (password !== confirmPassword) {
            registerMessage.textContent = "Passwords do not match!";
            return;
        }

        if (users.some(user => user.username === username)) {
            registerMessage.textContent = "Username already taken!";
            return;
        }

        users.push({ username, password });
        localStorage.setItem("users", JSON.stringify(users));

        registerMessage.style.color = "green";
        registerMessage.textContent = "Account created successfully! Redirecting to login...";

        setTimeout(() => {
            window.location.href = "index.html"; // redirect to login page
        }, 1500);
    });
}

// --- Login Page JS ---
if (document.body.classList.contains("login-page")) {
    const loginForm = document.getElementById("loginForm");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const loginMessage = document.getElementById("loginMessage");
    const registerLink = document.getElementById("registerLink");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Login form submission
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault(); // prevent page refresh

        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        if (!username || !password) {
            loginMessage.textContent = "Enter both username and password!";
            return;
        }

        const user = users.find(u => u.username === username);

        if (!user) {
            loginMessage.textContent = "User not found!";
            return;
        }

        if (user.password !== password) {
            loginMessage.textContent = "Incorrect password!";
            return;
        }

        // Successful login
        loginMessage.style.color = "green";
        loginMessage.textContent = "Login successful! Redirecting...";

        setTimeout(() => {
            window.location.href = "game.html"; // redirect to game screen
        }, 1000);
    });

    // "Don't have an account?" redirect
    if (registerLink) {
        registerLink.addEventListener("click", (e) => {
            e.preventDefault(); // stop the anchor from jumping
            window.location.href = "register.html"; // redirect properly
        });
    }
}

// --- Game Screen JS ---
if (document.body.classList.contains("game-screen")) {
    const generateBtn = document.createElement("button");
    generateBtn.id = "generateBtn";
    generateBtn.textContent = "Generate Number";
    generateBtn.style.backgroundColor = "green";
    generateBtn.style.color = "#fff";
    generateBtn.style.padding = "10px 20px";
    generateBtn.style.fontWeight = "600";
    generateBtn.style.border = "none";
    generateBtn.style.borderRadius = "8px";
    generateBtn.style.cursor = "pointer";
    generateBtn.style.marginTop = "20px";

    const container = document.querySelector(".game-input");
    container.parentNode.insertBefore(generateBtn, container);

    const guessBtn = document.getElementById("guessBtn");
    const guessInput = document.getElementById("guessInput");
    const hintMessage = document.getElementById("hintMessage");
    const lostScreen = document.getElementById("lostScreen");
    const targetNumberDisplay = document.getElementById("targetNumberDisplay");
    const retryBtn = document.getElementById("retryBtn");

    // Create attempts counter
    const attemptsCounter = document.createElement("p");
    attemptsCounter.id = "attemptsCount";
    attemptsCounter.style.color = "lightgreen";
    attemptsCounter.style.fontWeight = "600";
    attemptsCounter.style.marginTop = "15px";
    attemptsCounter.textContent = "Attempts: 10";
    container.parentNode.insertBefore(attemptsCounter, container);

    let targetNumber = null;
    let attempts =10;

    // Disable input and submit initially
    guessInput.disabled = true;
    guessBtn.disabled = true;

    // Generate random number
    generateBtn.addEventListener("click", () => {
        targetNumber = Math.floor(Math.random() * 100) + 1; // 1-100
        guessInput.disabled = false;
        guessBtn.disabled = false;
        hintMessage.textContent = "Number generated! Start guessing.";
        attempts = 10;
        attemptsCounter.textContent = "Attempts: " + attempts;
        guessInput.value = "";
        console.log("Target Number:", targetNumber); // for testing
    });

    // Submit guess
    guessBtn.addEventListener("click", () => {
        const guess = parseInt(guessInput.value);
        if (!guess) {
            hintMessage.textContent = "Please enter a number!";
            return;
        }

        attempts--;
        attemptsCounter.textContent = "Attempts: " + attempts;

        if (guess === targetNumber) {
            hintMessage.textContent = "🎉 Correct! You guessed the number!";
            guessBtn.disabled = true;
            guessInput.disabled = true;
        } else if (guess < targetNumber) {
            hintMessage.textContent = "Too low! Try a higher number.";
        } else if (guess > targetNumber) {
            hintMessage.textContent = "Too high! Try a lower number.";
        }

        if (attempts === 0 && guess !== targetNumber) {
            targetNumberDisplay.textContent = targetNumber;
            lostScreen.style.display = "block";
            guessBtn.disabled = true;
            guessInput.disabled = true;
        }
    });

    // Retry button
    retryBtn.addEventListener("click", () => {
        lostScreen.style.display = "none";
        guessInput.value = "";
        guessInput.disabled = true;
        guessBtn.disabled = true;
        hintMessage.textContent = "";
        attempts = 10;
        attemptsCounter.textContent = "Attempts: " + attempts;
        targetNumber = null;
    });
    // --- Win Screen Popup ---
const winScreen = document.createElement("div");
winScreen.id = "winScreen";
winScreen.style.display = "none";
winScreen.style.position = "fixed";
winScreen.style.top = "50%";
winScreen.style.left = "50%";
winScreen.style.transform = "translate(-50%, -50%)";
winScreen.style.backgroundColor = "#4CAF50"; // green
winScreen.style.border = "8px solid #000"; // thick black borders
winScreen.style.borderRadius = "12px";
winScreen.style.padding = "50px 80px";
winScreen.style.textAlign = "center";
winScreen.style.zIndex = "1000";
winScreen.style.boxShadow = "0 0 20px rgba(0,0,0,0.5)";

const winMessage = document.createElement("h1");
winMessage.textContent = "🎉 Congratulations!";
winMessage.style.color = "#fff";
winMessage.style.marginBottom = "20px";

const winInfo = document.createElement("p");
winInfo.id = "winInfo";
winInfo.style.color = "#fff";
winInfo.style.marginBottom = "20px";

const playAgainBtn = document.createElement("button");
playAgainBtn.textContent = "Play Again";
playAgainBtn.style.padding = "10px 25px";
playAgainBtn.style.fontSize = "1rem";
playAgainBtn.style.borderRadius = "8px";
playAgainBtn.style.border = "none";
playAgainBtn.style.cursor = "pointer";
playAgainBtn.style.backgroundColor = "#ffffffcc";
playAgainBtn.style.color = "#000";
playAgainBtn.style.fontWeight = "600";
playAgainBtn.style.transition = "0.3s";

playAgainBtn.addEventListener("click", () => {
    winScreen.style.display = "none";
    guessInput.value = "";
    guessInput.disabled = true;
    guessBtn.disabled = true;
    hintMessage.textContent = "";
    attempts = 10;
    attemptsCounter.textContent = "Attempts: " + attempts;
    targetNumber = null;
    generateBtn.disabled = false;
});

// Append elements
winScreen.appendChild(winMessage);
winScreen.appendChild(winInfo);
winScreen.appendChild(playAgainBtn);
document.body.appendChild(winScreen);

// Show win screen when player guesses correctly
guessBtn.addEventListener("click", () => {
    const guess = parseInt(guessInput.value);
    if (guess === targetNumber) {
        winInfo.textContent = `You guessed the number ${targetNumber} in ${10 - attempts + 1} attempts!`;
        winScreen.style.display = "block";
    }
});

}
