import React, { useEffect, useState, useCallback, useRef } from 'react';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED_MS } from '../constants';

type Point = { x: number; y: number };

interface SnakeGameProps {
  onScoreChange?: (score: number) => void;
}

export function SnakeGame({ onScoreChange }: SnakeGameProps) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [glitching, setGlitching] = useState(false);
  
  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some((segment) => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setScore(0);
    setGlitching(false);
    if (onScoreChange) onScoreChange(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ') {
        if (isGameOver) {
          resetGame();
        } else {
          setIsPaused((prev) => !prev);
        }
        return;
      }

      const { x, y } = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (y !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
          if (y !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
          if (x !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
          if (x !== -1) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        if (
          newHead.x < 0 || newHead.x >= GRID_SIZE ||
          newHead.y < 0 || newHead.y >= GRID_SIZE ||
          prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)
        ) {
          setIsGameOver(true);
          setGlitching(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => {
            const nextScore = s + 10;
            if (onScoreChange) onScoreChange(nextScore);
            return nextScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); 
        }

        setDirection(directionRef.current);
        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, GAME_SPEED_MS);
    return () => clearInterval(intervalId);
  }, [food, generateFood, isGameOver, isPaused, onScoreChange]);

  return (
    <div className={`relative flex flex-col items-center select-none font-pixel w-full ${glitching ? 'glitch-anim' : ''}`}>
      
      <div className="flex justify-between w-full max-w-[600px] mb-2 px-2 text-[#ff00ff] bg-black border-2 border-[#00ffff] items-center">
         <span className="animate-pulse">ORGANISM_CONTAINMENT_CHAMBER</span>
         <span className="select-none">XY_GRID</span>
      </div>

      <div 
        className="game-board relative bg-black border-4 border-[#ff00ff] shadow-[8px_8px_0_#00ffff]"
        style={{
          width: '100%',
          maxWidth: '600px',
          aspectRatio: '1/1',
          padding: '2px'
        }}
      >
        <div className="relative w-full h-full border border-white/20">
          {/* Grid lines */}
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none mix-blend-screen"
            style={{
              backgroundImage: `linear-gradient(#00ffff 1px, transparent 1px), linear-gradient(90deg, #00ffff 1px, transparent 1px)`,
              backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
            }}
          />

        {/* Food */}
        <div
          className="absolute bg-[#ff00ff] animate-pulse"
          style={{
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            boxShadow: '0 0 10px #ff00ff, 0 0 20px #ff00ff'
          }}
        />

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className="absolute mix-blend-screen"
              style={{
                left: `${(segment.x / GRID_SIZE) * 100}%`,
                top: `${(segment.y / GRID_SIZE) * 100}%`,
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                backgroundColor: isHead ? '#00ffff' : (index % 2 === 0 ? '#ff00ff' : '#00ffff'),
                border: isHead ? '2px solid white' : '1px solid black',
                zIndex: isHead ? 10 : 1
              }}
            />
          );
        })}

        {isGameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-center p-6 z-10 backdrop-blur-sm border-4 border-red-600 animate-pulse">
            <h2 className="text-4xl text-red-500 mb-2 mt-4 tracking-widest rgb-split">
              CRITICAL_FAILURE
            </h2>
            <p className="text-[#00ffff] text-xl mb-6">ORGANISM_TERMINATED<br/><span className="text-[#ff00ff]">DATA_YIELD: {score}</span></p>
            <button
              onClick={resetGame}
              className="px-6 py-3 bg-red-600 text-black hover:bg-black hover:text-red-600 border-4 border-red-600 font-bold uppercase tracking-widest transition-none cursor-pointer shake-hover"
            >
              [ REBOOT_SEQUENCE ]
            </button>
          </div>
        )}
        
        {!isGameOver && isPaused && (
          <div className="absolute inset-0 bg-[#00ffff]/20 flex items-center justify-center z-10 backdrop-blur-sm border-y-4 border-[#00ffff] glitch-anim">
            <h2 className="text-5xl font-black text-black bg-[#00ffff] p-4 uppercase tracking-widest">
              SYSTEM_HALTED
            </h2>
          </div>
        )}
        </div>
      </div>

      <div className="w-full flex justify-between max-w-[600px] mt-4 text-xs lg:text-base text-[#00ffff] uppercase tracking-widest bg-black border-2 border-[#ff00ff] p-2 shadow-[2px_2px_0_#00ffff]">
        <span>[W,A,S,D] / [Arrows] : MANUVER_NODE</span>
        <span>[SPACE] : TOGGLE_OP_STATE</span>
      </div>
    </div>
  );
}
