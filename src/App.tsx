import { useState } from "react";
import Task from "./components/Task";
import SettingsMenu from "./components/SettingsMenu";
import type { Settings } from "./components/SettingsMenu";

export default function App() {
  const [settings, setSettings] = useState<Settings>({
    min: 1,
    max: 9,
    operators: ["+", "-", "*", "/"],
    timeToReload: 2,
    gameTime: 100,
  });
  const [gameStarted, setGameStarted] = useState(false);

  const handleSettingsSubmit = (newSettings: Settings) => {
    setSettings(newSettings);
    setGameStarted(true);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 flex flex-col">
      {!gameStarted ? (
        <SettingsMenu initial={settings} onChange={handleSettingsSubmit} />
      ) : (
        <div className="flex flex-col h-full">
          <div className="flex-grow flex items-center justify-center">
            <Task {...settings} />
          </div>
        </div>
      )}
    </div>
  );
}
