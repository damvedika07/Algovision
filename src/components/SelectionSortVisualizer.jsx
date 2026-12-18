
import { useState, useEffect } from "react";

function SelectionSortVisualizer() {
  const initialArray = [64, 25, 12, 22, 11, 50, 30];

  const [array, setArray] = useState(initialArray);
  const [i, setI] = useState(0);
  const [j, setJ] = useState(1);
  const [minIndex, setMinIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(700);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [message, setMessage] = useState("Press Start to begin sorting.");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!running || finished) return;

    const timer = setTimeout(() => {
      if (i >= array.length - 1) {
        setRunning(false);
        setFinished(true);
        setMessage("Array sorted successfully!");
        return;
      }

      if (j < array.length) {
        setComparisons((prev) => prev + 1);

        if (array[j] < array[minIndex]) {
          setMinIndex(j);
          setMessage(`${array[j]} is the new minimum value.`);
        } else {
          setMessage(`${array[j]} is compared with ${array[minIndex]}.`);
        }

        setJ((prev) => prev + 1);
      } else {
        const newArray = [...array];

        if (minIndex !== i) {
          [newArray[i], newArray[minIndex]] = [
            newArray[minIndex],
            newArray[i],
          ];

          setArray(newArray);
          setSwaps((prev) => prev + 1);
          setMessage(`Swapped ${newArray[minIndex]} and ${newArray[i]}.`);
        } else {
          setMessage(`${array[i]} is already in its correct position.`);
        }

        setI((prev) => prev + 1);
        setJ(i + 2);
        setMinIndex(i + 1);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [running, finished, array, i, j, minIndex, speed]);

  function reset() {
    setRunning(false);
    setArray(initialArray);
    setI(0);
    setJ(1);
    setMinIndex(0);
    setComparisons(0);
    setSwaps(0);
    setFinished(false);
    setMessage("Press Start to begin sorting.");
  }

  function generateArray() {
    setRunning(false);

    const newArray = Array.from(
      { length: 7 },
      () => Math.floor(Math.random() * 90) + 10
    );

    setArray(newArray);
    setI(0);
    setJ(1);
    setMinIndex(0);
    setComparisons(0);
    setSwaps(0);
    setFinished(false);
    setMessage("New array generated. Ready to sort!");
  }

  return (
    <div className="home-content">
      <h2>Selection Sort Visualizer</h2>

      <p className="section-description">
        Selection Sort finds the smallest element and places it
        in its correct position.
      </p>

      <div className="stats">
        <div className="category-card">
          <h3>{comparisons}</h3>
          <p>Comparisons</p>
        </div>

        <div className="category-card">
          <h3>{swaps}</h3>
          <p>Swaps</p>
        </div>

        <div className="category-card">
          <h3>{finished ? "Completed" : `Pass ${i + 1}`}</h3>
          <p>Current Progress</p>
        </div>
      </div>

      <div className="visualizer-bars">
        {array.map((value, index) => {
          const isSorted = finished || index < i;
          const isActive = running && (index === j || index === minIndex);

          return (
            <div className="bar-container" key={index}>
              <div
                className="bar"
                style={{
                  height: `${value * 2.5}px`,
                  background: isSorted
                    ? "#22c55e"
                    : isActive
                    ? "#f59e0b"
                    : "#0ea5e9",
                }}
              >
                {value}
              </div>
              <span>{index}</span>
            </div>
          );
        })}
      </div>

      <div className="visualizer-controls">
        <button
          className="explore-btn"
          onClick={() => {
            if (finished) reset();
            else setRunning(!running);
          }}
        >
          {running ? "Pause" : finished ? "Restart" : "Start"}
        </button>

        <button className="explore-btn" onClick={reset}>
          Reset
        </button>

        <button className="explore-btn" onClick={generateArray}>
          Generate New Array
        </button>
      </div>

      <div className="speed-control">
        <label>Animation Speed</label>
        <input
          type="range"
          min="100"
          max="1500"
          step="100"
          value={1600 - speed}
          onChange={(e) => setSpeed(1600 - Number(e.target.value))}
        />
        <span>{speed} ms</span>
      </div>

      <div className="message-box">
        <h3>Algorithm Explanation</h3>
        <p>{message}</p>
      </div>
    </div>
  );
}

export default SelectionSortVisualizer;
