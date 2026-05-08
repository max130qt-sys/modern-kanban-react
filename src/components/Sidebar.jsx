import { NavLink } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import '../styles/components/sidebar.css';

function Sidebar() {

  const { user } = useAuth();

  return (
    <aside className="sidebar">

      <div className="sidebar-top">

        <div className="sidebar-logo">

          <div className="logo-icon">
            🚀
          </div>

          <div>
            <h1>Kanban</h1>
            <p>Panel Administrativo Avanzado</p>
          </div>

        </div>

        <div className="profile-card">

          <div className="profile-avatar">
            A
          </div>

          <div>
            <span>PRODUCT MANAGER</span>
            <h3>admin</h3>
          </div>

        </div>

      </div>

      <div className="sidebar-menu">

        <h4>MAIN</h4>

        <NavLink
          to="/dashboard"
          className="menu-item"
        >

          <span>🏠</span>

          <div>
            <h5>Dashboard</h5>
            <p>Vista General del Sistema</p>
          </div>

        </NavLink>

        <NavLink
          to="/board"
          className="menu-item"
        >

          <span>📦</span>

          <div>
            <h5>Kanban Board</h5>
            <p>Administración de Tareas</p>
          </div>

        </NavLink>

        {user?.role === 'admin' && (
          <NavLink
            to="/admin"
            className="menu-item"
          >

            <span>🛠</span>

            <div>
              <h5>Admin Panel</h5>
              <p>Monitoreo de usuarios y tareas</p>
            </div>

          </NavLink>
        )}

      </div>

      <div className="sidebar-footer">

        <div className="footer-card">

          <span>⚡</span>

          <div>
            <h5>Panel Kanban</h5>
            <p>Gestión Avanzada de Tareas</p>
          </div>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;