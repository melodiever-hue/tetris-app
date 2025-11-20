"use client";

import React, { useState, useEffect } from "react";
import Stage from "./Stage";

const WIDTH = 10;
const HEIGHT = 20;

const TETROMINOS = [
  { shape: [[1,1,1,1]], color: "cyan" },
  { shape: [[2,0,0],[2,2,2]], color: "blue" },
  { shape: [[0,0,3],[3,3,3]], color: "orange" },
  { shape: [[4,4],[4,4]], color: "yellow" },
  { shape: [[0,5,5],[5,5,0]], color: "green" },
  { shape: [[0,6,0],[6,6,6]], color: "purple" },
  { shape: [[7,7,0],[0,7,7]], color: "red" },
];

const createEmptyStage = () =>
  Array.from({ length: HEIGHT }, () => Array(WIDTH).fill("black"));

export default function Tetris() {
  const [stage, setStage] = useState(createEmptyStage());
  const [current, setCurrent] = useState(
    TETROMINOS[Math.floor(Math.random() * TETROMINOS.length)]
  );
  const [pos, setPos] = useState({ x: 3, y: 0 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // Merge piece into stage
  const merge = (piece: typeof current, position: typeof pos, newStage: string[][]) => {
    piece.shape.forEach((row, y) => {
      row.forEach((cell, x) => {
        if (cell !== 0) {
          const newY = position.y + y;
          const newX = position.x + x;
          if (newY >= 0 && newY < HEIGHT && newX >= 0 && newX < WIDTH) {
            newStage[newY][newX] = piece.color;
          }
        }
      });
    });
    return newStage;
  };

  const checkCollision = (piecePos: { x: number; y: number }, pieceShape: number[][]) => {
    for (let y = 0; y < pieceShape.length; y++) {
      for (let x = 0; x < pieceShape[y].length; x++) {
        if (pieceShape[y][x] !== 0) {
          const newY = piecePos.y + y;
          const newX = piecePos.x + x;
          if (newX < 0 || newX >= WIDTH || newY >= HEIGHT) return true;
          if (newY >= 0 && stage[newY][newX] !== "black") return true;
        }
      }
    }
    return false;
  };

  const lockPiece = () => {
    const newStage = stage.map((row) => [...row]);
    const merged = merge(current, pos, newStage);

    // Clear full rows
    let linesCleared = 0;
    for (let y = HEIGHT - 1; y >= 0; y--) {
      if (merged[y].every((cell) => cell !== "black")) {
        merged.splice(y, 1);
        merged.unshift(Array(WIDTH).fill("black"));
        linesCleared++;
        y++;
      }
    }
    if (linesCleared > 0) setScore((prev) => prev + linesCleared * 100);

    setStage(merged);

    // New piece
    const next = TETROMINOS[Math.floor(Math.random() * TETROMINOS.length)];
    setCurrent(next);
    setPos({ x: 3, y: 0 });

    if (checkCollision({ x: 3, y: 0 }, next.shape)) setGameOver(true);
  };

  const move = (dir: number) => {
    const newPos = { x: pos.x + dir, y: pos.y };
    if (!checkCollision(newPos, current.shape)) setPos(newPos);
  };

  const rotate = () => {
    const rotated = current.shape[0].map((_, i) => current.shape.map((row) => row[i]).reverse());
    if (!checkCollision(pos, rotated)) setCurrent({ ...current, shape: rotated });
  };

  const drop = () => {
    const newPos = { x: pos.x, y: pos.y + 1 };
    if (!checkCollision(newPos, current.shape)) setPos(newPos);
    else lockPiece();
  };

  // Auto drop
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(drop, 500);
    return () => clearInterval(interval);
  }, [pos, current, gameOver]);

  // Keyboard controls
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (gameOver) return;
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowDown") drop();
      if (e.key === "ArrowUp") rotate();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [pos, current, gameOver]);

  // Render stage with current piece
  const renderStage = stage.map((row) => [...row]);
  current.shape.forEach((row, y) => {
    row.forEach((cell, x) => {
      if (cell !== 0) {
        const newY = pos.y + y;
        const newX = pos.x + x;
        if (newY >= 0 && newY < HEIGHT && newX >= 0 && newX < WIDTH)
          renderStage[newY][newX] = current.color;
      }
    });
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h1 style={{ marginBottom: 5 }}>Tetris</h1>
      <p style={{ marginTop: 0 }}>Score: {score}</p>
      {gameOver ? (
        <div style={{ textAlign: "center" }}>
          <h2>Game Over</h2>
          <button
            onClick={() => {
              setStage(createEmptyStage());
              setCurrent(TETROMINOS[Math.floor(Math.random() * TETROMINOS.length)]);
              setPos({ x: 3, y: 0 });
              setScore(0);
              setGameOver(false);
            }}
            style={{ padding: "10px 20px", marginTop: 10, fontSize: 16, cursor: "pointer" }}
          >
            Restart
          </button>
        </div>
      ) : (
        <Stage stage={renderStage} />
      )}
    </div>
  );
}
