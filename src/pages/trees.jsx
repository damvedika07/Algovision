
import { Link } from "react-router-dom";

function Trees() {
  const algorithms = [
    "Binary Search Tree",
    "Inorder Traversal",
    "Preorder Traversal",
    "Postorder Traversal",
    "AVL Tree",
    "Level Order Traversal",
  ];

  return (
    <div className="home">
      <main className="home-content">
        <h1>Tree Algorithms</h1>

        <p className="section-description">
          Explore tree data structures and traversal techniques.
        </p>

        <div className="category-grid">
          {algorithms.map((name) => {
            const slug = name.toLowerCase().replaceAll(" ", "-");

            return (
              <div className="category-card" key={name}>
                <h3>{name}</h3>

                <Link to={`/algorithm/${slug}`} className="explore-btn">
                  Explore <span>→</span>
                </Link>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default Trees;
