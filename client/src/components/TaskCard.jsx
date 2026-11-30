
function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const statusLabels = {
    todo: 'To do',
    'in-progress': 'In progress',
    done: 'Done'
  };

  const priorityColors = {
    low: { color: '#16875d', background: '#e7f7ef' },
    medium: { color: '#a66a12', background: '#fff4dc' },
    high: { color: '#d14343', background: '#fff0f0' }
  };

  const formatDate = (date) => {
    if (!date) return 'No due date';

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const priorityStyle = priorityColors[task.priority] || priorityColors.medium;
  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date(new Date().setHours(0, 0, 0, 0)) &&
    task.status !== 'done';

  return (
    <article
      style={{
        background: '#ffffff',
        border: '1px solid #e7eaf1',
        borderRadius: 12,
        padding: 18,
        display: 'grid',
        gap: 13
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <h3
            style={{
              fontSize: 15,
              marginBottom: 6,
              overflowWrap: 'anywhere',
              textDecoration: task.status === 'done' ? 'line-through' : 'none',
              color: task.status === 'done' ? '#778196' : '#172033'
            }}
          >
            {task.title}
          </h3>
          <p style={{ color: '#778196', fontSize: 12, marginBottom: 0, lineHeight: 1.5 }}>
            {task.description || 'No description provided.'}
          </p>
        </div>

        <span
          style={{
            alignSelf: 'flex-start',
            whiteSpace: 'nowrap',
            background: priorityStyle.background,
            color: priorityStyle.color,
            borderRadius: 20,
            padding: '5px 9px',
            fontSize: 10,
            fontWeight: 700,
            textTransform: 'capitalize'
          }}
        >
          {task.priority || 'medium'}
        </span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <div>
          <span style={{ color: '#778196', fontSize: 11 }}>Due date</span>
          <div style={{ color: isOverdue ? '#d14343' : '#344054', fontSize: 12, fontWeight: 700, marginTop: 3 }}>
            {formatDate(task.dueDate)}
            {isOverdue ? ' · Overdue' : ''}
          </div>
        </div>

        <select
          aria-label={`Change status for ${task.title}`}
          value={task.status}
          onChange={(event) => onStatusChange(task, event.target.value)}
          style={{
            border: '1px solid #e7eaf1',
            borderRadius: 7,
            padding: '7px 9px',
            background: '#ffffff',
            fontSize: 12,
            fontWeight: 600
          }}
        >
          {Object.entries(statusLabels).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, borderTop: '1px solid #edf0f5', paddingTop: 12 }}>
        <button
          type="button"
          onClick={() => onEdit(task)}
          style={{
            border: '1px solid #e7eaf1',
            background: '#ffffff',
            borderRadius: 7,
            padding: '7px 12px',
            color: '#344054',
            fontSize: 12,
            fontWeight: 700
          }}
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(task)}
          style={{
            border: '1px solid #f3dada',
            background: '#fff8f8',
            borderRadius: 7,
            padding: '7px 12px',
            color: '#d14343',
            fontSize: 12,
            fontWeight: 700
          }}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
