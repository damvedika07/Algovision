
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

function getTraversal(node, type, result = []) {
  if (!node) return result;

  if (type === "preorder") result.push(node.value);

  getTraversal(node.left, type, result);

  if (type === "inorder") result.push(node.value);

  getTraversal(node.right, type, result);

  if (type === "postorder") result.push(node.value);

  return result;
}

function getLevelOrder(root) {
  const result = [];
  const queue = [root];

  while (queue.length) {
    const node = queue.shift();
    result.push(node.value);

    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }

  return result;
}

function TreeTraversalVisualizer({ algorithm, title }) {
  const [step, setStep] = useState(0);

  const order =
    algorithm === "level-order"
      ? getLevelOrder(tree)
      : getTraversal(tree, algorithm);

  function renderNode(node) {
    if (!node) return null;

    const visited = order.slice(0, step).includes(node.value);
    const current = order[step - 1] === node.value;

    return (
      <div className="inorder-node">
        <div
          className="inorder-circle"
          style={{
            background: visited ? "#22c55e" : "#0ea5e9",
            border: current ? "3px solid #facc15" : "2px solid white",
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
      <h2>{title} Visualizer</h2>

      <p className="section-description">
        Explore the {title} of a Binary Search Tree step by step.
      </p>

      <div className="stats">
        <div className="category-card">
          <h3>{step}/{order.length}</h3>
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
        <p>
          {order.slice(0, step).join(" → ") || "Not started"}
        </p>
      </div>

      <div className="visualizer-controls">
        <button
          className="explore-btn"
          onClick={() => setStep((s) => Math.min(s + 1, order.length))}
          disabled={step === order.length}
        >
          Next
        </button>

        <button
          className="explore-btn"
          onClick={() => setStep(0)}
        >
          Reset
        </button>
      </div>

      <div className="message-box">
        <p>
          {step === 0
            ? "Press Next to begin traversal."
            : step === order.length
            ? "Traversal completed successfully!"
            : `Visited node ${order[step - 1]}.`}
        </p>
      </div>
    </div>
  );
}

export default TreeTraversalVisualizer;
