
import { useState, useEffect } from "react";

const initialArray = [45, 20, 70, 10, 55, 30, 85];

function buildSteps(original, algorithm) {
  const arr = [...original];
  const steps = [];
  let comparisons = 0;
  let swaps = 0;

  function save(active, message) {
    steps.push({
      array: [...arr],
      active: [...active],
      message,
      comparisons,
      swaps,
    });
  }

  if (algorithm === "merge") {
    function mergeSort(left, right) {
      if (left >= right) return;

      const mid = Math.floor((left + right) / 2);

      mergeSort(left, mid);
      mergeSort(mid + 1, right);

      const temp = [];
      let a = left;
      let b = mid + 1;

      while (a <= mid && b <= right) {
        comparisons++;

        if (arr[a] <= arr[b]) {
          temp.push(arr[a++]);
        } else {
          temp.push(arr[b++]);
        }
      }

      while (a <= mid) temp.push(arr[a++]);
      while (b <= right) temp.push(arr[b++]);

      for (let k = 0; k < temp.length; k++) {
        arr[left + k] = temp[k];
        swaps++;
        save([left + k], `Placed ${temp[k]} in its sorted position.`);
      }
    }

    mergeSort(0, arr.length - 1);
  }

  if (algorithm === "heap") {
    function heapify(size, root) {
      let largest = root;
      const left = 2 * root + 1;
      const right = 2 * root + 2;

      if (left < size) {
        comparisons++;
        if (arr[left] > arr[largest]) largest = left;
      }

      if (right < size) {
        comparisons++;
        if (arr[right] > arr[largest]) largest = right;
      }

      if (largest !== root) {
        [arr[root], arr[largest]] = [arr[largest], arr[root]];
        swaps++;
        save([root, largest], "Swapped to maintain the max heap.");
        heapify(size, largest);
      }
    }

    for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
      heapify(arr.length, i);
    }

    for (let i = arr.length - 1; i > 0; i--) {
      [arr[0], arr[i]] = [arr[i], arr[0]];
      swaps++;
      save([0, i], `${arr[i]} placed in its correct position.`);
      heapify(i, 0);
    }
  }

  if (algorithm === "quick") {
    function partition(low, high) {
      const pivot = arr[high];
      let i = low - 1;

      for (let j = low; j < high; j++) {
        comparisons++;
        save([j, high], `Comparing ${arr[j]} with pivot ${pivot}.`);

        if (arr[j] <= pivot) {
          i++;

          if (i !== j) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            swaps++;
            save([i, j], "Swapped elements around the pivot.");
          }
        }
      }

      if (i + 1 !== high) {
        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        swaps++;
      }

      save([i + 1], `Pivot ${pivot} placed in its correct position.`);
      return i + 1;
    }

    function quickSort(low, high) {
      if (low < high) {
        const pivotIndex = partition(low, high);
        quickSort(low, pivotIndex - 1);
        quickSort(pivotIndex + 1, high);
      }
    }

    quickSort(0, arr.length - 1);
  }

  save([], "Array sorted successfully!");
  return steps;
}

function SortingVisualizer({ algorithm, title }) {
  const [array, setArray] = useState(initialArray);
  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [speed, setSpeed] = useState(700);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [active, setActive] = useState([]);
  const [message, setMessage] = useState("Press Start to begin sorting.");

  useEffect(() => {
    if (!running) return;

    const timer = setTimeout(() => {
      if (stepIndex >= steps.length) {
        setRunning(false);
        setFinished(true);
        return;
      }

      const step = steps[stepIndex];

      setArray(step.array);
      setActive(step.active);
      setMessage(step.message);
      setComparisons(step.comparisons);
      setSwaps(step.swaps);
      setStepIndex((prev) => prev + 1);

      if (stepIndex === steps.length - 1) {
        setRunning(false);
        setFinished(true);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [running, steps, stepIndex, speed]);

  function startSorting() {
    if (finished) {
      reset();
      return;
    }

    if (steps.length === 0) {
      const newSteps = buildSteps(array, algorithm);
      setSteps(newSteps);
      setStepIndex(0);
    }

    setRunning(true);
  }

  function reset() {
    setRunning(false);
    setArray(initialArray);
    setSteps([]);
    setStepIndex(0);
    setFinished(false);
    setComparisons(0);
    setSwaps(0);
    setActive([]);
    setMessage("Press Start to begin sorting.");
  }

  function generateArray() {
    setRunning(false);

    const newArray = Array.from(
      { length: 7 },
      () => Math.floor(Math.random() * 90) + 10
    );

    setArray(newArray);
    setSteps([]);
    setStepIndex(0);
    setFinished(false);
    setComparisons(0);
    setSwaps(0);
    setActive([]);
    setMessage("New array generated. Ready to sort!");
  }

  return (
    <div className="home-content">
      <h2>{title} Visualizer</h2>

      <p className="section-description">
        Watch {title} arrange elements step by step.
      </p>

      <div className="stats">
        <div className="category-card">
          <h3>{comparisons}</h3>
          <p>Comparisons</p>
        </div>

        <div className="category-card">
          <h3>{swaps}</h3>
          <p>Operations</p>
        </div>

        <div className="category-card">
          <h3>{finished ? "Completed" : `${stepIndex}/${steps.length}`}</h3>
          <p>Progress</p>
        </div>
      </div>

      <div className="visualizer-bars">
        {array.map((value, index) => (
          <div className="bar-container" key={index}>
            <div
              className="bar"
              style={{
                height: `${value * 2.5}px`,
                background: finished
                  ? "#22c55e"
                  : active.includes(index)
                  ? "#f59e0b"
                  : "#0ea5e9",
              }}
            >
              {value}
            </div>
            <span>{index}</span>
          </div>
        ))}
      </div>

      <div className="visualizer-controls">
        <button className="explore-btn" onClick={startSorting}>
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

export default SortingVisualizer;
