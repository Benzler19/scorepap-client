import React, { useState, useEffect } from "react";
import { Button, InputText, Dialog, Dropdown } from "primereact";
import { MatchModel } from "../../models";
import io from "socket.io-client";
import GROBAL from "../../GLOBAL";

const match_model = new MatchModel();

const View = () => {
  const [score, setScore] = useState({
    match_table_uuid: "9c948851-532e-479c-a221-ad6c4103dbf9",
    team_a: "ทีม 1",
    score_a: 0,
    set_a: 0,
    team_b: "ทีม 2",
    score_b: 0,
    set_b: 0,
    type: "",
  });
  const [data, setData] = useState({ team_a: "ทีม 1", team_b: "ทีม 2", type: "" });
  const [visible, setVisible] = useState(false);
  const [visible2, setVisible2] = useState(false);
  const [isCover, setIsCover] = useState(false);

  const typeName = [
    { id: 1, name: "เยาวชนชาย" },
    { id: 2, name: "เยาวชนหญิง" },
    { id: 3, name: "ประชาชนชาย" },
    { id: 4, name: "ประชาชนหญิง" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      const match = await match_model.getMatchBy();
      setScore(match.data[0]);
    };
    fetchData();
  }, []);

  const updateScore = (name, value) => {
    setScore((prev) => {
      const newValue = Math.max(0, prev[name] + value);
      const updated = { ...prev, [name]: newValue };
      match_model.updateMatchById(updated);
      return updated;
    });
  };

  const updateTeamNames = (teamA, teamB, type) => {
    const updated = { ...score, team_a: teamA, team_b: teamB, type: type };
    setScore(updated);
    match_model.updateMatchById(updated);
  };

  const footer = (
    <div>
      <Button label="ยกเลิก" icon="pi pi-times" onClick={() => setVisible(false)} className="p-button-text" />
      <Button
        label="ตกลง"
        icon="pi pi-check"
        autoFocus
        onClick={async () => {
          updateTeamNames(data.team_a, data.team_b, data.type);
          setVisible(false);
        }}
      />
    </div>
  );

  const footerReset = (
    <div>
      <Button label="ยกเลิก" icon="pi pi-times" onClick={() => setVisible(false)} className="p-button-text" />
      <Button
        label="ตกลง"
        icon="pi pi-check"
        autoFocus
        onClick={async () => {
          const resetScore = {
            ...score,
            score_a: 0,
            score_b: 0,
            set_a: 0,
            set_b: 0,
          };
          setScore(resetScore);
          await match_model.updateMatchById(resetScore);
          setVisible2(false);
        }}
      />
    </div>
  );

  const toggleView = () => {
    const next = !isCover;
    setIsCover(next);
    localStorage.setItem("isCover", JSON.stringify(next));
  };

  return (
    <div className="fixed w-screen h-screen grid grid-cols-[40%_10%_10%_37%] grid-rows-[20%_20%_5%_40%_5%] gap-4 bg-black text-[#CD0000]">
      <div className="col-span-2 flex justify-center items-center text-6xl text-white">{score.team_a}</div>
      <div className="col-span-2 flex justify-center items-center text-6xl text-white">{score.team_b}</div>
      <div className="row-span-3 pl-10 h-full">
        <div className=" flex justify-center items-center text-[18rem] bg-[#1C1C1C] rounded-xl h-full">{score.score_a}</div>
      </div>

      <div className="flex justify-center items-center text-8xl bg-[#1C1C1C] rounded-xl">{score.set_a}</div>
      <div className="flex justify-center items-center text-8xl bg-[#1C1C1C] rounded-xl">{score.set_b}</div>
      <div className="row-span-3 pr-10 h-full">
        <div className=" flex justify-center items-center text-[18rem] bg-[#1C1C1C] rounded-xl h-full">{score.score_b}</div>
      </div>
      <div className="col-span-1 flex justify-center items-top text-4xl gap-12">
        <Button icon="pi pi-minus" severity="danger" onClick={() => updateScore("set_a", -1)} disabled={score.set_a <= 0} />
        <Button icon="pi pi-plus" severity="info" onClick={() => updateScore("set_a", 1)} />
      </div>
      <div className="col-span-1 flex justify-center items-top text-4xl gap-12">
        <Button icon="pi pi-minus" severity="danger" onClick={() => updateScore("set_b", -1)} disabled={score.set_b <= 0} />
        <Button icon="pi pi-plus" severity="info" onClick={() => updateScore("set_b", 1)} />
      </div>
      <div className="col-span-2 flex flex-col gap-4">
        <Button
          icon="pi pi-pencil"
          severity="secondary"
          label="แก้ไขชื่อทีม"
          onClick={() => {
            setData({ team_a: score.team_a, team_b: score.team_b, type: score.type });
            setVisible(true);
          }}
        />
        <Button
          icon="pi pi-check"
          severity="success"
          label="จบการแข่งขัน (รีเซ็ตคะแนน)"
          onClick={() => {
            setVisible2(true);
          }}
        />
        <Button icon="pi pi-angle-double-right" severity="help" label={isCover ? "สลับไปหน้าคะแนน" : "สลับไปหน้าปก"} onClick={toggleView} />
      </div>

      <div className="col-span-1 flex justify-center items-top text-4xl gap-12">
        <Button icon="pi pi-minus" severity="danger" onClick={() => updateScore("score_a", -1)} disabled={score.score_a <= 0} />
        <Button icon="pi pi-plus" severity="info" onClick={() => updateScore("score_a", 1)} />
      </div>
      <div></div>
      <div></div>
      <div className="col-span-1 flex justify-center items-top text-4xl gap-12">
        <Button icon="pi pi-minus" severity="danger" onClick={() => updateScore("score_b", -1)} disabled={score.score_b <= 0} />
        <Button icon="pi pi-plus" severity="info" onClick={() => updateScore("score_b", 1)} />
      </div>
      <Dialog
        header="แก้ไขชื่อทีม"
        visible={visible}
        style={{ width: "50vw" }}
        onHide={() => {
          if (!visible) return;
          setVisible(false);
        }}
        footer={footer}
      >
        <div className="flex flex-col gap-3">
          <div>ชื่อทีมที่ 1</div>
          <div>
            <InputText value={data.team_a} className="w-full" onChange={(e) => setData({ ...data, team_a: e.target.value })} />
          </div>
          <div>ชื่อทีมที่ 2</div>
          <div>
            <InputText value={data.team_b} className="w-full" onChange={(e) => setData({ ...data, team_b: e.target.value })} />
          </div>
          <div>ประเภท</div>
          <div>
            <Dropdown
              value={data.type}
              onChange={(e) => setData({ ...data, type: e.value })}
              options={typeName}
              optionValue="name"
              optionLabel="name"
              placeholder="กรุณาเลือกประเภท"
              className="w-full"
            />
          </div>
        </div>
      </Dialog>
      <Dialog
        header="ต้องการจบการแข่งขัน"
        visible={visible2}
        style={{ width: "30vw" }}
        onHide={() => {
          if (!visible2) return;
          setVisible2(false);
        }}
        footer={footerReset}
      >
        <div className="flex flex-col gap-3">
          <div>หากจบการแข่งขันคะแนนทั้งหมดจะถูกรีเซ็ต</div>
        </div>
      </Dialog>
    </div>
  );
};

export default View;
