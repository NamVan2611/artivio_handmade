"use client";

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

interface UserInfo {
  username: string;
  roles: string[];
}

export default function AccountDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);

    // Try to get user info from localStorage if available
    const userStr = localStorage.getItem('userInfo');
    if (userStr) {
      try {
        setUserInfo(JSON.parse(userStr));
      } catch (e) {
        // Ignore parse errors
      }
    }
  }, []);

  // Listen for storage changes to update state when login/logout happens
  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem('token');
      setIsLoggedIn(!!token);
      const userStr = localStorage.getItem('userInfo');
      if (userStr) {
        try {
          setUserInfo(JSON.parse(userStr));
        } catch (e) {
          setUserInfo(null);
        }
      } else {
        setUserInfo(null);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    setIsLoggedIn(false);
    setIsOpen(false);
    router.push('/');
  };

  if (!isLoggedIn) {
    return (
      <Link 
        href="/auth/login" 
        className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-gray-100 text-sm font-medium transition"
      >
        <span>👤</span>
        <span className="hidden sm:inline">Login</span>
      </Link>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-gray-100 text-sm font-medium transition"
      >
        <span>👤</span>
        <span className="hidden sm:inline">{userInfo?.username || 'Account'}</span>
        <svg 
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 card shadow-lg z-50 overflow-hidden">
          <div className="p-2">
            <Link
              href="/account/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition text-sm"
            >
              <span className="text-xl">👤</span>
              <div>
                <p className="font-medium text-gray-900">Profile</p>
                <p className="text-xs text-gray-500">Account information</p>
              </div>
            </Link>

            <Link
              href="/account/orders"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition text-sm"
            >
              <span className="text-xl">📦</span>
              <div>
                <p className="font-medium text-gray-900">Orders</p>
                <p className="text-xs text-gray-500">Order history</p>
              </div>
            </Link>

            <Link
              href="/account/custom-requests"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition text-sm"
            >
              <span className="text-xl">🎨</span>
              <div>
                <p className="font-medium text-gray-900">Custom Requests</p>
                <p className="text-xs text-gray-500">My custom orders</p>
              </div>
            </Link>

            {(userInfo?.roles?.includes('ROLE_ADMIN') || userInfo?.roles?.includes('ADMIN')) && (
              <Link
                href="/admin/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 transition text-sm"
              >
                <span className="text-xl">⚙️</span>
                <div>
                  <p className="font-medium text-blue-900">Admin</p>
                  <p className="text-xs text-blue-600">Dashboard</p>
                </div>
              </Link>
            )}

            <div className="border-t my-2"></div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 transition text-sm text-red-600"
            >
              <span className="text-xl">🚪</span>
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


