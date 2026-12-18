
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { explainAlgorithm } from "../services/gemini.js";

import BubbleSortVisualizer from "../components/BubbleSortVisualizer.jsx";
import SelectionSortVisualizer from "../components/SelectionSortVisualizer.jsx";
import InsertionSortVisualizer from "../components/InsertionSortVisualizer.jsx";
import SortingVisualizer from "../components/SortingVisualizer.jsx";
import SearchVisualizer from "../components/SearchVisualizer.jsx";
import BSTVisualizer from "../components/BSTVisualizer.jsx";
import InorderVisualizer from "../components/InorderVisualizer.jsx";
import TreeTraversalVisualizer from "../components/TreeTraversalVisualizer.jsx";
import AVLVisualizer from "../components/AVLVisualizer.jsx";
import GraphVisualizer from "../components/GraphVisualizer.jsx";

function AlgorithmPage() {
  const { slug } = useParams();

  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const name = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const handleExplain = async () => {
    setLoading(true);
    setError("");
    setExplanation("");

    try {
      const result = await explainAlgorithm(name);
      setExplanation(result);
    } catch (err) {
      console.error(err);
      setError("Unable to generate explanation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const supportedAlgorithms = [
    "bubble-sort", "selection-sort", "insertion-sort",
    "merge-sort", "heap-sort", "quick-sort",
    "linear-search", "binary-search",
    "binary-search-tree", "inorder-traversal",
    "preorder-traversal", "postorder-traversal",
    "avl-tree", "level-order-traversal",
    "bfs", "dfs", "dijkstra",
  ];

  return (
    <div className="home">
      {slug === "bubble-sort" && <BubbleSortVisualizer />}
      {slug === "selection-sort" && <SelectionSortVisualizer />}
      {slug === "insertion-sort" && <InsertionSortVisualizer />}

      {slug === "merge-sort" && (
        <SortingVisualizer algorithm="merge" title="Merge Sort" />
      )}
      {slug === "heap-sort" && (
        <SortingVisualizer algorithm="heap" title="Heap Sort" />
      )}
      {slug === "quick-sort" && (
        <SortingVisualizer algorithm="quick" title="Quick Sort" />
      )}

      {slug === "linear-search" && (
        <SearchVisualizer algorithm="linear" title="Linear Search" />
      )}
      {slug === "binary-search" && (
        <SearchVisualizer algorithm="binary" title="Binary Search" />
      )}

      {slug === "binary-search-tree" && <BSTVisualizer />}
      {slug === "inorder-traversal" && <InorderVisualizer />}

      {slug === "preorder-traversal" && (
        <TreeTraversalVisualizer algorithm="preorder" title="Preorder Traversal" />
      )}
      {slug === "postorder-traversal" && (
        <TreeTraversalVisualizer algorithm="postorder" title="Postorder Traversal" />
      )}
      {slug === "level-order-traversal" && (
        <TreeTraversalVisualizer algorithm="level-order" title="Level Order Traversal" />
      )}
      {slug === "avl-tree" && <AVLVisualizer />}

      {slug === "bfs" && (
        <GraphVisualizer algorithm="bfs" title="Breadth First Search (BFS)" />
      )}
      {slug === "dfs" && (
        <GraphVisualizer algorithm="dfs" title="Depth First Search (DFS)" />
      )}
      {slug === "dijkstra" && (
        <GraphVisualizer algorithm="dijkstra" title="Dijkstra's Algorithm" />
      )}

      {!supportedAlgorithms.includes(slug) && (
        <main className="home-content">
          <h1>{name}</h1>
          <p className="section-description">
            Interactive visualization coming soon.
          </p>
        </main>
      )}

      {supportedAlgorithms.includes(slug) && (
        <section className="home-content ai-explainer">
          <h2>AI Algorithm Explainer</h2>
          <p>Understand {name} with an AI-generated explanation.</p>

          <button
            className="explore-btn"
            onClick={handleExplain}
            disabled={loading}
          >
            {loading ? "Generating..." : "Explain with AI"}
          </button>

          {error && <p className="ai-error">{error}</p>}

          {explanation && (
            <div className="ai-explanation">
              <h3>{name} Explained by Gemini</h3>
              <p style={{ whiteSpace: "pre-wrap" }}>{explanation}</p>
            </div>
          )}
        </section>
      )}

      <div className="home-content" style={{ marginTop: "30px" }}>
        <Link to="/graphs" className="explore-btn">
          Back to Graphs
        </Link>
      </div>
    </div>
  );
}

export default AlgorithmPage;
