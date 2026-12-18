
import { useState } from "react";

const initialValues = [30, 20, 40, 10, 25, 35, 50];

function height(node) {
  return node ? node.height : 0;
}

function updateHeight(node) {
  node.height = 1 + Math.max(height(node.left), height(node.right));
}

function rightRotate(y) {
  const x = y.left;
  const temp = x.right;

  x.right = y;
  y.left = temp;

  updateHeight(y);
  updateHeight(x);

  return x;
}

function leftRotate(x) {
  const y = x.right;
  const temp = y.left;

  y.left = x;
  x.right = temp;

  updateHeight(x);
  updateHeight(y);

  return y;
}

function insertAVL(node, value) {
  if (!node) {
    return {
      value,
      left: null,
      right: null,
      height: 1,
    };
  }

  if (value < node.value) {
    node.left = insertAVL(node.left, value);
  } else if (value > node.value) {
    node.right = insertAVL(node.right, value);
  } else {
    return node;
  }

  updateHeight(node);

  const balance = height(node.left) - height(node.right);

  if (balance > 1 && value < node.left.value) {
    return rightRotate(node);
  }

  if (balance < -1 && value > node.right.value) {
    return leftRotate(node);
  }

  if (balance > 1 && value > node.left.value) {
    node.left = leftRotate(node.left);
    return rightRotate(node);
  }

  if (balance < -1 && value < node.right.value) {
    node.right = rightRotate(node.right);
    return leftRotate(node);
  }

  return node;
}

function buildAVL(values) {
  return values.reduce((root, value) => insertAVL(root, value), null);
}

function AVLVisualizer() {
  const [values, setValues] = useState(initialValues);
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("Enter a number to insert.");
  const tree = buildAVL(values);

  function insertValue() {
    const value = Number(input);

    if (input.trim() === "" || !Number.isFinite(value)) {
      setMessage("Please enter a valid number.");
      return;
    }

    if (values.includes(value)) {
      setMessage("Duplicate values are not allowed.");
      return;
    }

    setValues((previous) => [...previous, value]);
    setInput("");
    setMessage(`${value} inserted. The AVL tree is balanced automatically.`);
  }

  function resetTree() {
    setValues(initialValues);
    setInput("");
    setMessage("AVL Tree reset successfully.");
  }

  function renderNode(node) {
    if (!node) return null;

    return (
      <div className="inorder-node">
        <div className="inorder-circle" style={{ background: "#0ea5e9" }}>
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
      <h2>AVL Tree Visualizer</h2>

      <p className="section-description">
        Insert values and watch the AVL tree balance itself using rotations.
      </p>

      <div className="stats">
        <div className="category-card">
          <h3>{values.length}</h3>
          <p>Total Nodes</p>
        </div>

        <div className="category-card">
          <h3>{height(tree)}</h3>
          <p>Tree Height</p>
        </div>

        <div className="category-card">
          <h3>AVL</h3>
          <p>Self-Balancing Tree</p>
        </div>
      </div>

      <div className="visualizer-controls">
        <input
          type="number"
          placeholder="Enter a number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button className="explore-btn" onClick={insertValue}>
          Insert
        </button>

        <button className="explore-btn" onClick={resetTree}>
          Reset Tree
        </button>
      </div>

      <div className="inorder-tree">
        {renderNode(tree)}
      </div>

      <div className="message-box">
        <h3>Algorithm Explanation</h3>
        <p>{message}</p>
        <p>
          An AVL Tree maintains balance using Left, Right, Left-Right
          and Right-Left rotations.
        </p>
      </div>
    </div>
  );
}

export default AVLVisualizer;
