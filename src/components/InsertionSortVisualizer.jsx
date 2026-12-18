
import { useState, useEffect } from "react";

function InsertionSortVisualizer() {
  const initialArray = [45, 20, 70, 10, 55, 30, 85];

  const [array, setArray] = useState(initialArray);
  const [i, setI] = useState(1);
  const [j, setJ] = useState(0);
  const [keyValue, setKeyValue] = useState(null);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(700);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [message, setMessage] = useState("Press Start to begin sorting.");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!running || finished) return;

    const timer = setTimeout(() => {
      if (i >= array.length) {
        setRunning(false);
        setFinished(true);
        setMessage("Array sorted successfully!");
        return;
      }

      if (keyValue === null) {
        setKeyValue(array[i]);
        setJ(i - 1);
        setMessage(`Selected ${array[i]} as the key.`);
        return;
      }

      if (j >= 0 && array[j] > keyValue) {
        const newArray = [...array];
        newArray[j + 1] = newArray[j];

        setArray(newArray);
        setComparisons((prev) => prev + 1);
        setSwaps((prev) => prev + 1);
        setMessage(`${newArray[j + 1]} shifted one position to the right.`);
        setJ((prev) => prev - 1);
      } else {
        const newArray = [...array];
        newArray[j + 1] = keyValue;

        setArray(newArray);
        setComparisons((prev) =>
          j >= 0 ? prev + 1 : prev
        );
        setMessage(`${keyValue} inserted at position ${j + 1}.`);
        setI((prev) => prev + 1);
        setKeyValue(null);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [running, finished, array, i, j, keyValue, speed]);

  function reset() {
    setRunning(false);
    setArray(initialArray);
    setI(1);
    setJ(0);
    setKeyValue(null);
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
    setI(1);
    setJ(0);
    setKeyValue(null);
    setComparisons(0);
    setSwaps(0);
    setFinished(false);
    setMessage("New array generated. Ready to sort!");
  }

  return (
    <div className="home-content">
      <h2>Insertion Sort Visualizer</h2>

      <p className="section-description">
        Insertion Sort takes one element at a time and inserts it
        into its correct position in the sorted portion.
      </p>

      <div className="stats">
        <div className="category-card">
          <h3>{comparisons}</h3>
          <p>Comparisons</p>
        </div>

        <div className="category-card">
          <h3>{swaps}</h3>
          <p>Shifts</p>
        </div>

        <div className="category-card">
          <h3>{finished ? "Completed" : `Pass ${i}`}</h3>
          <p>Current Progress</p>
        </div>
      </div>

      <div className="visualizer-bars">
        {array.map((value, index) => {
          const isSorted = finished || index < i;
          const isActive = running && (index === j || index === i);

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

export default InsertionSortVisualizer;
