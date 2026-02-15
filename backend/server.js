const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const goals = {
  "learn react": [
    { title: "Watch Hooks tutorial", time: 15, difficulty: "low" },
    { title: "Build Counter App", time: 30, difficulty: "medium" },
    { title: "Build Todo App", time: 60, difficulty: "high" },
  ],
  "get fit": [
    { title: "Do 15 pushups", time: 15, difficulty: "low" },
    { title: "30 min workout", time: 30, difficulty: "medium" },
    { title: "1 hr full body training", time: 60, difficulty: "high" },
  ],
};

app.post("/next", (req, res) => {
  const { goalName, time, energy } = req.body;

  const tasks = goals[goalName.toLowerCase()];
  if (!tasks) {
    return res.json({ message: "Goal not found" });
  }

  const filtered = tasks.filter((task) => {
    if (task.time > time) return false;
    if (energy === "low" && task.difficulty !== "low") return false;
    if (energy === "medium" && task.difficulty === "high") return false;
    return true;
  });

  if (filtered.length === 0) {
    return res.json({ message: "No suitable task found" });
  }

  res.json(filtered[0]);
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
