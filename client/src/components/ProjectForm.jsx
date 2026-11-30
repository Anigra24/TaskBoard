
import { useEffect, useState } from 'react';

function ProjectForm({ project, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'active'
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm({
      title: project?.title || '',
      description: project?.description || '',
      status: project?.status || 'active'
    });
    setErrors({});
  }, [project]);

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

    if (form.title.trim().length > 100) {
      nextErrors.title = 'Title cannot exceed 100 characters.';
    }

    if (form.description.length > 500) {
      nextErrors.description = 'Description cannot exceed 500 characters.';
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status
    });
  };

  const fieldStyle = {
    width: '100%',
    border: '1px solid #dfe3ec',
    borderRadius: 8,
    padding: '11px 12px',
    outlineColor: '#4f46e5',
    background: '#ffffff'
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16 }}>
      <div>
        <label htmlFor="project-title" style={{ display: 'block', fontWeight: 700, marginBottom: 7 }}>
          Project title
        </label>
        <input
          id="project-title"
          name="title"
          value={form.title}
          onChange={handleChange}
          maxLength={100}
          required
          placeholder="e.g. Website redesign"
          style={fieldStyle}
        />
        {errors.title && <p style={{ color: '#d14343', fontSize: 12, margin: '5px 0 0' }}>{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="project-description" style={{ display: 'block', fontWeight: 700, marginBottom: 7 }}>
          Description
        </label>
        <textarea
          id="project-description"
          name="description"
          value={form.description}
          onChange={handleChange}
          maxLength={500}
          rows={4}
          placeholder="What is this project about?"
          style={{ ...fieldStyle, resize: 'vertical' }}
        />
        {errors.description && <p style={{ color: '#d14343', fontSize: 12, margin: '5px 0 0' }}>{errors.description}</p>}
      </div>

      {project && (
        <div>
          <label htmlFor="project-status" style={{ display: 'block', fontWeight: 700, marginBottom: 7 }}>
            Status
          </label>
          <select
            id="project-status"
            name="status"
            value={form.status}
            onChange={handleChange}
            style={fieldStyle}
          >
            <option value="active">Active</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      )}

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
          {submitting ? 'Saving...' : project ? 'Save changes' : 'Create project'}
        </button>
      </div>
    </form>
  );
}

export default ProjectForm;
