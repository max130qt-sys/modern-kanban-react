import { useEffect, useState } from 'react';

import DashboardLayout from '../layouts/DashboardLayout';

import Column from '../components/Column';

import TaskModal from '../components/TaskModal';

import { taskService } from '../services/taskService';

import { useAuth } from '../context/AuthContext';

import { alerts } from '../utils/alerts';

import '../styles/pages/board.css';

function Board() {

  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);

  const [isOpen, setIsOpen] = useState(false);

  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    loadTasks();
  }, [user]);

  const loadTasks = () => {
    const data = taskService.getTasks(user);
    setTasks(data);
  };

  const handleCreate = () => {
    setSelectedTask(null);
    setIsOpen(true);
  };

  const handleEdit = (task) => {
    setSelectedTask(task);
    setIsOpen(true);
  };

  const handleDelete = (id) => {
    const deleted = taskService.deleteTask(id, user);

    if (!deleted) {
      alerts.error('No tienes permiso para eliminar esta tarea.');
      return;
    }

    loadTasks();
    alerts.success('Tarea eliminada');
  };

  const handleSave = (task) => {
    if (task.id) {
      const updated = taskService.updateTask(task, user);
      if (!updated) {
        alerts.error('No tienes permiso para editar esta tarea.');
        return;
      }
      alerts.success('Tarea actualizada');
    } else {
      taskService.createTask(task, user);
      alerts.success('Tarea creada');
    }

    loadTasks();
    setIsOpen(false);
  };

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

      <div className="board-page">

        <div className="board-top">

          <div>

            <span className="board-tag">
              📦 KANBAN BOARD
            </span>

            <h1>
              Gestión de Tareas
            </h1>

            <p className="board-hint">
              Aquí solo aparecen las tareas que puedes gestionar según tu rol.
            </p>

          </div>

          <button
            className="new-task-btn"
            onClick={handleCreate}
          >
            + Nueva Tarea
          </button>

        </div>

        <div className="board-columns">

          <Column
            title="Pendiente"
            tasks={pendingTasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          <Column
            title="En progreso"
            tasks={progressTasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          <Column
            title="Completado"
            tasks={completedTasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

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

export default Board;