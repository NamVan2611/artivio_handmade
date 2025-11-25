"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminSidebar() {
  const pathname = usePathname();
  
  const navItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: '📊', color: 'from-blue-500 to-blue-600' },
    { href: '/admin/products', label: 'Products', icon: '🛍️', color: 'from-purple-500 to-purple-600' },
    { href: '/admin/categories', label: 'Categories', icon: '🏷️', color: 'from-green-500 to-green-600' },
    { href: '/admin/orders', label: 'Orders', icon: '📦', color: 'from-orange-500 to-orange-600' },
    { href: '/admin/custom-requests', label: 'Custom Requests', icon: '🎨', color: 'from-indigo-500 to-indigo-600' },
    { href: '/admin/users', label: 'Users', icon: '👥', color: 'from-pink-500 to-pink-600' },
  ];

  return (
    <aside className="card p-6 h-fit sticky top-24 shadow-xl border-2 border-gray-200 bg-white">
      <div className="mb-6 pb-4 border-b-2 border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-1">Admin Panel</h2>
        <p className="text-sm text-gray-500">Quick Navigation</p>
      </div>
      <nav className="space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/admin/dashboard' && pathname?.startsWith(item.href));
          return (
            <Link
              key={item.href}
              className={`group flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 transform ${
                isActive
                  ? `bg-gradient-to-r ${item.color} text-white shadow-lg scale-105`
                  : 'text-gray-700 hover:bg-gray-50 hover:shadow-md hover:scale-102 border border-transparent hover:border-gray-200'
              }`}
              href={item.href}
            >
              <span className={`text-2xl transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                {item.icon}
              </span>
              <span className={`font-semibold text-sm ${isActive ? 'text-white' : 'text-gray-700 group-hover:text-brand-blue'}`}>
                {item.label}
              </span>
              {isActive && (
                <span className="ml-auto w-2 h-2 rounded-full bg-white animate-pulse"></span>
              )}
            </Link>
          );
        })}
      </nav>
      
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 border border-gray-200">
          <p className="text-xs font-semibold text-gray-600 mb-1">Quick Stats</p>
          <p className="text-xs text-gray-500">View analytics and manage your store efficiently</p>
        </div>
      </div>
    </aside>
  )
}





