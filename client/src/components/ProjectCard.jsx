
import { Link } from 'react-router-dom';

function ProjectCard({ project, onEdit, onDelete }) {
  const archived = project.status === 'archived';

  return (
    <article
      style={{
        background: '#ffffff',
        border: '1px solid #e7eaf1',
        borderRadius: 14,
        padding: 22,
        boxShadow: '0 4px 20px rgba(25,35,60,0.04)',
        display: 'flex',
        flexDirection: 'column',
        gap: 15
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 11,
            background: '#eeedff',
            color: '#4f46e5',
            display: 'grid',
            placeItems: 'center',
            fontSize: 20,
            fontWeight: 800
          }}
        >
          {project.title?.charAt(0).toUpperCase() || 'P'}
        </div>

        <span
          style={{
            alignSelf: 'flex-start',
            borderRadius: 20,
            padding: '5px 10px',
            background: archived ? '#f1f2f5' : '#e7f7ef',
            color: archived ? '#697386' : '#16875d',
            fontSize: 11,
            fontWeight: 700,
            textTransform: 'capitalize'
          }}
        >
          {project.status || 'active'}
        </span>
      </div>

      <div>
        <h3 style={{ fontSize: 17, marginBottom: 7 }}>{project.title}</h3>
        <p
          style={{
            color: '#778196',
            fontSize: 13,
            lineHeight: 1.6,
            minHeight: 42,
            marginBottom: 0,
            overflowWrap: 'anywhere'
          }}
        >
          {project.description || 'No project description provided.'}
        </p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 'auto', flexWrap: 'wrap' }}>
        <Link
          to={`/projects/${project._id}`}
          style={{
            flex: 1,
            textAlign: 'center',
            background: '#4f46e5',
            color: '#ffffff',
            padding: '10px 12px',
            borderRadius: 8,
            fontSize: 12,
            fontWeight: 700
          }}
        >
          Open project
        </Link>

        <button
          type="button"
          onClick={() => onEdit(project)}
          style={{
            border: '1px solid #e7eaf1',
            background: '#ffffff',
            borderRadius: 8,
            padding: '9px 12px',
            color: '#344054',
            fontWeight: 600
          }}
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(project)}
          aria-label={`Delete ${project.title}`}
          style={{
            border: '1px solid #f3dada',
            background: '#fff8f8',
            borderRadius: 8,
            padding: '9px 12px',
            color: '#d14343',
            fontWeight: 600
          }}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default ProjectCard;
