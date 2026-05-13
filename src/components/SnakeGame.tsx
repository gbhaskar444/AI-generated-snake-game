import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, RefreshCcw, Gamepad2 } from 'lucide-react';

type Point = { x: number; y: number };

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 5;
const MIN_SPEED = 60;

const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const directionRef = useRef(direction);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  // Sync state cleanly
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-难题
      isOccupied = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setIsPaused(false);
    gameAreaRef.current?.focus();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (directionRef.current.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (directionRef.current.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (directionRef.current.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (directionRef.current.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused((p) => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const currentSpeed = Math.max(MIN_SPEED, INITIAL_SPEED - score * SPEED_INCREMENT);

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Check wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check self collision
        if (
          prevSnake.some(
            (segment) => segment.x === newHead.x && segment.y === newHead.y
          )
        ) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => {
            const nextScore = s + 10;
            if (nextScore > highScore) setHighScore(nextScore);
            return nextScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); // Remove tail if no food eaten
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, currentSpeed);
    return () => clearInterval(intervalId);
  }, [direction, food, gameOver, isPaused, score, generateFood, highScore]);

  // Handle focus for keyboard inputs
  useEffect(() => {
    gameAreaRef.current?.focus();
  }, []);

  return (
    <div className="flex flex-col items-center max-w-lg w-full">
      {/* Header Info */}
      <div className="flex items-center justify-between w-full mb-4 px-2">
        <div className="flex items-center gap-2 bg-slate-900/80 px-4 py-2 rounded-lg border border-fuchsia-500/30">
          <Gamepad2 className="w-5 h-5 text-fuchsia-400" />
          <span className="font-mono text-xl font-bold text-fuchsia-100">{score}</span>
        </div>
        
        <div className="flex items-center gap-2 bg-slate-900/80 px-4 py-2 rounded-lg border border-yellow-500/30">
          <Trophy className="w-5 h-5 text-yellow-400" />
          <span className="font-mono text-xl font-bold text-yellow-100">{highScore}</span>
        </div>
      </div>

      {/* Game Board container */}
      <div className="relative p-1 bg-slate-900 rounded-xl shadow-[0_0_30px_rgba(217,70,239,0.2)] border border-fuchsia-500">
        
        <div 
          ref={gameAreaRef}
          tabIndex={0}
          className="relative outline-none grid bg-slate-950 rounded-lg overflow-hidden"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(90vw, 400px)',
            height: 'min(90vw, 400px)'
          }}
        >
          {/* Grid background lines */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(217,70,239,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(217,70,239,0.05)_1px,transparent_1px)] bg-[size:5%_5%]"></div>

          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`relative z-10 w-full h-full ${
                  isSnakeHead ? 'bg-lime-400 rounded-sm shadow-[0_0_12px_rgba(163,230,53,1)] transform scale-105 z-20' :
                  isSnakeBody ? 'bg-lime-500/80 rounded-sm shadow-[0_0_8px_rgba(132,204,22,0.8)] scale-95 z-20' :
                  isFood ? 'bg-rose-500 rounded-full shadow-[0_0_15px_rgba(244,63,94,1)] scale-75 animate-pulse z-10' :
                  ''
                }`}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {gameOver && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm rounded-lg border-2 border-fuchsia-600">
            <h2 className="text-4xl font-bold text-rose-500 mb-2 drop-shadow-[0_0_10px_rgba(244,63,94,0.8)] uppercase">snake is died.</h2>
            <p className="text-slate-300 font-mono mb-6">Final Score: {score}</p>
            <button 
              onClick={resetGame}
              className="flex items-center gap-2 px-6 py-3 bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-full font-bold shadow-[0_0_15px_rgba(217,70,239,0.6)] hover:shadow-[0_0_25px_rgba(217,70,239,0.8)] transition-all active:scale-95 uppercase"
            >
              <RefreshCcw className="w-5 h-5" /> play again
            </button>
          </div>
        )}

        {isPaused && !gameOver && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-900/60 backdrop-blur-[2px] rounded-lg">
            <h2 className="text-3xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] tracking-widest">PAUSED</h2>
          </div>
        )}
      </div>
      
      <div className="mt-6 text-slate-400 text-sm font-mono text-center">
        Use <span className="text-cyan-400 font-bold">WASD</span> or <span className="text-cyan-400 font-bold">Arrow Keys</span> to move. <br/>
        Press <span className="text-fuchsia-400 font-bold">Space</span> to pause.
      </div>
    </div>
  );
}
