import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import TaskForm from '../components/TaskForm';
import { tasksAPI } from '../services/api';

const statusColors = {
  pending: 'bg-amber-100 text-amber-800',
  'in-progress': 'bg-blue-100 text-blue-800',
  completed: 'bg-emerald-100 text-emerald-800',
};

const priorityColors = {
  low: 'text-slate-500',
  medium: 'text-amber-600',
  high: 'text-red-600',
};

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async (page = 1) => {
    setLoading(true);
    try {
      const { data } = await tasksAPI.getAll({
        page,
        limit: 10,
        search: search || undefined,
        status: statusFilter || undefined,
        priority: priorityFilter || undefined,
      });
      setTasks(data.data);
      setPagination(data.pagination);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks(1);
  }, [search, statusFilter, priorityFilter]);

  const handleCreate = async (payload) => {
    await tasksAPI.create(payload);
    setShowForm(false);
    fetchTasks(pagination.page);
  };

  const handleUpdate = async (payload) => {
    await tasksAPI.update(editing._id, payload);
    setEditing(null);
    fetchTasks(pagination.page);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await tasksAPI.delete(id);
    fetchTasks(pagination.page);
  };

  const formatDate = (d) => (d ? new Date(d).toLocaleDateString() : '-');

  return (
    <Layout>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tasks</h1>
          <p className="text-slate-600">Manage your tasks with search and filters</p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
          className="btn-primary"
        >
          + New Task
        </button>
      </div>

      {/* Filters */}
      <div className="card mb-6 grid gap-3 sm:grid-cols-4">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field sm:col-span-2"
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field">
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="input-field">
          <option value="">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h2 className="mb-4 text-lg font-semibold">Create Task</h2>
          <TaskForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} submitLabel="Create" />
        </div>
      )}

      {editing && (
        <div className="card mb-6">
          <h2 className="mb-4 text-lg font-semibold">Edit Task</h2>
          <TaskForm
            initial={{
              title: editing.title,
              description: editing.description || '',
              status: editing.status,
              priority: editing.priority,
              dueDate: editing.dueDate ? editing.dueDate.slice(0, 10) : '',
            }}
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        </div>
      )}

      <div className="card overflow-x-auto">
        {loading ? (
          <p className="py-8 text-center text-slate-500">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="py-8 text-center text-slate-500">No tasks found.</p>
        ) : (
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="pb-3 font-medium">Title</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Priority</th>
                <th className="pb-3 font-medium">Due</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task._id} className="border-b border-slate-50">
                  <td className="py-3 font-medium">{task.title}</td>
                  <td className="py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs capitalize ${statusColors[task.status]}`}>
                      {task.status}
                    </span>
                  </td>
                  <td className={`py-3 capitalize ${priorityColors[task.priority]}`}>{task.priority}</td>
                  <td className="py-3 text-slate-500">{formatDate(task.dueDate)}</td>
                  <td className="py-3">
                    <button onClick={() => setEditing(task)} className="mr-2 text-brand-600 hover:underline">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(task._id)} className="text-red-600 hover:underline">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {pagination.pages > 1 && (
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="text-sm text-slate-500">
              Page {pagination.page} of {pagination.pages} ({pagination.total} total)
            </span>
            <div className="flex gap-2">
              <button
                disabled={pagination.page <= 1}
                onClick={() => fetchTasks(pagination.page - 1)}
                className="btn-secondary disabled:opacity-50"
              >
                Previous
              </button>
              <button
                disabled={pagination.page >= pagination.pages}
                onClick={() => fetchTasks(pagination.page + 1)}
                className="btn-secondary disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Tasks;
