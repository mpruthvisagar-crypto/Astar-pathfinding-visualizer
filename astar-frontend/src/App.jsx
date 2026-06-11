import { useState } from "react";
import axios from "axios";
import "./App.css";

const ROWS = 20;
const COLS = 20;

function App() {
  const createGrid = () => {
    const grid = [];

    for (let row = 0; row < ROWS; row++) {
      const currentRow = [];

      for (let col = 0; col < COLS; col++) {
        currentRow.push({
          row,
          col,
          isStart: false,
          isGoal: false,
          isWall: false,
          isPath: false,
          isVisited: false,
        });
      }

      grid.push(currentRow);
    }

    return grid;
  };

  const [grid, setGrid] = useState(createGrid());

  const [mode, setMode] = useState("wall");

  const [start, setStart] = useState(null);

  const [goal, setGoal] = useState(null);

  const [time, setTime] = useState(null);

  const [pathLength, setPathLength] = useState(null);

  const handleCellClick = (row, col) => {
    const newGrid = [...grid];

    const cell = newGrid[row][col];

    if (mode === "start") {
      if (start) {
        newGrid[start[0]][start[1]].isStart = false;
      }

      cell.isStart = true;

      setStart([row, col]);
    } else if (mode === "goal") {
      if (goal) {
        newGrid[goal[0]][goal[1]].isGoal = false;
      }

      cell.isGoal = true;

      setGoal([row, col]);
    } else {
      if (!cell.isStart && !cell.isGoal) {
        cell.isWall = !cell.isWall;
      }
    }

    setGrid([...newGrid]);
  };

  const clearGrid = () => {
    setGrid(createGrid());

    setStart(null);

    setGoal(null);

    setTime(null);

    setPathLength(null);
  };

  const runAStar = async () => {
    if (!start || !goal) {
      alert("Select Start and Goal");

      return;
    }

    const walls = [];

    grid.forEach((row) => {
      row.forEach((cell) => {
        if (cell.isWall) {
          walls.push([cell.row, cell.col]);
        }
      });
    });

    const response = await axios.post("http://127.0.0.1:5000/find-path", {
      start,
      goal,
      walls,
    });

    const newGrid = [...grid];

    response.data.visited.forEach(([r, c]) => {
      if (!newGrid[r][c].isStart && !newGrid[r][c].isGoal) {
        newGrid[r][c].isVisited = true;
      }
    });

    response.data.path.forEach(([r, c]) => {
      if (!newGrid[r][c].isStart && !newGrid[r][c].isGoal) {
        newGrid[r][c].isPath = true;
      }
    });

    setGrid([...newGrid]);

    setTime(response.data.time);

    setPathLength(response.data.path_length);
  };

  return (
    <div className="container">
      <h1>A* Pathfinding Visualizer</h1>

      <div className="buttons">
        <button onClick={() => setMode("start")}>Set Start</button>

        <button onClick={() => setMode("goal")}>Set Goal</button>

        <button onClick={() => setMode("wall")}>Add Walls</button>

        <button onClick={runAStar}>Run A*</button>

        <button onClick={clearGrid}>Clear</button>
      </div>

      <div className="info">
        {time && (
          <>
            <p>
              Execution Time:
              {time.toFixed(6)} sec
            </p>

            <p>
              Path Length:
              {pathLength}
            </p>
          </>
        )}
      </div>

      <div className="grid">
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => {
            let className = "cell";

            if (cell.isStart) className += " start";
            else if (cell.isGoal) className += " goal";
            else if (cell.isWall) className += " wall";
            else if (cell.isPath) className += " path";
            else if (cell.isVisited) className += " visited";

            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={className}
                onClick={() => handleCellClick(rowIndex, colIndex)}
              />
            );
          }),
        )}
      </div>
    </div>
  );
}

export default App;
