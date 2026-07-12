import { useState } from 'react';
import { FaBars, FaMoon, FaSun, FaBell, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const Topbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bd-topbar d-flex align-items-center justify-content-between">
      <button className="btn btn-sm btn-light d-md-none" onClick={onToggleSidebar}>
        <FaBars />
      </button>

      <div className="d-none d-md-block" />

      <div className="d-flex align-items-center gap-3">
        <button className="btn btn-sm btn-light" onClick={toggleTheme} title="Toggle dark mode">
          {theme === 'light' ? <FaMoon /> : <FaSun />}
        </button>

        <button className="btn btn-sm btn-light position-relative" title="Notifications">
          <FaBell />
        </button>

        <div className="position-relative">
          <button
            className="btn btn-sm d-flex align-items-center gap-2"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <div
              className="rounded-circle bg-danger text-white d-flex align-items-center justify-content-center"
              style={{ width: 32, height: 32, fontSize: 14 }}
            >
              {user?.full_name?.charAt(0).toUpperCase()}
            </div>
            <span className="d-none d-md-inline">{user?.full_name}</span>
          </button>

          {menuOpen && (
            <div className="position-absolute end-0 mt-2 bd-card p-2" style={{ width: 180, zIndex: 100 }}>
              <button className="btn btn-sm w-100 text-start text-danger d-flex align-items-center gap-2" onClick={handleLogout}>
                <FaSignOutAlt /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;