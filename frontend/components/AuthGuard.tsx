"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import API from '@/services/api';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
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
        await API.get('/auth/me');
        setAuthorized(true);
      } catch (err: any) {
        console.error('Auth check error:', err);
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('userInfo');
          router.push('/auth/login');
        } else {
          router.push('/auth/login');
        }
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 dark:border-gray-700 border-t-primary mb-4"></div>
          <p className="text-xl text-[#181411] dark:text-gray-200">Đang kiểm tra đăng nhập...</p>
        </div>
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
        <div className="card p-8 max-w-md mx-auto text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold mb-2 text-[#181411] dark:text-gray-200">Yêu cầu đăng nhập</h2>
          <p className="text-[#897561] dark:text-gray-400 mb-6">Vui lòng đăng nhập để xem sản phẩm.</p>
          <button
            onClick={() => router.push('/auth/login')}
            className="btn-primary"
          >
            Đăng nhập ngay
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}








