import TaskCard from './TaskCard';

import '../styles/components/column.css';

function Column({
  title,
  tasks,
  onEdit,
  onDelete
}) {

  return (
    <div className="column">

      <div className="column-header">

        <h2>{title}</h2>

        <span>{tasks.length}</span>

      </div>

      <div className="column-content">

        {
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        }

      </div>

    </div>
  );
}

export default Column;