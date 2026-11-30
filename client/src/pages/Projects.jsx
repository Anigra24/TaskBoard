
import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';
import ProjectCard from '../components/ProjectCard';
import ProjectForm from '../components/ProjectForm';

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const fetchProjects = useCallback(async () => {
    try {
      setError('');
      const response = await api.get('/projects');
      const result = response.data.projects || response.data.data || response.data;
      setProjects(Array.isArray(result) ? result : []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load projects.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const openCreateModal = () => {
    setSelectedProject(null);
    setModalOpen(true);
    setNotice('');
  };

  const openEditModal = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
    setNotice('');
  };

  const closeModal = () => {
    if (!submitting) {
      setModalOpen(false);
      setSelectedProject(null);
    }
  };

  const saveProject = async (formData) => {
    try {
      setSubmitting(true);
      setError('');
      setNotice('');

      if (selectedProject) {
        await api.put(`/projects/${selectedProject._id}`, formData);
        setNotice('Project updated successfully.');
      } else {
        await api.post('/projects', formData);
        setNotice('Project created successfully.');
      }

      setModalOpen(false);
      setSelectedProject(null);
      await fetchProjects();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to save the project.');
    } finally {
      setSubmitting(false);
    }
  };

  const deleteProject = async (project) => {
    const confirmed = window.confirm(
      `Delete "${project.title}" and all of its tasks? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setError('');
      setNotice('');
      await api.delete(`/projects/${project._id}`);
      setNotice('Project deleted successfully.');
      await fetchProjects();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete the project.');
    }
  };

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = `${project.title} ${project.description || ''}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus = status === 'all' || project.status === status;

    return matchesSearch && matchesStatus;
  });

  if (loading) return <Loader />;

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <section
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 15,
          flexWrap: 'wrap'
        }}
      >
        <div>
          <p style={{ color: '#4f46e5', fontWeight: 700, fontSize: 12, letterSpacing: 1 }}>
            WORKSPACE
          </p>
          <h1 style={{ fontSize: 27, marginBottom: 6 }}>Projects</h1>
          <p style={{ color: '#778196', marginBottom: 0 }}>
            Organize your work and manage your project tasks.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          style={{
            border: 0,
            background: '#4f46e5',
            color: '#ffffff',
            padding: '12px 17px',
            borderRadius: 9,
            fontWeight: 700
          }}
        >
          + New project
        </button>
      </section>

      {error && (
        <div style={{ background: '#fff1f1', color: '#b42318', padding: 13, borderRadius: 9 }}>
          {error}
        </div>
      )}

      {notice && (
        <div style={{ background: '#eaf8f0', color: '#16875d', padding: 13, borderRadius: 9 }}>
          {notice}
        </div>
      )}

      <section
        style={{
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          background: '#ffffff',
          border: '1px solid #e7eaf1',
          borderRadius: 12,
          padding: 15
        }}
      >
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search projects..."
          style={{
            flex: '1 1 220px',
            minWidth: 0,
            border: '1px solid #e7eaf1',
            borderRadius: 8,
            padding: '10px 12px'
          }}
        />

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          style={{
            border: '1px solid #e7eaf1',
            borderRadius: 8,
            padding: '10px 12px',
            background: '#ffffff'
          }}
        >
          <option value="all">All projects</option>
          <option value="active">Active</option>
          <option value="archived">Archived</option>
        </select>
      </section>

      <div style={{ color: '#778196', fontSize: 13 }}>
        Showing {filteredProjects.length} of {projects.length} projects
      </div>

      {filteredProjects.length === 0 ? (
        <div
          style={{
            background: '#ffffff',
            border: '1px dashed #d9deea',
            borderRadius: 14,
            padding: '55px 20px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: 34, marginBottom: 12 }}>▦</div>
          <h2 style={{ fontSize: 18 }}>No projects found</h2>
          <p style={{ color: '#778196' }}>
            {projects.length === 0
              ? 'Create your first project to get started.'
              : 'Try changing your search or status filter.'}
          </p>
          {projects.length === 0 && (
            <button
              type="button"
              onClick={openCreateModal}
              style={{
                border: 0,
                background: '#4f46e5',
                color: '#ffffff',
                padding: '10px 16px',
                borderRadius: 8,
                fontWeight: 700
              }}
            >
              Create your first project
            </button>
          )}
        </div>
      ) : (
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 17
          }}
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              onEdit={openEditModal}
              onDelete={deleteProject}
            />
          ))}
        </section>
      )}

      {modalOpen && (
        <div
          onClick={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: 'rgba(15, 23, 42, 0.48)',
            display: 'grid',
            placeItems: 'center',
            padding: 18
          }}
        >
          <section
            style={{
              width: 'min(100%, 520px)',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: '#ffffff',
              borderRadius: 15,
              padding: 24,
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
              <div>
                <h2 style={{ fontSize: 20, marginBottom: 5 }}>
                  {selectedProject ? 'Edit project' : 'Create project'}
                </h2>
                <p style={{ color: '#778196', fontSize: 13, marginBottom: 0 }}>
                  {selectedProject ? 'Update your project details.' : 'Add a new project to your workspace.'}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={submitting}
                aria-label="Close dialog"
                style={{
                  border: 0,
                  background: '#f1f2f5',
                  borderRadius: 8,
                  width: 34,
                  height: 34,
                  fontSize: 19
                }}
              >
                ×
              </button>
            </div>

            <ProjectForm
              project={selectedProject}
              onSubmit={saveProject}
              onCancel={closeModal}
              submitting={submitting}
            />
          </section>
        </div>
      )}
    </div>
  );
}

export default Projects;
