
import { Link } from "react-router-dom";

function Graphs() {
  const algorithms = [
    "Breadth First Search (BFS)",
    "Depth First Search (DFS)",
    "Dijkstra's Algorithm",
  ];

  const slugs = [
    "bfs",
    "dfs",
    "dijkstra",
  ];

  return (
    <div className="home">
      <main className="home-content">
        <h1>Graph Algorithms</h1>

        <p className="section-description">
          Explore graph traversal and shortest path algorithms.
        </p>

        <div className="category-grid">
          {algorithms.map((name, index) => (
            <div className="category-card" key={name}>
              <h3>{name}</h3>

              <p>
                Understand how {name} works through interactive
                visualizations.
              </p>

              <Link
                to={`/algorithm/${slugs[index]}`}
                className="explore-btn"
              >
                Explore <span>→</span>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Graphs;
