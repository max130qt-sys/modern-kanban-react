import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

import { useAuth } from '../context/AuthContext';

import '../styles/layouts/dashboardLayout.css';

function DashboardLayout({ children }) {

  const { user, logout } = useAuth();

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <main className="dashboard-main">

        <Navbar
          user={user}
          onLogout={logout}
        />

        <div className="dashboard-content">
          {children}
        </div>

      </main>

    </div>
  );
}

export default DashboardLayout;