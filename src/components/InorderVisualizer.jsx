
import { useState } from "react";

const tree = {
  value: 50,
  left: {
    value: 30,
    left: { value: 20, left: null, right: null },
    right: { value: 40, left: null, right: null },
  },
  right: {
    value: 70,
    left: { value: 60, left: null, right: null },
    right: { value: 80, left: null, right: null },
  },
};

const order = [20, 30, 40, 50, 60, 70, 80];

function InorderVisualizer() {
  const [step, setStep] = useState(0);

  function renderNode(node) {
    if (!node) return null;

    const visited = order.slice(0, step).includes(node.value);

    return (
      <div className="inorder-node">
        <div
          className="inorder-circle"
          style={{
            background: visited ? "#22c55e" : "#0ea5e9",
            border: order[step - 1] === node.value
              ? "3px solid #facc15"
              : "2px solid white",
          }}
        >
          {node.value}
        </div>

        {(node.left || node.right) && (
          <div className="inorder-children">
            <div>{renderNode(node.left)}</div>
            <div>{renderNode(node.right)}</div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="home-content">
      <h2>Inorder Traversal Visualizer</h2>

      <p className="section-description">
        Follow Left → Root → Right traversal.
      </p>

      <div className="stats">
        <div className="category-card">
          <h3>{step}/7</h3>
          <p>Progress</p>
        </div>
        <div className="category-card">
          <h3>{order[step - 1] ?? "—"}</h3>
          <p>Current Node</p>
        </div>
      </div>

      <div className="inorder-tree">
        {renderNode(tree)}
      </div>

      <div className="message-box">
        <h3>Traversal Output</h3>
        <p>{order.slice(0, step).join(" → ") || "Not started"}</p>
      </div>

      <div className="visualizer-controls">
        <button
          className="explore-btn"
          onClick={() => setStep((s) => Math.min(s + 1, 7))}
          disabled={step === 7}
        >
          Next
        </button>

        <button className="explore-btn" onClick={() => setStep(0)}>
          Reset
        </button>
      </div>

      <div className="message-box">
        <p>
          {step === 0
            ? "Press Next to begin traversal."
            : step === 7
            ? "Inorder Traversal completed!"
            : `Visited node ${order[step - 1]}.`}
        </p>
      </div>
    </div>
  );
}

export default InorderVisualizer;
