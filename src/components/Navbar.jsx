import { NavLink } from "react-router-dom";

function NavBar({ savedCount = 0 }) {
  return (
    <nav className="navbar">
      <span className="nav-logo">🥗 FoodFacts</span>
      <div className="nav-links">
        <NavLink to="/">Search</NavLink>
        <NavLink to="/saved">
          Saved Items {savedCount > 0 && <span className="badge">{savedCount}</span>}
        </NavLink>
      </div>
    </nav>
  );
}

export default NavBar;
