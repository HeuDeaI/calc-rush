import { useEffect } from "react";

interface ScoreBoardProps {
  remaining: number;
  score: number;
  gameOver: boolean;
  onTimeUp: () => void;
}

export default function ScoreBoard({ remaining, score, gameOver, onTimeUp }: ScoreBoardProps) {
  useEffect(() => {
    if (remaining <= 0 && !gameOver) {
      onTimeUp();
    }
  }, [remaining, gameOver, onTimeUp]);

  const timerClass =
    remaining <= 5
      ? "text-red-400 drop-shadow-[0_0_8px_rgba(248,113,113,0.6)]"
      : "text-slate-300";

  return (
    <div className="flex justify-between items-center w-full px-4 py-2 bg-slate-800 rounded-lg shadow-md">
      <div className={`text-xl font-bold ${timerClass}`}>
        {formatTime(remaining)}
      </div>
      <div className="text-xl font-bold text-green-400">
        Points: {score}
      </div>
    </div>
  );
}

function formatTime(total: number) {
  const m = Math.floor(total / 60).toString().padStart(2, "0");
  const s = Math.floor(total % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
