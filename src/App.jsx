import { useState } from "react";
import axios from "axios";

function App() {
  const [goal, setGoal] = useState("");
  const [time, setTime] = useState(15);
  const [energy, setEnergy] = useState("medium");
  const [result, setResult] = useState("");

  const getNextMove = async () => {
    const res = await axios.post("http://localhost:5000/next", {
      goalName: goal,
      time: Number(time),
      energy,
    });

    if (res.data.message) {
      setResult(res.data.message);
    } else {
      setResult(res.data.title);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Next Move</h1>

      <input
        placeholder="Enter goal (learn react / get fit)"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />

      <br />
      <br />

      <select onChange={(e) => setTime(Number(e.target.value))}>
        <option value={15}>15 min</option>
        <option value={30}>30 min</option>
        <option value={60}>1 hour</option>
      </select>

      <br />
      <br />

      <select onChange={(e) => setEnergy(e.target.value)}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <br />
      <br />

      <button onClick={getNextMove}>What should I do?</button>

      <h2 style={{ marginTop: "40px" }}>{result}</h2>
    </div>
  );
}

export default App;
