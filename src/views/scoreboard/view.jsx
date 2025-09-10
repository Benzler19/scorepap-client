import { useEffect, useState } from "react";
import io from "socket.io-client";
import GROBAL from "../../GLOBAL";
const socket = io.connect(`${GROBAL.BASE_SERVER.URL}`);

export default function DisplayPage() {
  const [score, setScore] = useState({ teamA: 0, teamB: 0 });

  useEffect(() => {
    socket.on("scoreUpdate", (data) => {
      setScore(data);
    });
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white text-3xl">
      <div>Team A: {score.teamA}</div>
      <div>Team B: {score.teamB}</div>
    </div>
  );
}