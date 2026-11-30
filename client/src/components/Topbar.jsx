
import { useAuth } from '../context/AuthContext';

function Topbar({ onMenuClick }) {
  const { user, logout } = useAuth();

  const initials = user?.name
    ? user.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join('')
    : 'U';

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-button"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
          title="Toggle sidebar"
        >
          ☰
        </button>

        <div className="topbar-heading">
          <span className="topbar-eyebrow">YOUR WORKSPACE</span>
          <span className="topbar-title">Manage your work</span>
        </div>
      </div>

      <div className="topbar-user">
        <div className="user-avatar">{initials}</div>

        <div className="topbar-user-info">
          <span className="topbar-user-name">
            {user?.name || 'User'}
          </span>
          <span className="topbar-user-email">
            {user?.email || ''}
          </span>
        </div>

        <button
          type="button"
          className="logout-button"
          onClick={logout}
          title="Log out"
        >
          Log out
        </button>
      </div>
    </header>
  );
}

export default Topbar;
