"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AccountDropdown from './AccountDropdown';
import NotificationBell from './NotificationBell';

export default function Navbar() {
  const [query, setQuery] = useState('');
  const [isMounted, setIsMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-gray-200 dark:border-b-gray-700 px-4 sm:px-10 py-3 sticky top-0 glass z-50">
      <div className="flex items-center gap-4 text-[#181411] dark:text-gray-200">
        <div className="size-6 text-primary">
          <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L1 9l4 12h14l4-12L12 2zm0 3.5l6.5 4.5-2.5 7.5H8l-2.5-7.5L12 5.5z"></path>
          </svg>
        </div>
        <Link href="/">
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Artivio</h2>
        </Link>
      </div>
      <div className="flex flex-1 justify-end gap-8">
        <div className="hidden md:flex items-center gap-9">
          <Link href="/products" className="text-sm font-medium leading-normal hover:text-primary transition-colors">
            Sản phẩm
          </Link>
          <Link href="/custom-request" className="text-sm font-medium leading-normal hover:text-primary transition-colors">
            Yêu cầu làm riêng
          </Link>
        </div>
        {isMounted && isLoggedIn && <NotificationBell />}
        <AccountDropdown />
        <Link href="/cart" className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 w-10 bg-gray-200 dark:bg-gray-800 text-[#181411] dark:text-gray-200 hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors">
          <span className="material-symbols-outlined text-xl">shopping_cart</span>
        </Link>
      </div>
    </header>
  );
}





