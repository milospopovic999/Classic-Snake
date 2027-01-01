export function getScore(snakeLength, initialLength, pointsPerFood) {
    return (snakeLength - initialLength) * pointsPerFood;
}

export function checkVictory(snakeLength, totalCells) {
    return snakeLength === totalCells;
}

export function checkFoodCollision(head, foodX, foodY) {
    return foodX === head.x && foodY === head.y;
}

export function checkSelfCollision(head, snake) {
    return snake.slice(0, -1).some((segment) => segment.x === head.x && segment.y === head.y);
}

export function checkWallCollision(head, width, height) {
    return head.x < 0 || head.x >= width || head.y < 0 || head.y >= height;
}
