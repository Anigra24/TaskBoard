
import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';
import StatCard from '../components/StatCard';
import UpcomingTasks from '../components/UpcomingTasks';

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchSummary = useCallback(async () => {
    try {
      setError('');
      const response = await api.get('/dashboard/summary');
      setSummary(response.data.summary || response.data.data || response.data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
        'Unable to load dashboard information.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div style={{ padding: 25 }}>
        <h2>Dashboard</h2>
        <p style={{ color: '#d14343' }}>{error}</p>
        <button
          type="button"
          onClick={fetchSummary}
          style={{
            border: 0,
            borderRadius: 8,
            padding: '10px 16px',
            background: '#4f46e5',
            color: '#ffffff',
            fontWeight: 700
          }}
        >
          Try again
        </button>
      </div>
    );
  }

  const projects = summary?.projects || {};
  const tasks = summary?.tasks || {};

  const statistics = [
    {
      label: 'Total projects',
      value: projects.total,
      detail: `${projects.active || 0} active projects`,
      icon: '▦',
      accent: '#4f46e5'
    },
    {
      label: 'Total tasks',
      value: tasks.total,
      detail: 'Across all your projects',
      icon: '✓',
      accent: '#16875d'
    },
    {
      label: 'In progress',
      value: tasks.inProgress,
      detail: 'Tasks currently being worked on',
      icon: '◷',
      accent: '#b7791f'
    },
    {
      label: 'Overdue tasks',
      value: tasks.overdue,
      detail: 'Tasks that need your attention',
      icon: '!',
      accent: '#d14343'
    }
  ];

  const completed = Number(tasks.done || 0);
  const total = Number(tasks.total || 0);
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div style={{ display: 'grid', gap: 25 }}>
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
            OVERVIEW
          </p>
          <h1 style={{ fontSize: 27, marginBottom: 6 }}>Dashboard</h1>
          <p style={{ color: '#778196', marginBottom: 0 }}>
            Here's what's happening across your workspace.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchSummary}
          style={{
            background: '#ffffff',
            border: '1px solid #e7eaf1',
            borderRadius: 9,
            padding: '10px 15px',
            color: '#172033',
            fontWeight: 700
          }}
        >
          ↻ Refresh
        </button>
      </section>

      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
          gap: 16
        }}
      >
        {statistics.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section
        style={{
          background: '#ffffff',
          border: '1px solid #e7eaf1',
          borderRadius: 14,
          padding: 22
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 15 }}>
          <div>
            <h2 style={{ fontSize: 18, marginBottom: 5 }}>Task completion</h2>
            <p style={{ color: '#778196', fontSize: 13, marginBottom: 0 }}>
              Overall progress across your tasks
            </p>
          </div>
          <strong style={{ color: '#4f46e5', fontSize: 22 }}>{progress}%</strong>
        </div>

        <div
          style={{
            height: 9,
            background: '#edf0f7',
            borderRadius: 20,
            overflow: 'hidden',
            marginTop: 18
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              background: '#4f46e5',
              borderRadius: 20,
              transition: 'width 0.3s ease'
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
            marginTop: 13,
            color: '#778196',
            fontSize: 12
          }}
        >
          <span>{completed} completed</span>
          <span>{tasks.todo || 0} to do</span>
          <span>{tasks.inProgress || 0} in progress</span>
        </div>
      </section>

      <UpcomingTasks tasks={summary?.upcomingTasks || []} />
    </div>
  );
}

export default Dashboard;
