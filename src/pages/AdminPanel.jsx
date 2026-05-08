import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import DashboardLayout from '../layouts/DashboardLayout';
import TaskModal from '../components/TaskModal';
import Swal from 'sweetalert2';

import { authService } from '../services/authService';
import { taskService } from '../services/taskService';
import { useAuth } from '../context/AuthContext';
import { alerts } from '../utils/alerts';

import '../styles/pages/admin.css';

function AdminPanel() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [selectedUserEmail, setSelectedUserEmail] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [lastSaved, setLastSaved] = useState(new Date().toLocaleTimeString());

  const users = authService.getUsers(); // Mostrar todos los usuarios, no solo 'user'

  useEffect(() => {
    if (!user) return;
    if (user.role !== 'admin') {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  useEffect(() => {
    if (!selectedUserEmail && users.length > 0) {
      setSelectedUserEmail(users[0].email);
    }
  }, [users, selectedUserEmail]);

  const selectedUser = users.find(u => u.email === selectedUserEmail);
  const userTasks = selectedUser
    ? taskService.getTasksByUser(selectedUser.email)
    : [];

  const totalUsers = users.length;
  const totalTasks = taskService.getTasks(user).length; // Todas las tareas para admin
  const adminUsers = users.filter(u => u.role === 'admin').length;
  const regularUsers = users.filter(u => u.role === 'user').length;

  const handleEdit = (task) => {
    setSelectedTask(task);
    setIsOpen(true);
  };

  const handleDelete = async (id) => {
    const confirmResult = await alerts.confirm(
      '¿Estás seguro que quieres eliminar esta tarea?'
    );

    if (!confirmResult.isConfirmed) {
      return;
    }

    const deleted = taskService.deleteTask(id, user);
    if (deleted) {
      setRefresh(prev => prev + 1);
      setLastSaved(new Date().toLocaleTimeString());
      alerts.success('Tarea eliminada correctamente.');
    } else {
      alerts.error('No se pudo eliminar la tarea.');
    }
  };

  const handleSave = (task) => {
    if (!task.id) return;
    const updated = taskService.updateTask(task, user);
    if (updated) {
      setRefresh(prev => prev + 1);
      setLastSaved(new Date().toLocaleTimeString());
      setIsOpen(false);
    }
  };

  const handleRoleChange = async (targetEmail, newRole, targetName) => {
    const actionText = newRole === 'admin' ? 'promover a administrador' : 'degradar a usuario';
    const confirmResult = await alerts.confirm(
      `¿Estás seguro de que quieres ${actionText} a ${targetName}?`
    );

    if (!confirmResult.isConfirmed) {
      return;
    }

    const result = authService.changeUserRole(targetEmail, newRole, user);
    if (result.success) {
      setRefresh(prev => prev + 1);
      refreshUser();
      setLastSaved(new Date().toLocaleTimeString());
      alerts.success(result.message);
    } else {
      alerts.error(result.message);
    }
  };

  const handleDeleteUser = async (account) => {
    const confirmResult = await alerts.confirm(
      `¿Estás seguro de que quieres eliminar al usuario ${account.name}? Esta acción no se puede deshacer.`
    );

    if (!confirmResult.isConfirmed) {
      return;
    }

    const result = authService.deleteUser(account.email, user);
    if (result.success) {
      setRefresh(prev => prev + 1);
      if (selectedUserEmail === account.email) {
        const nextUser = authService.getUsers().find(u => u.email !== account.email);
        setSelectedUserEmail(nextUser?.email ?? null);
      }
      setLastSaved(new Date().toLocaleTimeString());
      alerts.success(result.message);
    } else {
      alerts.error(result.message);
    }
  };

  const handleEditUser = async (account) => {
    const { value: formValues, isConfirmed } = await Swal.fire({
      title: 'Editar usuario',
      html:
        `<input id="swal-name" class="swal2-input" placeholder="Nombre" value="${account.name}">` +
        `<input id="swal-email" class="swal2-input" placeholder="Correo" value="${account.email}">` +
        `<input id="swal-password" type="password" class="swal2-input" placeholder="Contraseña (dejar igual para no cambiar)" value="${account.password ?? ''}">` +
        `<input id="swal-joined" class="swal2-input" placeholder="Fecha" value="${account.joined}">`,
      showCancelButton: true,
      confirmButtonText: 'Guardar',
      cancelButtonText: 'Cancelar',
      focusConfirm: false,
      preConfirm: () => {
        const name = document.getElementById('swal-name').value.trim();
        const email = document.getElementById('swal-email').value.trim();
        const password = document.getElementById('swal-password').value.trim();
        const joined = document.getElementById('swal-joined').value.trim();

        if (!name || !email || !joined) {
          Swal.showValidationMessage('Nombre, correo y fecha son obligatorios.');
          return;
        }

        return { name, email, password, joined };
      },
      background: '#0f172a',
      color: '#ffffff',
      confirmButtonColor: '#5b5cff',
      cancelButtonColor: '#ef4444'
    });

    if (!isConfirmed || !formValues) {
      return;
    }

    const currentUserWasEdited = account.email === user.email;
    const result = authService.updateUser(account.email, formValues, user);
    if (result.success) {
      setRefresh(prev => prev + 1);
      if (selectedUserEmail === account.email) {
        setSelectedUserEmail(formValues.email);
      }
      if (currentUserWasEdited) {
        refreshUser(formValues.email);
      }
      setLastSaved(new Date().toLocaleTimeString());
      alerts.success(result.message);
    } else {
      alerts.error(result.message);
    }
  };

  return (
    <DashboardLayout>
      <div className="admin-page">
        <div className="admin-hero">
          <div>
            <h1>Panel de Administración</h1>
            <p>Monitorea usuarios, tareas y registros completos del sistema.</p>
            <div className="last-saved">
              💾 Último guardado: {lastSaved}
            </div>
          </div>
          <div className="admin-badge">
            🛡️ Solo disponible para Administrador
          </div>
        </div>

        <div className="admin-stats">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <span className="stat-number">{totalUsers}</span>
              <span className="stat-label">Usuarios Totales</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-info">
              <span className="stat-number">{totalTasks}</span>
              <span className="stat-label">Tareas Registradas</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👑</div>
            <div className="stat-info">
              <span className="stat-number">{adminUsers}</span>
              <span className="stat-label">Administradores</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👤</div>
            <div className="stat-info">
              <span className="stat-number">{regularUsers}</span>
              <span className="stat-label">Usuarios Regulares</span>
            </div>
          </div>
        </div>

        <div className="admin-grid">
          <section className="admin-users-card">
            <h2>Usuarios Registrados</h2>
            <div className="admin-users-list">
              {users.map(account => (
                <div key={account.email} className={account.email === selectedUserEmail ? 'user-item active' : 'user-item'}>
                  <button
                    className="user-info"
                    onClick={() => setSelectedUserEmail(account.email)}
                  >
                    <div>
                      <strong>{account.name}</strong>
                      <span>{account.email}</span>
                    </div>
                    <div className="user-details">
                      <span className={`user-role role-${account.role}`}>
                        {account.role === 'admin' ? '👑 Admin' : '👤 Usuario'}
                      </span>
                      <span className="user-joined">{account.joined}</span>
                    </div>
                  </button>
                  <div className="user-actions">
                    <button
                      type="button"
                      className="user-action-btn edit-btn"
                      onClick={() => handleEditUser(account)}
                      title="Editar usuario"
                    >
                      ✏ Editar
                    </button>

                    {account.email !== user.email && (
                      <button
                        type="button"
                        className="user-action-btn delete-btn"
                        onClick={() => handleDeleteUser(account)}
                        title="Eliminar usuario"
                      >
                        🗑 Eliminar
                      </button>
                    )}

                    {account.email !== user.email && (
                      account.role === 'user' ? (
                        <button
                          className="role-btn promote-btn"
                          onClick={() => handleRoleChange(account.email, 'admin', account.name)}
                          title="Hacer administrador"
                        >
                          👑 Promover
                        </button>
                      ) : (
                        <button
                          className="role-btn demote-btn"
                          onClick={() => handleRoleChange(account.email, 'user', account.name)}
                          title="Quitar administrador"
                        >
                          👤 Degradar
                        </button>
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="admin-tasks-card">
            <div className="admin-tasks-header">
              <div>
                <h2>Tareas de {selectedUser?.name ?? 'usuario'}</h2>
                <p className="admin-task-count">{userTasks.length} tarea{userTasks.length === 1 ? '' : 's'} registradas</p>
              </div>
            </div>

            <div className="admin-task-list">
              {userTasks.length === 0 && (
                <p className="empty-state">Este usuario aún no tiene tareas.</p>
              )}

              {userTasks.map(task => (
                <article key={task.id} className="admin-task-item">
                  <div className="admin-task-head">
                    <span className="admin-task-status">{task.status}</span>
                    <span>{task.date}</span>
                  </div>

                  <h3>{task.title}</h3>
                  <p>{task.description}</p>

                  <div className="admin-task-actions">
                    <button type="button" onClick={() => handleEdit(task)}>
                      ✏ Editar
                    </button>
                    <button type="button" onClick={() => handleDelete(task.id)}>
                      🗑 Eliminar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <TaskModal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          onSave={handleSave}
          selectedTask={selectedTask}
        />
      </div>
    </DashboardLayout>
  );
}

export default AdminPanel;
