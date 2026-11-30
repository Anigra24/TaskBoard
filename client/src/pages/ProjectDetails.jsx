
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';
import Loader from '../components/Loader';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';

function ProjectDetails() {
  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const fetchProjectData = useCallback(async () => {
    try {
      setError('');

      const [projectResponse, tasksResponse] = await Promise.all([
        api.get(`/projects/${id}`),
        api.get(`/projects/${id}/tasks`, {
          params: {
            limit: 100,
            sortBy,
            sortOrder: 'asc'
          }
        })
      ]);

      setProject(
        projectResponse.data.project ||
        projectResponse.data.data ||
        projectResponse.data
      );

      const taskResult =
        tasksResponse.data.tasks ||
        tasksResponse.data.data ||
        [];

      setTasks(Array.isArray(taskResult) ? taskResult : []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load project details.');
    } finally {
      setLoading(false);
    }
  }, [id, sortBy]);

  useEffect(() => {
    fetchProjectData();
  }, [fetchProjectData]);

  const openCreateModal = () => {
    setSelectedTask(null);
    setModalOpen(true);
    setNotice('');
  };

  const openEditModal = (task) => {
    setSelectedTask(task);
    setModalOpen(true);
    setNotice('');
  };

  const closeModal = () => {
    if (!submitting) {
      setModalOpen(false);
      setSelectedTask(null);
    }
  };

  const saveTask = async (formData) => {
    try {
      setSubmitting(true);
      setError('');
      setNotice('');

      if (selectedTask) {
        await api.put(`/tasks/${selectedTask._id}`, formData);
        setNotice('Task updated successfully.');
      } else {
        await api.post(`/projects/${id}/tasks`, formData);
        setNotice('Task created successfully.');
      }

      setModalOpen(false);
      setSelectedTask(null);
      await fetchProjectData();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to save task.');
    } finally {
      setSubmitting(false);
    }
  };

  const changeTaskStatus = async (task, nextStatus) => {
    try {
      setError('');
      setNotice('');

      await api.patch(`/tasks/${task._id}/status`, { status: nextStatus });
      setNotice('Task status updated.');
      await fetchProjectData();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to update task status.');
    }
  };

  const deleteTask = async (task) => {
    const confirmed = window.confirm(`Delete "${task.title}"? This cannot be undone.`);
    if (!confirmed) return;

    try {
      setError('');
      setNotice('');
      await api.delete(`/tasks/${task._id}`);
      setNotice('Task deleted successfully.');
      await fetchProjectData();
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete task.');
    }
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = `${task.title} ${task.description || ''}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
      const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, search, statusFilter, priorityFilter]);

  const taskCounts = {
    total: tasks.length,
    todo: tasks.filter((task) => task.status === 'todo').length,
    inProgress: tasks.filter((task) => task.status === 'in-progress').length,
    done: tasks.filter((task) => task.status === 'done').length
  };

  if (loading) return <Loader />;

  if (error && !project) {
    return (
      <div style={{ padding: 25 }}>
        <p style={{ color: '#d14343' }}>{error}</p>
        <Link to="/projects" style={{ color: '#4f46e5', fontWeight: 700 }}>
          Back to projects
        </Link>
      </div>
    );
  }

  if (!project) return null;

  return (
    <div style={{ display: 'grid', gap: 23 }}>
      <div>
        <Link to="/projects" style={{ color: '#4f46e5', fontWeight: 700, fontSize: 13 }}>
          ← Back to projects
        </Link>
      </div>

      <section
        style={{
          background: '#ffffff',
          border: '1px solid #e7eaf1',
          borderRadius: 14,
          padding: 23
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 15, flexWrap: 'wrap' }}>
          <div>
            <span
              style={{
                background: project.status === 'archived' ? '#f1f2f5' : '#e7f7ef',
                color: project.status === 'archived' ? '#697386' : '#16875d',
                padding: '5px 10px',
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 700,
                textTransform: 'capitalize'
              }}
            >
              {project.status}
            </span>

            <h1 style={{ fontSize: 26, margin: '13px 0 7px' }}>{project.title}</h1>
            <p style={{ color: '#778196', marginBottom: 0, lineHeight: 1.6 }}>
              {project.description || 'No project description provided.'}
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            style={{
              border: 0,
              background: '#4f46e5',
              color: '#ffffff',
              padding: '11px 16px',
              borderRadius: 9,
              fontWeight: 700
            }}
          >
            + Add task
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
            gap: 12,
            marginTop: 24
          }}
        >
          {[
            ['Total tasks', taskCounts.total],
            ['To do', taskCounts.todo],
            ['In progress', taskCounts.inProgress],
            ['Completed', taskCounts.done]
          ].map(([label, value]) => (
            <div key={label} style={{ background: '#f7f8fc', borderRadius: 9, padding: 13 }}>
              <div style={{ color: '#778196', fontSize: 11 }}>{label}</div>
              <div style={{ color: '#172033', fontSize: 23, fontWeight: 800, marginTop: 5 }}>{value}</div>
            </div>
          ))}
        </div>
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

      <section style={{ display: 'grid', gap: 13 }}>
        <div>
          <h2 style={{ fontSize: 20, marginBottom: 5 }}>Project tasks</h2>
          <p style={{ color: '#778196', fontSize: 13, marginBottom: 0 }}>
            Manage and track every task in this project.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tasks..."
            style={{ border: '1px solid #e7eaf1', borderRadius: 8, padding: '10px 12px', minWidth: 0 }}
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            style={{ border: '1px solid #e7eaf1', borderRadius: 8, padding: '10px 12px', background: '#ffffff' }}
          >
            <option value="all">All statuses</option>
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
            style={{ border: '1px solid #e7eaf1', borderRadius: 8, padding: '10px 12px', background: '#ffffff' }}
          >
            <option value="all">All priorities</option>
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
          </select>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            style={{ border: '1px solid #e7eaf1', borderRadius: 8, padding: '10px 12px', background: '#ffffff' }}
          >
            <option value="createdAt">Sort by created</option>
            <option value="dueDate">Sort by due date</option>
            <option value="priority">Sort by priority</option>
          </select>
        </div>

        <div style={{ color: '#778196', fontSize: 12 }}>
          Showing {filteredTasks.length} of {tasks.length} tasks
        </div>

        {filteredTasks.length === 0 ? (
          <div style={{ background: '#ffffff', border: '1px dashed #d9deea', borderRadius: 12, padding: 40, textAlign: 'center' }}>
            <h3 style={{ fontSize: 17 }}>No tasks found</h3>
            <p style={{ color: '#778196', marginBottom: 0 }}>
              {tasks.length === 0
                ? 'Create the first task for this project.'
                : 'Try changing your search or filters.'}
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
            {filteredTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={openEditModal}
                onDelete={deleteTask}
                onStatusChange={changeTaskStatus}
              />
            ))}
          </div>
        )}
      </section>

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
              width: 'min(100%, 540px)',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: '#ffffff',
              borderRadius: 15,
              padding: 24,
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div>
                <h2 style={{ fontSize: 20, marginBottom: 5 }}>
                  {selectedTask ? 'Edit task' : 'Create task'}
                </h2>
                <p style={{ color: '#778196', fontSize: 13, marginBottom: 0 }}>
                  {selectedTask ? 'Update task details.' : 'Add a task to this project.'}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={submitting}
                aria-label="Close dialog"
                style={{ border: 0, background: '#f1f2f5', borderRadius: 8, width: 34, height: 34, fontSize: 19 }}
              >
                ×
              </button>
            </div>

            <TaskForm
              task={selectedTask}
              onSubmit={saveTask}
              onCancel={closeModal}
              submitting={submitting}
            />
          </section>
        </div>
      )}
    </div>
  );
}

export default ProjectDetails;
