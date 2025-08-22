import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Sahil Assignment</h2>
      <ul>
        <li className={location.pathname === "/" ? "active" : ""}>
          <Link to="/">🏠 Home</Link>
        </li>
        <li className={location.pathname === "/companies" ? "active" : ""}>
          <Link to="/companies">📋 Companies</Link>
        </li>
        <li className={location.pathname === "/new-company" ? "active" : ""}>
          <Link to="/new-company">➕ New Company</Link>
        </li>
      </ul>
    </div>
  );
}
