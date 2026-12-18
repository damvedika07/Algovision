
import { useState, useEffect } from "react";

const initialArray = [10, 20, 30, 40, 50, 60, 70];

function SearchVisualizer({ algorithm, title }) {
  const [array, setArray] = useState(initialArray);
  const [target, setTarget] = useState("50");
  const [index, setIndex] = useState(0);
  const [low, setLow] = useState(0);
  const [high, setHigh] = useState(initialArray.length - 1);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [foundIndex, setFoundIndex] = useState(-1);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [speed, setSpeed] = useState(700);
  const [comparisons, setComparisons] = useState(0);
  const [message, setMessage] = useState("Enter a target and press Start.");

  useEffect(() => {
    if (!running || finished) return;

    const timer = setTimeout(() => {
      const value = Number(target);

      if (algorithm === "linear") {
        if (index >= array.length) {
          setRunning(false);
          setFinished(true);
          setMessage(`${value} was not found in the array.`);
          return;
        }

        setCurrentIndex(index);
        setComparisons((prev) => prev + 1);

        if (array[index] === value) {
          setFoundIndex(index);
          setRunning(false);
          setFinished(true);
          setMessage(`${value} found at index ${index}!`);
        } else {
          setMessage(
            `Checking ${array[index]}. It does not match ${value}.`
          );
          setIndex((prev) => prev + 1);
        }
      }

      if (algorithm === "binary") {
        if (low > high) {
          setRunning(false);
          setFinished(true);
          setMessage(`${value} was not found in the array.`);
          return;
        }

        const mid = Math.floor((low + high) / 2);
        setCurrentIndex(mid);
        setComparisons((prev) => prev + 1);

        if (array[mid] === value) {
          setFoundIndex(mid);
          setRunning(false);
          setFinished(true);
          setMessage(`${value} found at index ${mid}!`);
        } else if (array[mid] < value) {
          setMessage(
            `${array[mid]} is smaller than ${value}. Searching the right half.`
          );
          setLow(mid + 1);
        } else {
          setMessage(
            `${array[mid]} is greater than ${value}. Searching the left half.`
          );
          setHigh(mid - 1);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [running, finished, algorithm, array, target, index, low, high, speed]);

  function reset() {
    setRunning(false);
    setIndex(0);
    setLow(0);
    setHigh(array.length - 1);
    setCurrentIndex(-1);
    setFoundIndex(-1);
    setComparisons(0);
    setFinished(false);
    setMessage("Enter a target and press Start.");
  }

  function generateArray() {
    const numbers = new Set();

    while (numbers.size < 7) {
      numbers.add(Math.floor(Math.random() * 90) + 10);
    }

    const newArray = [...numbers].sort((a, b) => a - b);

    setArray(newArray);
    setTarget("50");
    setIndex(0);
    setLow(0);
    setHigh(newArray.length - 1);
    setCurrentIndex(-1);
    setFoundIndex(-1);
    setRunning(false);
    setFinished(false);
    setComparisons(0);
    setMessage("New sorted array generated. Press Start.");
  }

  function startSearch() {
    if (target.trim() === "" || !Number.isFinite(Number(target))) {
      setMessage("Please enter a valid number.");
      return;
    }

    if (finished) {
      reset();
      return;
    }

    setRunning(true);
  }

  return (
    <div className="home-content">
      <h2>{title} Visualizer</h2>

      <p className="section-description">
        {algorithm === "linear"
          ? "Linear Search checks each element one by one until the target is found."
          : "Binary Search repeatedly divides a sorted array into halves to find the target."}
      </p>

      <div className="visualizer-controls">
        <label>Search Target:</label>
        <input
          type="number"
          value={target}
          onChange={(e) => {
            setTarget(e.target.value);
            reset();
          }}
          disabled={running}
        />
      </div>

      <div className="stats">
        <div className="category-card">
          <h3>{comparisons}</h3>
          <p>Comparisons</p>
        </div>

        <div className="category-card">
          <h3>{foundIndex !== -1 ? "Found" : finished ? "Not Found" : "Searching"}</h3>
          <p>Search Status</p>
        </div>

        <div className="category-card">
          <h3>{algorithm === "linear" ? index : `${low} - ${high}`}</h3>
          <p>{algorithm === "linear" ? "Current Index" : "Search Range"}</p>
        </div>
      </div>

      <div className="visualizer-bars">
        {array.map((value, i) => (
          <div className="bar-container" key={i}>
            <div
              className="bar"
              style={{
                height: `${value * 2.5}px`,
                background:
                  foundIndex === i
                    ? "#22c55e"
                    : currentIndex === i
                    ? "#f59e0b"
                    : "#0ea5e9",
              }}
            >
              {value}
            </div>
            <span>{i}</span>
          </div>
        ))}
      </div>

      <div className="visualizer-controls">
        <button
          className="explore-btn"
          onClick={startSearch}
          disabled={running}
        >
          {running ? "Running..." : finished ? "Restart" : "Start"}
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

export default SearchVisualizer;
