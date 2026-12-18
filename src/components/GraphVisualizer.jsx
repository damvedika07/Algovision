
import { useState } from "react";

const nodes = [
  { id: "A", x: 70, y: 150 },
  { id: "B", x: 200, y: 65 },
  { id: "C", x: 200, y: 235 },
  { id: "D", x: 370, y: 65 },
  { id: "E", x: 370, y: 235 },
  { id: "F", x: 530, y: 150 },
];

const edges = [
  ["A", "B", 4],
  ["A", "C", 2],
  ["B", "C", 1],
  ["B", "D", 5],
  ["C", "D", 8],
  ["C", "E", 10],
  ["D", "E", 2],
  ["D", "F", 6],
  ["E", "F", 3],
];

const graph = {
  A: ["B", "C"],
  B: ["A", "C", "D"],
  C: ["A", "B", "D", "E"],
  D: ["B", "C", "E", "F"],
  E: ["C", "D", "F"],
  F: ["D", "E"],
};

function buildTraversal(type) {
  const visited = new Set();
  const order = [];

  function dfs(node) {
    visited.add(node);
    order.push(node);

    graph[node].forEach((neighbor) => {
      if (!visited.has(neighbor)) dfs(neighbor);
    });
  }

  if (type === "bfs") {
    const queue = ["A"];
    visited.add("A");

    while (queue.length) {
      const node = queue.shift();
      order.push(node);

      graph[node].forEach((neighbor) => {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      });
    }
  } else {
    dfs("A");
  }

  return order;
}

function buildDijkstra() {
  const distances = {
    A: 0, B: Infinity, C: Infinity,
    D: Infinity, E: Infinity, F: Infinity,
  };

  const visited = new Set();
  const steps = [];

  while (visited.size < nodes.length) {
    let current = null;

    Object.keys(distances).forEach((node) => {
      if (
        !visited.has(node) &&
        (current === null || distances[node] < distances[current])
      ) {
        current = node;
      }
    });

    if (current === null || distances[current] === Infinity) break;

    visited.add(current);

    graph[current].forEach((neighbor) => {
      if (visited.has(neighbor)) return;

      const edge = edges.find(
        ([a, b]) =>
          (a === current && b === neighbor) ||
          (a === neighbor && b === current)
      );

      const candidate = distances[current] + edge[2];

      if (candidate < distances[neighbor]) {
        distances[neighbor] = candidate;
      }
    });

    steps.push({
      current,
      visited: [...visited],
      distances: { ...distances },
    });
  }

  return steps;
}

function GraphVisualizer({ algorithm, title }) {
  const [step, setStep] = useState(0);

  const traversal =
    algorithm === "bfs" || algorithm === "dfs"
      ? buildTraversal(algorithm)
      : [];

  const dijkstraSteps =
    algorithm === "dijkstra" ? buildDijkstra() : [];

  const totalSteps =
    algorithm === "dijkstra"
      ? dijkstraSteps.length
      : traversal.length;

  const visited =
    algorithm === "dijkstra"
      ? dijkstraSteps[step - 1]?.visited || []
      : traversal.slice(0, step);

  const current =
    algorithm === "dijkstra"
      ? dijkstraSteps[step - 1]?.current
      : traversal[step - 1];

  const distances =
    algorithm === "dijkstra"
      ? dijkstraSteps[step - 1]?.distances
      : null;

  function reset() {
    setStep(0);
  }

  return (
    <div className="home-content">
      <h2>{title} Visualizer</h2>

      <p className="section-description">
        {algorithm === "bfs"
          ? "Explore the graph level by level using a queue."
          : algorithm === "dfs"
          ? "Explore one path deeply before backtracking."
          : "Find the shortest distances from starting node A."}
      </p>

      <div className="stats">
        <div className="category-card">
          <h3>{step}/{totalSteps}</h3>
          <p>Progress</p>
        </div>

        <div className="category-card">
          <h3>{current || "—"}</h3>
          <p>Current Node</p>
        </div>
      </div>

      <div className="graph-container">
        <svg viewBox="0 0 600 300" className="graph-svg">
          {edges.map(([a, b, weight]) => {
            const start = nodes.find((node) => node.id === a);
            const end = nodes.find((node) => node.id === b);

            return (
              <g key={`${a}-${b}`}>
                <line
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  stroke="#64748b"
                  strokeWidth="3"
                />
                <text
                  x={(start.x + end.x) / 2}
                  y={(start.y + end.y) / 2 - 8}
                  fill="white"
                  fontSize="14"
                  textAnchor="middle"
                >
                  {weight}
                </text>
              </g>
            );
          })}

          {nodes.map((node) => (
            <g key={node.id}>
              <circle
                cx={node.x}
                cy={node.y}
                r="25"
                fill={
                  current === node.id
                    ? "#f59e0b"
                    : visited.includes(node.id)
                    ? "#22c55e"
                    : "#0ea5e9"
                }
                stroke="white"
                strokeWidth="2"
              />
              <text
                x={node.x}
                y={node.y + 6}
                textAnchor="middle"
                fill="white"
                fontSize="18"
                fontWeight="bold"
              >
                {node.id}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="message-box">
        <h3>{algorithm === "dijkstra" ? "Shortest Distances from A" : "Traversal Order"}</h3>

        {algorithm === "dijkstra" ? (
          <p>
            {distances
              ? Object.entries(distances)
                  .map(([node, distance]) =>
                    `${node}: ${distance === Infinity ? "∞" : distance}`
                  )
                  .join(" | ")
              : "Press Next to begin Dijkstra's Algorithm."}
          </p>
        ) : (
          <p>
            {visited.join(" → ") || "Press Next to begin."}
          </p>
        )}
      </div>

      <div className="visualizer-controls">
        <button
          className="explore-btn"
          onClick={() => setStep((s) => Math.min(s + 1, totalSteps))}
          disabled={step === totalSteps}
        >
          Next
        </button>

        <button className="explore-btn" onClick={reset}>
          Reset
        </button>
      </div>

      {step === totalSteps && (
        <div className="message-box">
          <p>Algorithm completed successfully!</p>
        </div>
      )}
    </div>
  );
}

export default GraphVisualizer;
