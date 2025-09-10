import { useState } from "react";
import io from "socket.io-client";
import GROBAL from "../../GLOBAL";
const socket = io.connect(`${GROBAL.BASE_SERVER.URL}`);

export default function ControlPage() {
  const [score, setScore] = useState({ teamA: 0, teamB: 0 });

  const updateScore = (team, value) => {
    const newScore = { ...score, [team]: score[team] + value };
    setScore(newScore);
    socket.emit("scoreUpdate", newScore);
  };
console.log('score', score)
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 text-xl gap-4">
      <div>Control Score</div>
      <div className="flex gap-4">
        <button onClick={() => updateScore("teamA", 1)} className="px-4 py-2 bg-blue-500 text-white">+1 Team A</button>
        <button onClick={() => updateScore("teamB", 1)} className="px-4 py-2 bg-red-500 text-white">+1 Team B</button>
      </div>
    </div>
  );
}