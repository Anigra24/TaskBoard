
import { useEffect, useState } from 'react';

function TaskForm({ task, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    dueDate: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm({
      title: task?.title || '',
      description: task?.description || '',
      status: task?.status || 'todo',
      priority: task?.priority || 'medium',
      dueDate: task?.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : ''
    });
    setErrors({});
  }, [task]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (form.title.trim().length < 3) {
      nextErrors.title = 'Title must contain at least 3 characters.';
    }

    if (form.title.trim().length > 150) {
      nextErrors.title = 'Title cannot exceed 150 characters.';
    }

    if (form.description.length > 1000) {
      nextErrors.description = 'Description cannot exceed 1000 characters.';
    }

    if (form.dueDate) {
      const selectedDate = new Date(`${form.dueDate}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (!task && selectedDate < today) {
        nextErrors.dueDate = 'Due date cannot be in the past.';
      }
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      dueDate: form.dueDate || null
    });
  };

  const fieldStyle = {
    width: '100%',
    border: '1px solid #dfe3ec',
    borderRadius: 8,
    padding: '11px 12px',
    background: '#ffffff'
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 15 }}>
      <div>
        <label htmlFor="task-title" style={{ display: 'block', fontWeight: 700, marginBottom: 7 }}>
          Task title
        </label>
        <input
          id="task-title"
          name="title"
          value={form.title}
          onChange={handleChange}
          maxLength={150}
          required
          placeholder="e.g. Design the landing page"
          style={fieldStyle}
        />
        {errors.title && <p style={{ color: '#d14343', fontSize: 12, margin: '5px 0 0' }}>{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="task-description" style={{ display: 'block', fontWeight: 700, marginBottom: 7 }}>
          Description
        </label>
        <textarea
          id="task-description"
          name="description"
          value={form.description}
          onChange={handleChange}
          maxLength={1000}
          rows={3}
          placeholder="Describe what needs to be done"
          style={{ ...fieldStyle, resize: 'vertical' }}
        />
        {errors.description && <p style={{ color: '#d14343', fontSize: 12, margin: '5px 0 0' }}>{errors.description}</p>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
        <div>
          <label htmlFor="task-priority" style={{ display: 'block', fontWeight: 700, marginBottom: 7 }}>
            Priority
          </label>
          <select
            id="task-priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
            style={fieldStyle}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label htmlFor="task-status" style={{ display: 'block', fontWeight: 700, marginBottom: 7 }}>
            Status
          </label>
          <select
            id="task-status"
            name="status"
            value={form.status}
            onChange={handleChange}
            style={fieldStyle}
          >
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="task-due-date" style={{ display: 'block', fontWeight: 700, marginBottom: 7 }}>
          Due date
        </label>
        <input
          id="task-due-date"
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
          style={fieldStyle}
        />
        {errors.dueDate && <p style={{ color: '#d14343', fontSize: 12, margin: '5px 0 0' }}>{errors.dueDate}</p>}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 5 }}>
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          style={{
            border: '1px solid #e7eaf1',
            background: '#ffffff',
            borderRadius: 8,
            padding: '10px 16px',
            fontWeight: 600
          }}
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={submitting}
          style={{
            border: 0,
            background: '#4f46e5',
            color: '#ffffff',
            borderRadius: 8,
            padding: '10px 17px',
            fontWeight: 700,
            opacity: submitting ? 0.7 : 1
          }}
        >
          {submitting ? 'Saving...' : task ? 'Save changes' : 'Create task'}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
