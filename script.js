/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("gameBoard");
const ctx = canvas.getContext("2d");
const cellSize = 20;
const gameSpeed = 200;
const columns = canvas.width / cellSize;
const rows = canvas.height / cellSize;

const startX = canvas.width / 2;
const startY = canvas.height / 2;
const snake = [
    {x: startX, y: startY},
    {x: startX - cellSize, y: startY},
    {x: startX - cellSize * 2, y: startY}
];


let directionX = 1;
let directionY = 0;
let canChangeDirection = true;
let foodX;
let foodY;

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {
    const key = event.key.toLowerCase();

    if (key.startsWith("arrow")) {
        event.preventDefault();
    }
    if (!canChangeDirection) return;

    if (['arrowright', 'd'].includes(key) && directionX === 0) {
        directionX = 1;
        directionY = 0;
    } else if (['arrowleft', 'a'].includes(key) && directionX === 0) {
        directionX = -1;
        directionY = 0;
    } else if (['arrowup', 'w'].includes(key) && directionY === 0) {
        directionX = 0;
        directionY = -1;
    } else if (['arrowdown', 's'].includes(key) && directionY === 0) {
        directionX = 0;
        directionY = 1;
    } else {
        return;
    }
    canChangeDirection = false;
}

function moveSnake() {
    const newHead = {
        x: snake[0].x + directionX * cellSize,
        y: snake[0].y + directionY * cellSize
    };


    const hitWall = checkWallCollision(newHead);
    if (hitWall || checkSelfCollision(newHead)) {
        clearInterval(gameInterval);

        const message = hitWall ? "Game over! You hit the wall." : "Game over! You hit yourself."
        alert(message);
        return;
    }

    snake.unshift(newHead);

    if (checkFoodCollision(newHead)) {
        generateFood();
        console.log("Snake length:", snake.length);
    } else {
        snake.pop();
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawSnake();
    drawFood();

    canChangeDirection = true;
}

function drawSnake() {
    for (const segment of snake) {
        ctx.fillStyle = segment === snake[0] ? "lime" : "green";
        ctx.fillRect(segment.x, segment.y, cellSize - 1, cellSize - 1);
    }
}

function checkWallCollision(head) {
    return head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height;
}

function checkSelfCollision(head) {
    return snake.slice(0, -1).some(segment => segment.x === head.x && segment.y === head.y);
}

function generateFood() {
    do {
        foodX = Math.floor(Math.random() * columns) * cellSize;
        foodY = Math.floor(Math.random() * rows) * cellSize;
    } while (snake.some(segment => segment.x === foodX && segment.y === foodY));
}

function drawFood() {
    ctx.fillStyle = "red";
    ctx.fillRect(foodX, foodY, cellSize, cellSize);
}

function checkFoodCollision(head) {
    return foodX === head.x && foodY === head.y;
}

generateFood();
drawFood();
drawSnake();
const gameInterval = setInterval(moveSnake, gameSpeed);
