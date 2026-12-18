
import { useState, useEffect } from "react";

function BubbleSortVisualizer() {
  const initialArray = [45, 20, 70, 10, 55, 30, 85];

  const [array, setArray] = useState(initialArray);
  const [i, setI] = useState(0);
  const [j, setJ] = useState(0);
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

      if (j >= array.length - i - 1) {
        setI((prev) => prev + 1);
        setJ(0);
        setMessage(`Pass ${i + 1} completed.`);
        return;
      }

      const newArray = [...array];

      setComparisons((prev) => prev + 1);

      if (newArray[j] > newArray[j + 1]) {
        [newArray[j], newArray[j + 1]] = [
          newArray[j + 1],
          newArray[j],
        ];

        setArray(newArray);
        setSwaps((prev) => prev + 1);
        setMessage(
          `${newArray[j]} and ${newArray[j + 1]} were swapped.`
        );
      } else {
        setMessage(
          `${newArray[j]} and ${newArray[j + 1]} are already in order.`
        );
      }

      setJ((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [running, finished, array, i, j, speed]);

  function reset() {
    setRunning(false);
    setArray(initialArray);
    setI(0);
    setJ(0);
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
    setJ(0);
    setComparisons(0);
    setSwaps(0);
    setFinished(false);
    setMessage("New array generated. Ready to sort!");
  }

  return (
    <div className="home-content">
      <h2>Bubble Sort Visualizer</h2>

      <p className="section-description">
        Bubble Sort compares adjacent elements and swaps them
        when they are in the wrong order.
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
          const isActive = running && (index === j || index === j + 1);
          const isSorted = finished || index >= array.length - i;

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

export default BubbleSortVisualizer;
