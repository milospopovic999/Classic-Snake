/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("gameBoard");
const ctx = canvas.getContext("2d");

const cellSize = 20;

let snakeX = canvas.width / 2;
let snakeY = canvas.height / 2;

ctx.fillStyle = "lime";
ctx.fillRect(snakeX, snakeY, cellSize, cellSize);
