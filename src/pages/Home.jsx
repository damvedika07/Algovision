import { Link } from "react-router-dom";

function Home() {
  const categories = [
    {
      name: "Sorting",
      description: "Learn how algorithms arrange data step by step.",
      icon: "↕",
      path: "/sorting",
    },
    {
      name: "Searching",
      description: "Explore techniques to find elements efficiently.",
      icon: "⌕",
      path: "/searching",
    },
    {
      name: "Trees",
      description: "Understand tree structures and traversals.",
      icon: "🌳",
      path: "/trees",
    },
    {
      name: "Graphs",
      description: "Visualize graph traversal and pathfinding.",
      icon: "◎",
      path: "/graphs",
    },
  ];

  return (
    <div className="home">
      <header className="home-header">
        <h1>AlgoVision<span>.</span></h1>
        <p>Visualize Algorithms. Understand Logic. Master DSA.</p>
      </header>

      <main className="home-content">
        <h2>Explore Algorithms</h2>
        <p className="section-description">
          Choose a category to start your learning journey.
        </p>

        <div className="category-grid">
          {categories.map((category) => (
            <div className="category-card" key={category.name}>
              <div className="category-icon">{category.icon}</div>
              <h3>{category.name}</h3>
              <p>{category.description}</p>

              <Link to={category.path} className="explore-btn">
                Explore <span>→</span>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Home;