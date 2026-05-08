import DashboardLayout from '../layouts/DashboardLayout';

import { useAuth } from '../context/AuthContext';

import { taskService } from '../services/taskService';

import "../styles/pages/dashboard.css";

function Dashboard() {

  const { user } = useAuth();

  const tasks = taskService.getTasks(user);

  const pendingTasks = tasks.filter(
    task => task.status === 'Pendiente'
  );

  const progressTasks = tasks.filter(
    task => task.status === 'En progreso'
  );

  const completedTasks = tasks.filter(
    task => task.status === 'Completado'
  );

  return (

    <DashboardLayout>

      <div className="dashboard-page">

        {/* HERO */}

        <div className="dashboard-hero">

          <div>
            
            <h1 className="dashboard-title">
              Panel <span>Kanban</span>
            </h1>

            <p className="dashboard-subtitle">
              Administra proyectos, organiza tareas
              y controla el flujo de trabajo de forma
              moderna y visual.
            </p>

          </div>

          <div className="dashboard-role">
            {user?.role === 'admin' ? '👑 Administrador' : '👤 Usuario'}
          </div>

        </div>

        {/* STATS */}

        <div className="stats-grid">

          {/* PENDIENTES */}

          <div className="stat-card pending-card">

            <div className="stat-icon">
              📌
            </div>

            <div>

              <p className="stat-title">
                Pendientes
              </p>

              <h2 className="stat-number">
                {pendingTasks.length}
              </h2>

            </div>

          </div>

          {/* EN PROGRESO */}

          <div className="stat-card progress-card">

            <div className="stat-icon">
              ⚙️
            </div>

            <div>

              <p className="stat-title">
                En progreso
              </p>

              <h2 className="stat-number">
                {progressTasks.length}
              </h2>

            </div>

          </div>

          {/* COMPLETADAS */}

          <div className="stat-card complete-card">

            <div className="stat-icon">
              ✅
            </div>

            <div>

              <p className="stat-title">
                Completadas
              </p>

              <h2 className="stat-number">
                {completedTasks.length}
              </h2>

            </div>

          </div>

          {/* TOTAL */}

          <div className="stat-card total-card">

            <div className="stat-icon">
              📊
            </div>

            <div>

              <p className="stat-title">
                Total
              </p>

              <h2 className="stat-number">
                {tasks.length}
              </h2>

            </div>

          </div>

        </div>

        {/* BOTTOM */}

        <div className="dashboard-bottom-grid">

          <div className="modern-card">

            <h2 className="card-title">
              Funcionalidades
            </h2>

            <p className="card-description">
              Sistema moderno inspirado en dashboards
              SaaS con diseño glassmorphism y paneles
              dinámicos.
            </p>

            <div className="feature-grid">

              <span>📋 Gestión de tareas</span>

              <span>⚡ Kanban visual</span>

              <span>🔒 Rutas protegidas</span>

              <span>🌙 Diseño moderno</span>

            </div>

          </div>

          <div className="modern-card">

            <h2 className="card-title">
              Estado del Proyecto
            </h2>

            {/* PENDIENTES */}

            <div className="progress-group">

              <div className="progress-header">

                <span>Pendientes</span>

                <span>
                  {pendingTasks.length}
                </span>

              </div>

              <div className="progress-bar-bg">

                <div
                  className="progress-bar-fill pending-fill"
                  style={{
                    width: `${tasks.length === 0
                      ? 0
                      : (pendingTasks.length / tasks.length) * 100
                    }%`
                  }}
                ></div>

              </div>

            </div>

            {/* PROGRESO */}

            <div className="progress-group">

              <div className="progress-header">

                <span>En progreso</span>

                <span>
                  {progressTasks.length}
                </span>

              </div>

              <div className="progress-bar-bg">

                <div
                  className="progress-bar-fill progress-fill"
                  style={{
                    width: `${tasks.length === 0
                      ? 0
                      : (progressTasks.length / tasks.length) * 100
                    }%`
                  }}
                ></div>

              </div>

            </div>

            {/* COMPLETADAS */}

            <div className="progress-group">

              <div className="progress-header">

                <span>Completadas</span>

                <span>
                  {completedTasks.length}
                </span>

              </div>

              <div className="progress-bar-bg">

                <div
                  className="progress-bar-fill complete-fill"
                  style={{
                    width: `${tasks.length === 0
                      ? 0
                      : (completedTasks.length / tasks.length) * 100
                    }%`
                  }}
                ></div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>

  );

}

export default Dashboard;