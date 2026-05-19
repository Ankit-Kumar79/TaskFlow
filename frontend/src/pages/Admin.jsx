import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import { adminAPI } from '../services/api';

const Admin = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [search, setSearch] = useState('');

  const loadUsers = async (page = 1) => {
    const { data } = await adminAPI.getUsers({ page, limit: 10, search: search || undefined });
    setUsers(data.data);
    setPagination(data.pagination);
  };

  useEffect(() => {
    adminAPI.getStats().then((res) => setStats(res.data.data));
    loadUsers(1);
  }, [search]);

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user and all their tasks?')) return;
    await adminAPI.deleteUser(id);
    loadUsers(pagination.page);
    const res = await adminAPI.getStats();
    setStats(res.data.data);
  };

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
        <p className="text-slate-600">Manage users and view system statistics</p>
      </div>

      {stats && (
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <StatCard title="Total Users" value={stats.users} color="brand" />
          <StatCard title="Total Tasks" value={stats.tasks} color="green" />
        </div>
      )}

      <div className="card">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold">All Users</h2>
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field max-w-xs"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Email</th>
                <th className="pb-3 font-medium">Role</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b border-slate-50">
                  <td className="py-3 font-medium">{u.name}</td>
                  <td className="py-3 text-slate-600">{u.email}</td>
                  <td className="py-3 capitalize">{u.role}</td>
                  <td className="py-3">
                    <button onClick={() => handleDeleteUser(u._id)} className="text-red-600 hover:underline">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {pagination.pages > 1 && (
          <div className="mt-4 flex justify-center gap-2">
            <button
              disabled={pagination.page <= 1}
              onClick={() => loadUsers(pagination.page - 1)}
              className="btn-secondary"
            >
              Previous
            </button>
            <button
              disabled={pagination.page >= pagination.pages}
              onClick={() => loadUsers(pagination.page + 1)}
              className="btn-secondary"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Admin;
