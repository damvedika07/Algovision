
import { Search, Bell, CircleUserRound, Sparkles } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="brand-icon">
          <Sparkles size={22} />
        </div>
        <h2>Algo<span>Vision</span></h2>
      </div>

      <div className="nav-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search algorithms..."
        />
        <span>Ctrl K</span>
      </div>

      <div className="nav-actions">
        <button className="icon-button">
          <Bell size={19} />
        </button>
        <div className="user-profile">
          <CircleUserRound size={25} />
          <span>Student</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
