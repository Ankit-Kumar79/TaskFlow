import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import { tasksAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);

  useEffect(() => {
    const load = async () => {
      const [statsRes, tasksRes] = await Promise.all([
        tasksAPI.getStats(),
        tasksAPI.getAll({ page: 1, limit: 5 }),
      ]);
      setStats(statsRes.data.data);
      setRecentTasks(tasksRes.data.data);
    };
    load();
  }, []);

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600">Welcome back, {user?.name}</p>
      </div>

      {stats && (
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total Tasks" value={stats.total} color="brand" />
          <StatCard title="Pending" value={stats.pending} color="amber" />
          <StatCard title="In Progress" value={stats.inProgress} color="slate" />
          <StatCard title="Completed" value={stats.completed} color="green" />
        </div>
      )}

      <div className="card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Tasks</h2>
          <Link to="/tasks" className="text-sm font-medium text-brand-600 hover:text-brand-700">
            View all
          </Link>
        </div>
        {recentTasks.length === 0 ? (
          <p className="text-sm text-slate-500">No tasks yet. Create your first task!</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {recentTasks.map((task) => (
              <li key={task._id} className="flex items-center justify-between py-3">
                <span className="font-medium">{task.title}</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs capitalize">{task.status}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;
