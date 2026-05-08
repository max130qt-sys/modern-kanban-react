import { useEffect, useState } from 'react';

import '../styles/components/taskModal.css';

function TaskModal({
  isOpen,
  onClose,
  onSave,
  selectedTask
}) {

  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'Pendiente'
  });

  useEffect(() => {

    if (selectedTask) {
      setForm(selectedTask);
    }

  }, [selectedTask]);

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    onSave(form);

  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">

      <div className="task-modal">

        <div className="modal-header">

          <h2>
            {
              selectedTask
                ? 'Editar Tarea'
                : 'Nueva Tarea'
            }
          </h2>

          <button onClick={onClose}>
            ✖
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label>Título</label>

            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />

          </div>

          <div className="form-group">

            <label>Descripción</label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
            />

          </div>

          <div className="form-group">

            <label>Estado</label>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Pendiente</option>
              <option>En progreso</option>
              <option>Completado</option>
            </select>

          </div>

          <div className="modal-buttons">

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="save-btn"
            >
              Guardar
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default TaskModal;