
import { NavLink } from 'react-router-dom';

function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand">
        <div className="brand-logo">T</div>
        <span>TaskBoard</span>

        <button
          type="button"
          className="sidebar-close"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          ×
        </button>
      </div>

      <nav className="sidebar-nav">
        <NavLink
          to="/dashboard"
          onClick={onClose}
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          <span>▦</span>
          Dashboard
        </NavLink>

        <NavLink
          to="/projects"
          onClick={onClose}
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          <span>▤</span>
          Projects
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
