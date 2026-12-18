
import { ArrowUpRight, ArrowDownUp, Search, GitBranch } from "lucide-react";

function AlgorithmCard({ algorithm }) {
  const isSearching = algorithm.category === "SEARCHING";

  return (
    <div className="algorithm-card">
      <div className="algorithm-card-top">
        <div className="algorithm-icon">
          {isSearching ? <Search size={23} /> : <ArrowDownUp size={23} />}
        </div>
        <span className="algorithm-category">
          {algorithm.category}
        </span>
      </div>

      <h3>{algorithm.title}</h3>
      <p>{algorithm.description}</p>

      <div className="algorithm-card-bottom">
        <span>Time: {algorithm.complexity}</span>
        <button aria-label={`Explore ${algorithm.title}`}>
          <ArrowUpRight size={19} />
        </button>
      </div>
    </div>
  );
}

export default AlgorithmCard;
