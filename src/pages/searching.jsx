
import { Link } from "react-router-dom";

function Searching() {
  const algorithms = ["Linear Search", "Binary Search"];

  return (
    <div className="home">
      <main className="home-content">
        <h1>Searching Algorithms</h1>

        <p className="section-description">
          Explore and visualize different searching techniques.
        </p>

        <div className="category-grid">
          {algorithms.map((name) => {
            const slug = name.toLowerCase().replaceAll(" ", "-");

            return (
              <div className="category-card" key={name}>
                <h3>{name}</h3>

                <p>
                  Understand how {name} works through interactive
                  visualizations.
                </p>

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

export default Searching;
