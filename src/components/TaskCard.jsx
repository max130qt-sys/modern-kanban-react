import '../styles/components/taskCard.css';

function TaskCard({
  task,
  onEdit,
  onDelete
}) {

  return (
    <div className="task-card">

      <div className="task-top">

        <span className="task-date">
          📅 {task.date}
        </span>

        <div className="task-actions">

          <button
            className="edit-btn"
            onClick={() => onEdit(task)}
          >
            ✏ Editar
          </button>

          <button
            className="delete-btn"
            onClick={() => onDelete(task.id)}
          >
            🗑 Eliminar
          </button>

        </div>

      </div>

      <div className="task-status">
        <span>{task.status}</span>
      </div>

      <h3>{task.title}</h3>

      <p>{task.description}</p>

    </div>
  );
}

export default TaskCard;