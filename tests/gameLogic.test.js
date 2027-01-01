import { expect, test, describe } from "vitest";
import {
    getScore,
    checkFoodCollision,
    checkSelfCollision,
    checkWallCollision,
    checkVictory
} from "../gameLogic.js";

describe("getScore", () => {
    test.each([
        [3, 3, 10, 0],
        [4, 3, 10, 10],
        [13, 3, 10, 100],
        [400, 3, 10, 3970],
        [8, 3, 50, 250]
    ])(
        "For snake length %i and initial snake length %i, given %i pts per food, score is %i",
        (snakeLength, initialLength, pointsPerFood, expected) => {
            expect(getScore(snakeLength, initialLength, pointsPerFood)).toBe(expected);
        }
    );
});

describe("checkVictory", () => {
    test.each([
        [3, 400, false],
        [399, 400, false],
        [400, 400, true]
    ])("Snake length %i out of %i cells returns %s", (snakeLength, totalCells, expected) => {
        expect(checkVictory(snakeLength, totalCells)).toBe(expected);
    });
});

describe("checkFoodCollision", () => {
    test.each([
        [200, 200, 200, 200, true],
        [200, 200, 200, 100, false],
        [200, 200, 100, 200, false],
        [200, 200, 100, 100, false],
        [0, 0, 0, 0, true]
    ])(
        "Position (%i, %i) against food position(%i, %i) returns %s",
        (x, y, foodX, foodY, expected) => {
            expect(checkFoodCollision({ x, y }, foodX, foodY)).toBe(expected);
        }
    );
});

describe("checkSelfCollision", () => {
    const snake = [
        { x: 200, y: 200 },
        { x: 180, y: 200 },
        { x: 160, y: 200 },
        { x: 160, y: 220 },
        { x: 180, y: 220 }
    ];

    test.each([
        { x: 220, y: 200, expected: false },
        { x: 200, y: 180, expected: false },
        { x: 180, y: 200, expected: true },
        { x: 160, y: 200, expected: true },
        { x: 160, y: 220, expected: true },
        { x: 180, y: 220, expected: false }
    ])("Head at ($x, $y) returns $expected", ({ x, y, expected }) => {
        expect(checkSelfCollision({ x, y }, snake)).toBe(expected);
    });
});

describe("checkWallCollision", () => {
    test.each([
        [200, 200, 400, 400, false],
        [0, 200, 400, 400, false],
        [380, 200, 400, 400, false],
        [200, 0, 400, 400, false],
        [200, 380, 400, 400, false],
        [-20, 200, 400, 400, true],
        [400, 200, 400, 400, true],
        [200, -20, 400, 400, true],
        [200, 400, 400, 400, true],
        [500, 200, 600, 400, false],
        [200, 500, 600, 400, true]
    ])("position (%i, %i) on %ix%i board returns %s", (x, y, width, height, expected) => {
        expect(checkWallCollision({ x, y }, width, height)).toBe(expected);
    });
});
