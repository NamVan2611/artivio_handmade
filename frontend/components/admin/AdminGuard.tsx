"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import API from '@/services/api';

interface AdminGuardProps {
  children: React.ReactNode;
}

export default function AdminGuard({ children }: AdminGuardProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      const token = localStorage.getItem('token');
      
      if (!token) {
        router.push('/auth/login');
        return;
      }

      try {
        const res = await API.get('/auth/me');
        const roles = res.data.roles || [];
        const isAdmin = roles.includes('ROLE_ADMIN') || roles.includes('ADMIN');
        
        if (!isAdmin) {
          // Not an admin, redirect to home
          router.push('/');
          return;
        }
        
        setAuthorized(true);
      } catch (err: any) {
        console.error('Auth check error:', err);
        if (err.response?.status === 401) {
          router.push('/auth/login');
        } else {
          router.push('/');
        }
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-brand-blue mb-4"></div>
          <p className="text-xl text-gray-600">Checking authorization...</p>
        </div>
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="card p-8 max-w-md mx-auto text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold mb-2 text-red-600">Access Denied</h2>
          <p className="text-gray-600 mb-6">You don't have permission to access this page.</p>
          <button
            onClick={() => router.push('/')}
            className="btn-primary"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
























