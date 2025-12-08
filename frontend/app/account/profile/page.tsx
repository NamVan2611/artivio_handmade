"use client";

import API from '@/services/api';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface UserInfo {
  id: number;
  username: string;
  email: string;
  roles: string[];
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth/login');
      return;
    }

    async function fetchUserInfo() {
      try {
        const res = await API.get('/auth/me');
        setUser(res.data);
      } catch (err: any) {
        if (err.response?.status === 401) {
          router.push('/auth/login');
        } else {
          setError(err.message || 'Failed to load profile');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchUserInfo();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/auth/login');
  };

  if (loading) {
    return (
      <div className="container-responsive py-16 text-center">
        <div className="text-6xl mb-4">⏳</div>
        <p className="text-xl text-gray-600">Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-responsive py-16">
        <div className="card p-8 max-w-md mx-auto text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold mb-2 text-red-600">Error</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-responsive py-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Account Information</h1>
          <p className="text-gray-600">Manage your account settings</p>
        </div>

        <div className="card p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              👤 Username
            </label>
            <input
              type="text"
              value={user?.username || ''}
              disabled
              className="input w-full bg-gray-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ✉️ Email
            </label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="input w-full bg-gray-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              🔑 Role
            </label>
            <div className="flex gap-2">
              {user?.roles.map(role => (
                <span key={role} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {role}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t">
            <h2 className="text-lg font-bold mb-4">Account Actions</h2>
            <div className="space-y-3">
              <button
                onClick={handleLogout}
                className="w-full btn-outline text-red-600 border-red-600 hover:bg-red-600 hover:text-white"
              >
                🚪 Sign Out
              </button>
            </div>
          </div>

          <div className="pt-6 border-t">
            <p className="text-sm text-gray-500 text-center">
              Need to update your information? Contact support for assistance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

























