import { useState } from "react"

type OperatorType = "+" | "-" | "*" | "/"

export interface Settings {
  min: number
  max: number
  operators: OperatorType[]
  timeToReload: number
  gameTime: number
}

interface SettingsMenuProps {
  initial: Settings
  onChange: (settings: Settings) => void
}

export default function SettingsMenu({ initial, onChange }: SettingsMenuProps) {
  const [min, setMin] = useState(initial.min)
  const [max, setMax] = useState(initial.max)
  const [timeSec, setTimeSec] = useState(initial.timeToReload)
  const [gameTime, setGameTime] = useState(initial.gameTime)
  
  const [ops, setOps] = useState<Record<OperatorType, boolean>>({
    "+": initial.operators.includes("+"),
    "-": initial.operators.includes("-"),
    "*": initial.operators.includes("*"),
    "/": initial.operators.includes("/"),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const selectedOps = Object.entries(ops)
      .filter(([_, checked]) => checked)
      .map(([op]) => op as OperatorType)
    
    onChange({
      min,
      max,
      operators: selectedOps,
      timeToReload: timeSec,
      gameTime,
    })
  }

  return (
    <form 
      onSubmit={handleSubmit}
      className="bg-slate-800 p-6 rounded-lg shadow-md max-w-md mx-auto space-y-6"
    >
      <h2 className="text-xl font-bold text-slate-200 mb-4">Game Settings</h2>
      
      {/* Number Range */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-300">Number Range</h3>
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm text-slate-400 mb-1">Min</label>
            <input
              type="number"
              value={min}
              step={1}
              min={0}
              onChange={(e) => setMin(Number(e.target.value))}
              className="w-full h-10 bg-slate-700 text-slate-100 px-3 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm text-slate-400 mb-1">Max</label>
            <input
              type="number"
              value={max}
              step={1}
              min={0}
              onChange={(e) => setMax(Number(e.target.value))}
              className="w-full h-10 bg-slate-700 text-slate-100 px-3 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>
      </div>

      {/* Operators */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-slate-300">Operators</h3>
        <div className="grid grid-cols-2 gap-2">
          {(["+", "-", "*", "/"] as OperatorType[]).map((op) => {
            const active = ops[op]
            return (
              <button
                key={op}
                type="button"
                onClick={() => setOps(prev => ({ ...prev, [op]: !prev[op] }))}
                className={`
                  h-12 flex items-center justify-center rounded-md font-black text-xl transition
                  ${active 
                    ? "bg-orange-500 text-blue-700 shadow-lg" 
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                  }
                `}
              >
                {op}
              </button>
            )
          })}
        </div>
      </div>

      {/* Timing Settings */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-300">Timing</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Reload Time (sec)</label>
            <input
              type="number"
              value={timeSec}
              step={0.5}
              min={0.5}
              onChange={(e) => setTimeSec(Number(e.target.value))}
              className="w-full h-10 bg-slate-700 text-slate-100 px-3 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Game Time (sec)</label>
            <input
              type="number"
              value={gameTime}
              step={10}
              min={10}
              onChange={(e) => setGameTime(Number(e.target.value))}
              className="w-full h-10 bg-slate-700 text-slate-100 px-3 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>
      </div>

      {/* Apply Button */}
      <button
        type="submit"
        className="w-full bg-orange-500 hover:bg-orange-600 text-blue-700 py-3 rounded font-semibold transition mt-4"
      >
        Apply Settings & Start Game
      </button>
    </form>
  )
}
