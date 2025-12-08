"use client";
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import AccountDropdown from './AccountDropdown';
import NotificationBell from './NotificationBell';
import API from '@/services/api';

interface Category {
  id: number;
  name: string;
  slug?: string;
}

export default function Navbar() {
  const [query, setQuery] = useState('');
  const [isMounted, setIsMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await API.get('/categories');
        setCategories(res.data || []);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
        setCategories([]);
      }
    }
    fetchCategories();
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (categoriesRef.current && !categoriesRef.current.contains(event.target as Node)) {
        setIsCategoriesOpen(false);
      }
    }

    if (isCategoriesOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isCategoriesOpen]);

  return (
    <header className="header">
      <div className="container flex" style={{justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0'}}>
        <Link href="/" style={{display: 'flex', alignItems: 'center'}}>
          <img 
            src="/artivio-logo.png" 
            alt="ARTIVIO Handmade" 
            style={{height: '50px', objectFit: 'contain'}}
            onError={(e) => {
              // Fallback nếu logo chưa có
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const fallback = target.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = 'flex';
            }}
          />
          <div className="flex items-center gap-2" style={{display: 'flex'}}>
            <h2 className="text-lg font-bold">ARTIVIO</h2>
          </div>
        </Link>
        <nav className="nav" style={{display: 'flex', gap: '2rem'}}>
          <Link href="/">Trang chủ</Link>
          <div ref={categoriesRef} style={{position: 'relative'}}>
            <button
              onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
              style={{background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 500, paddingBottom: '2px', position: 'relative'}}
              onMouseEnter={() => setIsCategoriesOpen(true)}
            >
              Danh mục
              <span style={{marginLeft: '4px', display: 'inline-block', transform: isCategoriesOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s'}}>▼</span>
            </button>
            {isCategoriesOpen && categories.length > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  marginTop: '8px',
                  background: 'white',
                  borderRadius: '0.5rem',
                  boxShadow: '0 4px 6px rgba(0,0,0,.15)',
                  minWidth: '200px',
                  zIndex: 50,
                  padding: '0.5rem 0'
                }}
                onMouseLeave={() => setIsCategoriesOpen(false)}
              >
                <Link
                  href="/products"
                  onClick={() => setIsCategoriesOpen(false)}
                  style={{
                    display: 'block',
                    padding: '0.75rem 1rem',
                    fontSize: '14px',
                    color: '#3b2f2f',
                    textDecoration: 'none',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  Tất cả
                </Link>
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/products?categoryId=${category.id}`}
                    onClick={() => setIsCategoriesOpen(false)}
                    style={{
                      display: 'block',
                      padding: '0.75rem 1rem',
                      fontSize: '14px',
                      color: '#3b2f2f',
                      textDecoration: 'none',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href="/products">Sản phẩm</Link>
          <Link href="/custom-request">Làm riêng</Link>
          {isMounted && isLoggedIn && <Link href="/account/orders">Đơn hàng</Link>}
          <Link href="#">Liên hệ</Link>
        </nav>
        <div className="flex" style={{gap: '1.5rem'}}>
          <Link href="/cart" className="flex items-center gap-1">
            🛒 Giỏ hàng
          </Link>
          {isMounted ? (
            isLoggedIn ? (
              <>
                {isLoggedIn && <NotificationBell />}
                <AccountDropdown />
              </>
            ) : (
              <Link href="/auth/login">🚪 Đăng nhập</Link>
            )
          ) : (
            <Link href="/auth/login">🚪 Đăng nhập</Link>
          )}
        </div>
      </div>
    </header>
  );
}





