import '../styles/components/navbar.css';

function Navbar({ user, onLogout }) {

  return (
    <header className="navbar">

      <div className="navbar-left">
        <div className="navbar-logo">
          🚀
        </div>

        <div>
          <h2>Kanban</h2>
          <p>Sistema Administrativo</p>
        </div>
      </div>

      <div className="navbar-right">

        <div className="navbar-user">
          <div className="avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h4>{user?.name}</h4>
            <span>{user?.role === 'admin' ? 'Admin' : 'Usuario'}</span>
          </div>
        </div>

        <button
          className="logout-btn"
          onClick={onLogout}
        >
          ⏻ Salir
        </button>

      </div>

    </header>
  );
}

export default Navbar;