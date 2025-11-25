"use client";
import { useState, useEffect } from 'react';
import API from '@/services/api';
import Link from 'next/link';
import AdminGuard from '@/components/admin/AdminGuard';

interface User {
  id: number;
  username: string;
  email: string;
  roles: string[];
}

export default function UsersManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<{ roles: string[] }>({
    roles: [],
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await API.get('/users');
      setUsers(res.data || []);
    } catch (err) {
      console.error('Failed to fetch users:', err);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleUpdate = async () => {
    if (!editingUser) return;
    try {
      await API.patch(`/users/${editingUser.id}/roles`, { roles: formData.roles });
      setShowModal(false);
      resetForm();
      fetchUsers();
    } catch (err) {
      alert('Failed to update user roles');
      console.error(err);
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({ roles: [...user.roles] });
    setShowModal(true);
  };

  const resetForm = () => {
    setEditingUser(null);
    setFormData({ roles: [] });
  };

  const toggleRole = (role: string) => {
    setFormData(prev => {
      if (prev.roles.includes(role)) {
        return { roles: prev.roles.filter(r => r !== role) };
      } else {
        return { roles: [...prev.roles, role] };
      }
    });
  };

  const getRoleBadge = (roles: string[]) => {
    return roles.map((role, idx) => {
      const isAdmin = role.toUpperCase() === 'ADMIN';
      return (
        <span
          key={idx}
          className={`px-2.5 py-1 rounded-full text-xs font-semibold mr-1 ${
            isAdmin
              ? 'bg-gradient-to-r from-red-100 to-pink-100 text-red-700'
              : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700'
          }`}
        >
          {role}
        </span>
      );
    });
  };

  const availableRoles = ['USER', 'ADMIN'];

  return (
    <AdminGuard>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container-responsive py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Users Management</h1>
              <p className="text-gray-600">Manage user accounts and roles</p>
            </div>
            <Link href="/admin/dashboard" className="btn-secondary">← Back to Dashboard</Link>
          </div>

          <div className="card p-6 shadow-lg border-2 border-gray-100 bg-white overflow-hidden">
            {loading ? (
              <div className="py-12 text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-green-500"></div>
                <p className="mt-4 text-gray-500">Loading users...</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b-2 border-gray-200">
                      <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">User</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Email</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Roles</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {users.length > 0 ? (
                      users.map(u => (
                        <tr key={u.id} className="hover:bg-green-50 transition-colors duration-150">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center text-white font-bold">
                                {u.username?.charAt(0)?.toUpperCase() || 'U'}
                              </div>
                              <span className="font-semibold text-gray-900">{u.username}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-gray-700">{u.email}</span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex flex-wrap gap-1">
                              {getRoleBadge(u.roles || [])}
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <button
                              onClick={() => handleEdit(u)}
                              className="px-3 py-1.5 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition text-sm"
                            >
                              Edit Roles
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="py-12 text-center">
                          <div className="text-gray-400 text-4xl mb-2">👤</div>
                          <p className="text-gray-500 font-medium">No users found</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {showModal && editingUser && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-4">Edit User Roles</h2>
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">User: <span className="font-semibold">{editingUser.username}</span></p>
                    <p className="text-sm text-gray-600">Email: <span className="font-semibold">{editingUser.email}</span></p>
                  </div>
                  <div className="space-y-2 mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Roles:</label>
                    {availableRoles.map(role => (
                      <label key={role} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.roles.includes(role)}
                          onChange={() => toggleRole(role)}
                          className="w-4 h-4 text-brand-blue border-gray-300 rounded focus:ring-brand-blue"
                        />
                        <span className="text-sm text-gray-700">{role}</span>
                      </label>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleRoleUpdate}
                      className="btn-primary flex-1"
                    >
                      Update Roles
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowModal(false);
                        resetForm();
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminGuard>
  );
}




