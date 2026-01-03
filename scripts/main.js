// ============================================
// BOOT SEQUENCE
// ============================================
(function initBootSequence() {
    document.body.classList.add('booting');

    const bootScreen = document.getElementById('boot-screen');
    const mainContent = document.getElementById('main-content');
    const memoryCount = document.getElementById('memory-count');
    const bootMessagesTerm = document.getElementById('boot-messages-term');

    // Memory count animation (simulating memory test)
    let memory = 0;
    const targetMemory = 65536;
    const memoryInterval = setInterval(() => {
        memory += Math.floor(Math.random() * 8192) + 4096;
        if (memory >= targetMemory) {
            memory = targetMemory;
            clearInterval(memoryInterval);

            // Start boot messages after memory test
            setTimeout(() => {
                showBootMessages();
            }, 500);
        }
        memoryCount.textContent = memory;
    }, 80);

    // Boot messages to display
    const bootMessages = [
        'Loading COMMAND.COM...',
        'Loading HIMEM.SYS...',
        'Loading EMM386.EXE...',
        '',
        'Detecting hardware configuration...',
        'Keyboard: OK',
        'Mouse: OK',
        'Display: VGA Compatible',
        'Network: Quantum Link Established',
        '',
        'Initializing file system...',
        'Mounting /dev/brain0...',
        'Mounting /dev/neural1...',
        '',
        'Starting system services...',
        'AI_CORE_DAEMON........................[OK]',
        'NEURAL_NET_SERVICE....................[OK]',
        'CRYPTO_ENGINE.........................[OK]',
        'QUANTUM_PROCESSOR.....................[OK]',
        '',
        'System initialization complete.',
        '',
        'Welcome to jordanjoecooper.dev',
        '_'
    ];

    let messageIndex = 0;

    function showBootMessages() {
        const messageInterval = setInterval(() => {
            if (messageIndex < bootMessages.length) {
                const msg = bootMessages[messageIndex];
                bootMessagesTerm.innerHTML += msg + '\n';
                messageIndex++;

                // Scroll to bottom
                bootScreen.scrollTop = bootScreen.scrollHeight;
            } else {
                clearInterval(messageInterval);

                // Complete boot after all messages
                setTimeout(() => {
                    bootScreen.classList.add('fade-out');
                    mainContent.classList.add('show');
                    document.body.classList.remove('booting');

                    // Remove boot screen after fade
                    setTimeout(() => {
                        bootScreen.style.display = 'none';
                    }, 500);

                    // Initialize console logs
                    console.log('%c> SYSTEM INITIALIZED', 'color: #00ff00; font-family: monospace; font-size: 14px;');
                    console.log('%c> NEURAL_INTERFACE_ONLINE', 'color: #00ffff; font-family: monospace; font-size: 14px;');
                }, 800);
            }
        }, 150);
    }
})();

// CYBERPUNK TERMINAL - MAIN SYSTEM INTERFACE

// ============================================
// UPTIME COUNTER
// ============================================
function updateUptime() {
    const startTime = new Date('2026-01-01T00:00:00');
    const now = new Date();
    const diff = now - startTime;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const uptimeElement = document.getElementById('uptime');
    if (uptimeElement) {
        uptimeElement.textContent = `${days}D:${hours.toString().padStart(2, '0')}H:${minutes.toString().padStart(2, '0')}M:${seconds.toString().padStart(2, '0')}S`;
    }
}

// Update uptime every second
setInterval(updateUptime, 1000);
updateUptime();

// ============================================
// MATRIX RAIN EFFECT
// ============================================
class MatrixRain {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?/~`';
        this.fontSize = 14;
        this.columns = 0;
        this.drops = [];

        this.resize();
        this.init();
    }

    resize() {
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        this.drops = Array(this.columns).fill(1);
    }

    init() {
        this.draw();
    }

    draw() {
        // Semi-transparent black to create fade effect
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.fillStyle = '#00ff00';
        this.ctx.font = `${this.fontSize}px monospace`;

        for (let i = 0; i < this.drops.length; i++) {
            const char = this.chars[Math.floor(Math.random() * this.chars.length)];
            const x = i * this.fontSize;
            const y = this.drops[i] * this.fontSize;

            // Add glow effect to leading character
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = '#00ff00';
            this.ctx.fillText(char, x, y);
            this.ctx.shadowBlur = 0;

            // Reset drop to top randomly
            if (y > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }

            this.drops[i]++;
        }

        requestAnimationFrame(() => this.draw());
    }
}

// Initialize Matrix Rain
const matrixCanvas = document.getElementById('matrix-canvas');
if (matrixCanvas) {
    const matrix = new MatrixRain(matrixCanvas);

    // Handle resize
    window.addEventListener('resize', () => {
        matrix.resize();
    });
}

// ============================================
// RANDOM GLITCH EFFECT
// ============================================
function randomGlitch() {
    const glitchElements = document.querySelectorAll('.glitch, .glitch-sm');

    setInterval(() => {
        const element = glitchElements[Math.floor(Math.random() * glitchElements.length)];
        if (element && Math.random() > 0.7) {
            element.style.animation = 'none';
            setTimeout(() => {
                element.style.animation = '';
            }, 100);
        }
    }, 3000);
}

randomGlitch();

// ============================================
// TYPING EFFECT FOR BOOT SEQUENCE
// ============================================
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', (e) => {
    // Konami Code Easter Egg: ↑ ↑ ↓ ↓ ← → ← → B A
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    window.konamiPosition = window.konamiPosition || 0;

    if (e.key.toLowerCase() === konamiCode[window.konamiPosition].toLowerCase()) {
        window.konamiPosition++;

        if (window.konamiPosition === konamiCode.length) {
            triggerEasterEgg();
            window.konamiPosition = 0;
        }
    } else {
        window.konamiPosition = 0;
    }
});

function triggerEasterEgg() {
    // Create a full-screen glitch effect
    const body = document.body;
    body.style.animation = 'glitch-full 0.5s infinite';

    setTimeout(() => {
        body.style.animation = '';
        alert('🎮 KONAMI CODE ACTIVATED! 🎮\n\nYou found the secret! Welcome to the mainframe, hacker.');
    }, 2000);
}

// Add glitch animation for easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes glitch-full {
        0%, 100% { transform: translate(0); filter: hue-rotate(0deg); }
        25% { transform: translate(-5px, 5px); filter: hue-rotate(90deg); }
        50% { transform: translate(5px, -5px); filter: hue-rotate(180deg); }
        75% { transform: translate(-5px, -5px); filter: hue-rotate(270deg); }
    }
`;
document.head.appendChild(style);

// ============================================
// CONTACT LINKS - ADD HOVER SOUND EFFECT
// ============================================
const contactLinks = document.querySelectorAll('.contact-link');
contactLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        // Visual feedback on hover
        console.log(`> ACCESSING: ${link.textContent}`);
    });
});

// ============================================
// CURSOR TRAIL EFFECT
// ============================================
class CursorTrail {
    constructor() {
        this.particles = [];
        this.maxParticles = 20;
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');

        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '9997';
        document.body.appendChild(this.canvas);

        this.resize();
        window.addEventListener('resize', () => this.resize());
        document.addEventListener('mousemove', (e) => this.addParticle(e.clientX, e.clientY));

        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    addParticle(x, y) {
        if (this.particles.length >= this.maxParticles) {
            this.particles.shift();
        }

        this.particles.push({
            x: x,
            y: y,
            size: Math.random() * 3 + 1,
            life: 1,
            color: ['#00ffff', '#ff00ff', '#00ff00', '#ffff00'][Math.floor(Math.random() * 4)]
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];

            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = p.color;
            this.ctx.globalAlpha = p.life;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = p.color;
            this.ctx.fill();
            this.ctx.globalAlpha = 1;
            this.ctx.shadowBlur = 0;

            p.life -= 0.02;
            p.size *= 0.98;

            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize cursor trail
const cursorTrail = new CursorTrail();

// ============================================
// LOADING SEQUENCE
// ============================================
window.addEventListener('load', () => {
    console.log('%c> ALL_SYSTEMS_OPERATIONAL', 'color: #00ff00; font-family: monospace; font-size: 14px; font-weight: bold;');
    console.log('%c> WELCOME_TO_THE_MATRIX', 'color: #00ffff; font-family: monospace; font-size: 14px;');

    // Add loaded class to body for any CSS animations
    document.body.classList.add('loaded');
});

// ============================================
// PREVENT RIGHT CLICK (OPTIONAL - UNCOMMENT IF DESIRED)
// ============================================
// document.addEventListener('contextmenu', (e) => {
//     e.preventDefault();
//     console.log('%c> ACCESS_DENIED', 'color: #ff0000; font-family: monospace; font-size: 14px;');
// });

// ============================================
// CONSOLE ASCII ART
// ============================================
console.log(`
%c
     ██╗ ██████╗ ██████╗ ██████╗  █████╗ ███╗   ██╗
     ██║██╔═══██╗██╔══██╗██╔══██╗██╔══██╗████╗  ██║
     ██║██║   ██║██████╔╝██║  ██║███████║██╔██╗ ██║
██   ██║██║   ██║██╔══██╗██║  ██║██╔══██║██║╚██╗██║
╚█████╔╝╚██████╔╝██║  ██║██████╔╝██║  ██║██║ ╚████║
 ╚════╝  ╚═════╝ ╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═══╝

     ██╗ ██████╗ ███████╗ ██████╗ ██████╗  ██████╗ ██████╗ ███████╗██████╗
     ██║██╔═══██╗██╔════╝██╔════╝██╔═══██╗██╔═══██╗██╔══██╗██╔════╝██╔══██╗
     ██║██║   ██║█████╗  ██║     ██║   ██║██║   ██║██████╔╝█████╗  ██████╔╝
██   ██║██║   ██║██╔══╝  ██║     ██║   ██║██║   ██║██╔═══╝ ██╔══╝  ██╔══██╗
╚█████╔╝╚██████╔╝███████╗╚██████╗╚██████╔╝╚██████╔╝██║     ███████╗██║  ██║
 ╚════╝  ╚═════╝ ╚══════╝ ╚═════╝ ╚═════╝  ╚═════╝ ╚═╝     ╚══════╝╚═╝  ╚═╝

CYBER ARCHITECT // SYSTEM STATUS: ONLINE
------------------------------------
`, 'color: #00ffff; font-family: monospace;');

console.log('%c> Try the Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A', 'color: #ff00ff; font-family: monospace; font-size: 12px;');

// ============================================
// CYBER SNAKE GAME
// ============================================
class CyberSnake {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.gridSize = 20;
        this.tileCount = 20;
        this.snake = [{x: 10, y: 10}];
        this.food = {x: 15, y: 15};
        this.dx = 0;
        this.dy = 0;
        this.score = 0;
        this.highScore = parseInt(localStorage.getItem('cyberSnakeHighScore')) || 0;
        this.gameRunning = false;
        this.gameLoop = null;
        this.speed = 100;

        this.colors = ['#00ffff', '#ff00ff', '#00ff00', '#ffff00'];
        this.currentColorIndex = 0;

        this.updateHighScore();
        this.setupControls();
    }

    setupControls() {
        // Keyboard controls (Arrow keys and WASD)
        document.addEventListener('keydown', (e) => {
            if (!this.gameRunning && e.code === 'Space') {
                this.start();
                e.preventDefault();
                return;
            }

            if (!this.gameRunning) return;

            switch(e.code) {
                case 'ArrowUp':
                case 'KeyW':
                    if (this.dy === 0) {
                        this.dx = 0;
                        this.dy = -1;
                    }
                    e.preventDefault();
                    break;
                case 'ArrowDown':
                case 'KeyS':
                    if (this.dy === 0) {
                        this.dx = 0;
                        this.dy = 1;
                    }
                    e.preventDefault();
                    break;
                case 'ArrowLeft':
                case 'KeyA':
                    if (this.dx === 0) {
                        this.dx = -1;
                        this.dy = 0;
                    }
                    e.preventDefault();
                    break;
                case 'ArrowRight':
                case 'KeyD':
                    if (this.dx === 0) {
                        this.dx = 1;
                        this.dy = 0;
                    }
                    e.preventDefault();
                    break;
                case 'Space':
                    this.pause();
                    e.preventDefault();
                    break;
            }
        });

        // Button controls
        const startBtn = document.getElementById('start-game-btn');
        const restartBtn = document.getElementById('restart-game-btn');

        if (startBtn) {
            startBtn.addEventListener('click', () => this.start());
        }

        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.restart());
        }

        // Mobile D-Pad controls
        const dpadButtons = document.querySelectorAll('.dpad-btn');
        dpadButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                if (!this.gameRunning) return;

                const direction = btn.dataset.direction;
                switch(direction) {
                    case 'up':
                        if (this.dy === 0) {
                            this.dx = 0;
                            this.dy = -1;
                        }
                        break;
                    case 'down':
                        if (this.dy === 0) {
                            this.dx = 0;
                            this.dy = 1;
                        }
                        break;
                    case 'left':
                        if (this.dx === 0) {
                            this.dx = -1;
                            this.dy = 0;
                        }
                        break;
                    case 'right':
                        if (this.dx === 0) {
                            this.dx = 1;
                            this.dy = 0;
                        }
                        break;
                }
            });

            // Touch events for mobile
            btn.addEventListener('touchstart', (e) => {
                e.preventDefault();
                btn.click();
            });
        });
    }

    start() {
        if (this.gameRunning) return;

        this.gameRunning = true;
        this.dx = 1;
        this.dy = 0;

        const startBtn = document.getElementById('start-game-btn');
        if (startBtn) {
            startBtn.textContent = 'PAUSE';
        }

        console.log('%c> CYBER_SNAKE.EXE STARTED', 'color: #00ff00; font-family: monospace;');

        this.gameLoop = setInterval(() => this.update(), this.speed);
    }

    pause() {
        if (!this.gameRunning) return;

        this.gameRunning = false;
        clearInterval(this.gameLoop);

        const startBtn = document.getElementById('start-game-btn');
        if (startBtn) {
            startBtn.textContent = 'RESUME';
        }

        console.log('%c> GAME PAUSED', 'color: #ffff00; font-family: monospace;');
    }

    restart() {
        this.snake = [{x: 10, y: 10}];
        this.dx = 0;
        this.dy = 0;
        this.score = 0;
        this.gameRunning = false;
        this.updateScore();
        this.spawnFood();

        const gameOverDiv = document.getElementById('game-over');
        if (gameOverDiv) {
            gameOverDiv.classList.add('hidden');
        }

        const startBtn = document.getElementById('start-game-btn');
        if (startBtn) {
            startBtn.textContent = 'START_GAME';
        }

        this.draw();
        console.log('%c> SYSTEM RESET', 'color: #00ffff; font-family: monospace;');
    }

    update() {
        const head = {x: this.snake[0].x + this.dx, y: this.snake[0].y + this.dy};

        // Check wall collision
        if (head.x < 0 || head.x >= this.tileCount || head.y < 0 || head.y >= this.tileCount) {
            this.gameOver();
            return;
        }

        // Check self collision
        for (let segment of this.snake) {
            if (head.x === segment.x && head.y === segment.y) {
                this.gameOver();
                return;
            }
        }

        this.snake.unshift(head);

        // Check food collision
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            this.updateScore();
            this.spawnFood();
            this.currentColorIndex = (this.currentColorIndex + 1) % this.colors.length;
            console.log(`%c> SCORE: ${this.score}`, 'color: #00ff00; font-family: monospace;');

            // Speed up slightly
            if (this.speed > 50) {
                this.speed -= 2;
                clearInterval(this.gameLoop);
                this.gameLoop = setInterval(() => this.update(), this.speed);
            }
        } else {
            this.snake.pop();
        }

        this.draw();
    }

    spawnFood() {
        let validPosition = false;
        let newFood;

        while (!validPosition) {
            newFood = {
                x: Math.floor(Math.random() * this.tileCount),
                y: Math.floor(Math.random() * this.tileCount)
            };

            validPosition = true;
            for (let segment of this.snake) {
                if (segment.x === newFood.x && segment.y === newFood.y) {
                    validPosition = false;
                    break;
                }
            }
        }

        this.food = newFood;
    }

    draw() {
        // Clear canvas
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw grid
        this.ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
        this.ctx.lineWidth = 1;
        for (let i = 0; i <= this.tileCount; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.gridSize, 0);
            this.ctx.lineTo(i * this.gridSize, this.canvas.height);
            this.ctx.stroke();

            this.ctx.beginPath();
            this.ctx.moveTo(0, i * this.gridSize);
            this.ctx.lineTo(this.canvas.width, i * this.gridSize);
            this.ctx.stroke();
        }

        // Draw snake
        this.snake.forEach((segment, index) => {
            const color = this.colors[this.currentColorIndex];
            const opacity = 1 - (index / this.snake.length) * 0.5;

            this.ctx.fillStyle = color;
            this.ctx.globalAlpha = opacity;
            this.ctx.fillRect(
                segment.x * this.gridSize + 1,
                segment.y * this.gridSize + 1,
                this.gridSize - 2,
                this.gridSize - 2
            );

            // Glow effect
            this.ctx.shadowBlur = 15;
            this.ctx.shadowColor = color;
            this.ctx.fillRect(
                segment.x * this.gridSize + 1,
                segment.y * this.gridSize + 1,
                this.gridSize - 2,
                this.gridSize - 2
            );
            this.ctx.shadowBlur = 0;
        });

        this.ctx.globalAlpha = 1;

        // Draw food with pulsing effect
        const pulse = Math.sin(Date.now() / 200) * 0.3 + 0.7;
        this.ctx.fillStyle = '#ff00ff';
        this.ctx.globalAlpha = pulse;
        this.ctx.fillRect(
            this.food.x * this.gridSize + 2,
            this.food.y * this.gridSize + 2,
            this.gridSize - 4,
            this.gridSize - 4
        );

        // Glow effect for food
        this.ctx.shadowBlur = 20;
        this.ctx.shadowColor = '#ff00ff';
        this.ctx.fillRect(
            this.food.x * this.gridSize + 2,
            this.food.y * this.gridSize + 2,
            this.gridSize - 4,
            this.gridSize - 4
        );
        this.ctx.shadowBlur = 0;
        this.ctx.globalAlpha = 1;
    }

    updateScore() {
        const scoreElement = document.getElementById('score');
        if (scoreElement) {
            scoreElement.textContent = this.score;
        }
    }

    updateHighScore() {
        const highScoreElement = document.getElementById('high-score');
        if (highScoreElement) {
            highScoreElement.textContent = this.highScore;
        }
    }

    gameOver() {
        this.gameRunning = false;
        clearInterval(this.gameLoop);

        console.log('%c> GAME_OVER', 'color: #ff0000; font-family: monospace; font-size: 16px;');
        console.log(`%c> FINAL_SCORE: ${this.score}`, 'color: #ffff00; font-family: monospace;');

        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('cyberSnakeHighScore', this.highScore);
            this.updateHighScore();
            console.log('%c> NEW HIGH SCORE!', 'color: #ff00ff; font-family: monospace; font-weight: bold;');
        }

        const gameOverDiv = document.getElementById('game-over');
        const finalScoreSpan = document.getElementById('final-score');

        if (gameOverDiv) {
            gameOverDiv.classList.remove('hidden');
        }

        if (finalScoreSpan) {
            finalScoreSpan.textContent = this.score;
        }

        const startBtn = document.getElementById('start-game-btn');
        if (startBtn) {
            startBtn.textContent = 'START_GAME';
        }
    }
}

// Initialize Snake Game
const snakeCanvas = document.getElementById('snake-canvas');
if (snakeCanvas) {
    const cyberSnake = new CyberSnake(snakeCanvas);
    console.log('%c> CYBER_SNAKE.EXE LOADED', 'color: #ff00ff; font-family: monospace;');
    console.log('%c> Press SPACE or click START_GAME to begin', 'color: #00ffff; font-family: monospace;');
}

// ============================================
// ALAN TURING EASTER EGG
// ============================================
(function initTuringEasterEgg() {
    const turingModal = document.getElementById('turing-modal');
    const turingClose = document.getElementById('turing-close');
    let typedSequence = '';
    const secretCode = 'turing';

    // Keyboard detection for "TURING"
    document.addEventListener('keydown', (e) => {
        // Add the key to the sequence
        typedSequence += e.key.toLowerCase();

        // Keep only the last 6 characters
        if (typedSequence.length > secretCode.length) {
            typedSequence = typedSequence.slice(-secretCode.length);
        }

        // Check if the secret code was typed
        if (typedSequence === secretCode) {
            showTuringModal();
            typedSequence = ''; // Reset
        }
    });

    function showTuringModal() {
        turingModal.classList.remove('hidden');
        console.log('%c> TURING EASTER EGG ACTIVATED', 'color: #00ffff; font-family: monospace; font-size: 16px; font-weight: bold;');
        console.log('%c> "Sometimes it is the people no one imagines anything of who do the things that no one can imagine." - Alan Turing', 'color: #ff00ff; font-family: monospace; font-style: italic;');
    }

    function hideTuringModal() {
        turingModal.classList.add('hidden');
    }

    // Close button
    if (turingClose) {
        turingClose.addEventListener('click', hideTuringModal);
    }

    // Close on background click
    turingModal.addEventListener('click', (e) => {
        if (e.target === turingModal) {
            hideTuringModal();
        }
    });

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !turingModal.classList.contains('hidden')) {
            hideTuringModal();
        }
    });

    // Hint in console
    console.log('%c> HINT: Type "TURING" anywhere on the page to unlock a secret...', 'color: #ffff00; font-family: monospace; font-size: 11px; font-style: italic;');
})();
