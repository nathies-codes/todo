const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const titles = [
  "Buy groceries",
  "Finish MERN project",
  "Practice typing",
  "Feed the kittens",
  "Work on portfolio",
  "Write unit tests",
  "Review pull requests"
];

const descriptions = [
  "This needs to be done today.",
  "High priority task.",
  "Finish before the weekend.",
  "Should not be delayed.",
  "Keep track of progress.",
  "Review again after completion."
];

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateTodo() {
  return {
    id: Math.floor(Math.random() * 100000),
    title: randomItem(titles),
    description: randomItem(descriptions)
  };
}

app.get("/todos", (req, res) => {
  const todos = Array.from({ length: 5 }).map(() => generateTodo());

  // 👇 THIS is what your frontend needs
  res.json({
    todos: todos
  });
});

app.listen(4000, () => console.log("Server running on port 4000"));
