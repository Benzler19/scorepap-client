import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import GROBAL from "../../GLOBAL";
import { MatchModel } from "../../models";
const socket = io.connect(`${GROBAL.BASE_SERVER.URL}`);
const match_model = new MatchModel();

const View = () => {
  // const [score, setScore] = useState({ teamA: 0, teamB: 0 });
 const [state, setState] = useState({
    team_a: "",
    team_b: "",
    score_a: "",
    score_b: "",
    set_a: "",
    set_b: "",
    team_win: "",
    type: "",
  });
  const [isCover, setIsCover] = useState(
  JSON.parse(localStorage.getItem("isCover")) || false
);


  const fetchData = async () => {
    try {
      const match = await match_model.getMatchBy();
      const newState = { ...match.data[0] };
      setState(newState);
    } catch (err) {
      console.error("❌ Fetch match failed", err);
    }
  };

  useEffect(() => {
    fetchData();

    socket.on("connect", () => {
      console.log("✅ Socket connected:", socket.id);
    });

    socket.on("scoreUpdate", () => {
      console.log("🎯 scoreUpdate received");
      fetchData();
    });

    return () => {
      socket.off("scoreUpdate");
    };
  }, []);

  useEffect(() => {
  const interval = setInterval(() => {
    const latest = JSON.parse(localStorage.getItem("isCover")) || false;
    setIsCover(latest);
  }, 500); // ตรวจสอบทุก 0.5 วิ

  return () => clearInterval(interval);
}, []);

  return (
    // <div className="fixed w-screen h-screen box-border bg-[url('/img/bg-wall.jpg')] bg-cover bg-origin-padding bg-no-repeat bg-center">
    //   <div className="grid grid-cols-[50%_50%] grid-rows-[60%_30%] gap-4 text-[#CD0000]">
    //     <div
    //       className="flex justify-center items-center text-9xl text-black mt-[60vh] font-black"
    //       style={{
    //         WebkitTextStroke: "5px white",
    //       }}
    //     >
    //       {state.score_a}
    //     </div>
    //     <div
    //       className="flex justify-center items-center text-9xl text-black mt-[60vh] font-black"
    //       style={{
    //         WebkitTextStroke: "5px white",
    //       }}
    //     >
    //       {state.score_b}
    //     </div>
    //   </div>

    //   <div className="grid grid-cols-[34%_32%_34%] grid-rows-[60%_30%]">
    //     <div className="row-span-2 h-full mt-6">
    //       <div className=" flex justify-end items-center text-2xl h-full text-black translate-x-18 font-black">
    //         {state.team_a}
    //       </div>
    //     </div>
    //     <div className="row-span-2 h-full mt-8 pl-18">
    //       <div className=" flex justify-start items-center text-3xl h-full text-white font-black -translate-y-19" >
    //         {state.type}
    //       </div>
    //     </div>
    //     <div className="row-span-2 h-full mt-6">
    //       <div className=" flex justify-start items-center text-2xl h-full text-black -translate-x-19 font-black">
    //         {state.team_b}
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <div className="w-screen h-screen fixed">
    {isCover ? (
      <div className="w-full h-full bg-[url('/img/banner.jpg')] bg-cover bg-center bg-no-repeat" />
    ) : (
      <div className="w-full h-full bg-[url('/img/bg-val-2.jpg')] bg-cover bg-center bg-no-repeat">
        <div className="fixed w-screen h-screen box-border bg-[url('/img/bg-val-2.jpg')] bg-cover bg-origin-padding bg-no-repeat bg-center">
      <div className="grid grid-cols-[50%_50%] grid-rows-[60%_30%] gap-4 text-[#CD0000]">
        <div
          className="flex justify-center items-center text-9xl text-black mt-[60vh] font-black"
          style={{
            WebkitTextStroke: "5px white",
          }}
        >
          {state.score_a}
        </div>
        <div
          className="flex justify-center items-center text-9xl text-black mt-[60vh] font-black"
          style={{
            WebkitTextStroke: "5px white",
          }}
        >
          {state.score_b}
        </div>
      </div>

      <div className="grid grid-cols-[34%_32%_34%] grid-rows-[60%_30%]">
        <div className="row-span-2 h-full mt-6">
          <div className=" flex justify-end items-center text-2xl h-full text-black translate-x-18 font-black">
            {state.team_a}
          </div>
        </div>
        <div className="row-span-2 h-full mt-8 pl-18">
          <div className=" flex justify-start items-center text-3xl h-full text-white font-black -translate-y-19" >
            {state.type}
          </div>
        </div>
        <div className="row-span-2 h-full mt-6">
          <div className=" flex justify-start items-center text-2xl h-full text-black -translate-x-19 font-black">
            {state.team_b}
          </div>
        </div>
      </div>
    </div>
      </div>
    )}
  </div>
  );
};

export default View;
