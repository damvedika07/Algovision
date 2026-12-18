
import { useState } from "react";

const initialValues = [50, 30, 70, 20, 40, 60, 80];

function buildTree(values) {
  if (values.length === 0) return null;

  const root = { value: values[0], left: null, right: null };

  for (let i = 1; i < values.length; i++) {
    let current = root;

    while (true) {
      if (values[i] < current.value) {
        if (!current.left) {
          current.left = {
            value: values[i],
            left: null,
            right: null,
          };
          break;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = {
            value: values[i],
            left: null,
            right: null,
          };
          break;
        }
        current = current.right;
      }
    }
  }

  return root;
}

function BSTVisualizer() {
  const [values, setValues] = useState(initialValues);
  const [input, setInput] = useState("");
  const [message, setMessage] = useState(
    "Enter a number and click Insert."
  );
  const [highlight, setHighlight] = useState(null);
  const [comparisons, setComparisons] = useState(0);

  const tree = buildTree(values);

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

    setValues([...values, value]);
    setHighlight(value);
    setInput("");
    setComparisons(0);
    setMessage(`${value} inserted into the Binary Search Tree.`);
  }

  function searchValue() {
    const value = Number(input);

    if (input.trim() === "" || !Number.isFinite(value)) {
      setMessage("Please enter a valid number.");
      return;
    }

    let current = tree;
    let count = 0;

    while (current) {
      count++;

      if (current.value === value) {
        setHighlight(value);
        setComparisons(count);
        setMessage(`${value} found in the Binary Search Tree!`);
        return;
      }

      current =
        value < current.value ? current.left : current.right;
    }

    setHighlight(null);
    setComparisons(count);
    setMessage(`${value} was not found in the tree.`);
  }

  function resetTree() {
    setValues(initialValues);
    setHighlight(null);
    setInput("");
    setComparisons(0);
    setMessage("Tree reset successfully.");
  }

  function renderNode(node) {
    if (!node) return null;

    return (
      <div
        key={node.value}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          flex: 1,
        }}
      >
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              highlight === node.value ? "#22c55e" : "#0ea5e9",
            color: "white",
            fontWeight: "bold",
            border: "2px solid #ffffff",
          }}
        >
          {node.value}
        </div>

        {(node.left || node.right) && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              width: "100%",
              gap: "12px",
              marginTop: "25px",
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              {renderNode(node.left)}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              {renderNode(node.right)}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="home-content">
      <h2>Binary Search Tree Visualizer</h2>

      <p className="section-description">
        Insert and search values in a Binary Search Tree.
        Smaller values go left and larger values go right.
      </p>

      <div className="stats">
        <div className="category-card">
          <h3>{values.length}</h3>
          <p>Total Nodes</p>
        </div>

        <div className="category-card">
          <h3>{comparisons}</h3>
          <p>Search Comparisons</p>
        </div>

        <div className="category-card">
          <h3>BST</h3>
          <p>Tree Type</p>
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

        <button className="explore-btn" onClick={searchValue}>
          Search
        </button>

        <button className="explore-btn" onClick={resetTree}>
          Reset Tree
        </button>
      </div>

      <div
        style={{
          background: "#17243b",
          padding: "30px 10px",
          marginTop: "25px",
          borderRadius: "15px",
          overflowX: "auto",
          minWidth: 0,
        }}
      >
        <div style={{ minWidth: "400px" }}>
          {renderNode(tree)}
        </div>
      </div>

      <div className="message-box">
        <h3>Algorithm Explanation</h3>
        <p>{message}</p>
      </div>
    </div>
  );
}

export default BSTVisualizer;
