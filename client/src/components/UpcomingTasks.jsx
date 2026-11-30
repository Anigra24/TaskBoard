
import { Link } from 'react-router-dom';

function formatDate(date) {
  if (!date) return 'No due date';

  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function UpcomingTasks({ tasks = [] }) {
  return (
    <section
      style={{
        background: '#ffffff',
        border: '1px solid #e7eaf1',
        borderRadius: 14,
        padding: 22,
        boxShadow: '0 4px 20px rgba(25,35,60,0.04)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 18, marginBottom: 5 }}>Upcoming tasks</h2>
          <p style={{ color: '#778196', fontSize: 13, marginBottom: 0 }}>
            Your next scheduled deadlines
          </p>
        </div>
        <span style={{ color: '#4f46e5', fontWeight: 700, fontSize: 13 }}>
          {tasks.length} tasks
        </span>
      </div>

      {tasks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '35px 10px', color: '#778196' }}>
          <div style={{ fontSize: 28, marginBottom: 10 }}>✓</div>
          <p style={{ marginBottom: 0 }}>No upcoming tasks. You're all caught up!</p>
        </div>
      ) : (
        <div style={{ marginTop: 18 }}>
          {tasks.map((task) => (
            <div
              key={task._id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 15,
                padding: '15px 0',
                borderTop: '1px solid #edf0f5'
              }}
            >
              <div style={{ minWidth: 0 }}>
                <Link
                  to={`/projects/${task.project?._id || task.project}`}
                  style={{ color: '#172033', fontWeight: 700, display: 'block' }}
                >
                  {task.title}
                </Link>
                <span style={{ color: '#778196', fontSize: 12 }}>
                  {task.project?.title || 'Project'}
                </span>
              </div>

              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ color: '#4f46e5', fontSize: 12, fontWeight: 700 }}>
                  {formatDate(task.dueDate)}
                </div>
                <div style={{ color: '#778196', fontSize: 11, marginTop: 4 }}>
                  {task.priority || 'medium'} priority
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default UpcomingTasks;
