import { useEffect, useRef, useState } from "react";
import MathToken from "../components/MathToken";
import ScoreBoard from "../components/ScoreBoard";

type OperatorType = "+" | "-" | "*" | "/" | "=";

interface TaskProps {
  min: number;
  max: number;
  operators: OperatorType[];
  timeToReload: number;
  gameTime: number;
}

export default function Task({ min, max, operators, timeToReload, gameTime }: TaskProps) {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [op, setOp] = useState<OperatorType>("+");
  const [answer, setAnswer] = useState<string>("");
  const [status, setStatus] = useState<"neutral" | "correct" | "incorrect">("neutral");
  const [showNext, setShowNext] = useState(true);
  const [remaining, setRemaining] = useState<number>(gameTime);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);

  const overlayRef = useRef<number | null>(null);
  const autoAdvanceRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const feedbackDelay = 200;

  const correct = computeResult(num1, num2, op);
  const targetLen = Math.abs(correct).toString().length;

  const rb = (a: number, b: number) => Math.floor(Math.random() * (b - a + 1)) + a;

  const clearTaskTimers = () => {
    if (overlayRef.current !== null) clearTimeout(overlayRef.current);
    if (autoAdvanceRef.current !== null) clearTimeout(autoAdvanceRef.current);
    overlayRef.current = null;
    autoAdvanceRef.current = null;
  };

  const clearAllTimers = () => {
    clearTaskTimers();
    if (timerRef.current !== null) clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const scheduleAutoAdvance = () => {
    if (gameOver) return;
    autoAdvanceRef.current = window.setTimeout(() => {
      prepareNextTask();
    }, timeToReload * 1000);
  };

  const prepareNextTask = () => {
    if (gameOver) return;
    clearTaskTimers();
    setShowNext(true);
    overlayRef.current = window.setTimeout(() => {
      const operator = operators[Math.floor(Math.random() * operators.length)];
      let a = rb(min, max);
      let b = rb(min, max);
      if (operator === "-" && a < b) [a, b] = [b, a];
      if (operator === "/") {
        b = b === 0 ? 1 : b;
        const quotient = rb(min, max);
        a = b * quotient;
      }
      setNum1(a);
      setNum2(b);
      setOp(operator);
      setAnswer("");
      setStatus("neutral");
      setShowNext(false);
      scheduleAutoAdvance();
    }, 250);
  };

  const startGame = () => {
    clearAllTimers();
    setGameOver(false);
    setRemaining(gameTime);
    setScore(0);
    setAnswer("");
    setStatus("neutral");
    prepareNextTask();
    timerRef.current = window.setInterval(() => {
      setRemaining((t) => {
        if (t <= 1) {
          endGame();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  const endGame = () => {
    clearAllTimers();
    setGameOver(true);
    setShowNext(false);
  };

  useEffect(() => {
    startGame();
    return () => clearAllTimers();
  }, [min, max, operators, timeToReload, gameTime]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameOver) return;
      const key = e.key;
      if (key >= "0" && key <= "9") {
        if (answer.length < targetLen) {
          const next = answer + key;
          setAnswer(next);
          if (next.length === targetLen) checkAnswer(next);
        }
        return;
      }
      if (key === "Backspace") {
        if (answer.length > 0) setAnswer((prev) => prev.slice(0, -1));
        return;
      }
      if (key === "Enter") checkAnswer(answer);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [answer, targetLen, correct, gameOver]);

  const checkAnswer = (input: string) => {
    if (gameOver || input === "") return;
    const isCorrect = Number(input) === correct;
    if (isCorrect) setScore((prev) => prev + 1);
    setStatus(isCorrect ? "correct" : "incorrect");
    clearTimeout(autoAdvanceRef.current || undefined);
    window.setTimeout(() => {
      prepareNextTask();
    }, feedbackDelay);
  };

  const displayValue = answer === "" ? "?" : Number(answer);

  return (
    <div className="flex flex-col h-screen">
      <div className="w-full">
        <ScoreBoard remaining={remaining} score={score} gameOver={gameOver} onTimeUp={endGame} />
      </div>
      <div className="flex-grow flex items-center justify-center">
        {gameOver ? (
          <div className="text-8xl font-bold text-red-400">Time!</div>
        ) : showNext ? (
          <div className="text-8xl font-bold text-yellow-400 animate-pulse">Next!</div>
        ) : (
          <div className="flex items-center justify-center gap-4">
            <MathToken kind="number" value={num1} />
            <MathToken kind="operator" value={op} />
            <MathToken kind="number" value={num2} />
            <MathToken kind="operator" value="=" />
            <MathToken kind="answer" value={displayValue} status={status} />
          </div>
        )}
      </div>
    </div>
  );
}

function computeResult(a: number, b: number, op: OperatorType) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return a / b;
    default:  return 0;
  }
}
