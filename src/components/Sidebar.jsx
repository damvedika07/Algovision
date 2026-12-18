
import {
  LayoutDashboard,
  ArrowUpDown,
  Search,
  GitBranch,
  Network,
  BookOpen,
  Settings
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <p className="sidebar-heading">MENU</p>

        <a className="sidebar-link active">
          <LayoutDashboard size={19} />
          Dashboard
        </a>

        <p className="sidebar-heading">ALGORITHMS</p>

        <a className="sidebar-link">
          <ArrowUpDown size={19} />
          Sorting
        </a>

        <a className="sidebar-link">
          <Search size={19} />
          Searching
        </a>

        <a className="sidebar-link">
          <GitBranch size={19} />
          Trees
        </a>

        <a className="sidebar-link">
          <Network size={19} />
          Graphs
        </a>

        <p className="sidebar-heading">LEARN</p>

        <a className="sidebar-link">
          <BookOpen size={19} />
          Learning Resources
        </a>
      </div>

      <div className="sidebar-bottom">
        <a className="sidebar-link">
          <Settings size={19} />
          Settings
        </a>
        <p>AlgoVision v1.0</p>
      </div>
    </aside>
  );
}

export default Sidebar;
