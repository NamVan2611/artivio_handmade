"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import API from '@/services/api';
import { usePathname, useSearchParams } from 'next/navigation';

interface Category {
  id: number;
  name: string;
  slug?: string;
}

export default function CategoriesBar() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selectedCategoryId = searchParams?.get('categoryId');

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await API.get('/categories');
        setCategories(res.data || []);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    }
    fetchCategories();
  }, []);

  // Don't show on admin pages or auth pages
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/auth')) {
    return null;
  }

  if (loading) {
    return (
      <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="flex items-center justify-center py-3">
          <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 dark:border-gray-600 border-t-primary"></div>
        </div>
      </div>
    );
  }

  if (categories.length === 0) {
    return null;
  }

  const isAllSelected = !selectedCategoryId && (pathname === '/products' || pathname === '/');

  return (
    <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 sticky top-[73px] z-40">
      <div className="flex justify-center overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-center gap-1 px-4 sm:px-10 py-3">
          <Link
            href="/products"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              isAllSelected
                ? 'bg-primary text-[#181411]'
                : 'text-[#181411] dark:text-gray-200 hover:bg-primary/10 dark:hover:bg-primary/20'
            }`}
          >
            <span className="material-symbols-outlined text-lg">apps</span>
            Tất cả
          </Link>
          {categories.map((category) => {
            const isSelected = selectedCategoryId === String(category.id);
            return (
              <Link
                key={category.id}
                href={`/products?categoryId=${category.id}`}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-primary text-[#181411]'
                    : 'text-[#181411] dark:text-gray-200 hover:bg-primary/10 dark:hover:bg-primary/20'
                }`}
              >
                <span className="material-symbols-outlined text-lg">category</span>
                {category.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

