"use client";
import API from '@/services/api'
import { useEffect, useState } from 'react'

// Statistics Cards Component
export function StatsCards() {
  const [stats, setStats] = useState({ products: 0, orders: 0, users: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, ordersRes, usersRes] = await Promise.all([
          API.get('/products').catch(() => ({ data: { content: [] } })),
          API.get('/orders').catch(() => ({ data: [] })),
          API.get('/users').catch(() => ({ data: [] }))
        ]);

        const products = Array.isArray(productsRes.data?.content) ? productsRes.data.content : (Array.isArray(productsRes.data) ? productsRes.data : []);
        const orders = Array.isArray(ordersRes.data) ? ordersRes.data : [];
        const users = Array.isArray(usersRes.data) ? usersRes.data : [];
        
        const revenue = orders.reduce((sum: number, o: any) => sum + (Number(o.totalAmount) || 0), 0);

        setStats({
          products: products.length,
          orders: orders.length,
          users: users.length,
          revenue
        });
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="card p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-24 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded w-16"></div>
          </div>
        ))}
      </div>
    );
  }

  const statCards = [
    { label: 'Total Products', value: stats.products, icon: '🛍️', color: 'from-blue-500 to-blue-600', bgColor: 'bg-blue-50' },
    { label: 'Total Orders', value: stats.orders, icon: '📦', color: 'from-purple-500 to-purple-600', bgColor: 'bg-purple-50' },
    { label: 'Total Users', value: stats.users, icon: '👥', color: 'from-green-500 to-green-600', bgColor: 'bg-green-50' },
    { label: 'Total Revenue', value: `${(stats.revenue / 1000000).toFixed(1)}M ₫`, icon: '💰', color: 'from-orange-500 to-orange-600', bgColor: 'bg-orange-50' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((stat, index) => (
        <div
          key={index}
          className="card p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-2 border-gray-100 bg-white"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center text-2xl`}>
              {stat.icon}
            </div>
            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${stat.color}`}></div>
          </div>
          <div>
            <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
            <p className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
              {stat.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function AdminProductTable() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true);
  
  useEffect(() => { 
    (async () => { 
      try { 
        const r = await API.get('/products'); 
        const data = r.data?.content || r.data;
        setProducts(Array.isArray(data) ? data : []) 
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    })() 
  }, [])
  
  return (
    <div id="products" className="card p-6 shadow-lg border-2 border-gray-100 bg-white overflow-hidden">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-xl">🛍️</div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Products</h2>
          <p className="text-sm text-gray-500">Manage your product catalog</p>
        </div>
      </div>
      
      {loading ? (
        <div className="py-12 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-brand-blue"></div>
          <p className="mt-4 text-gray-500">Loading products...</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-gray-200">
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Name</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {Array.isArray(products) && products.length > 0 ? (
                products.map(p => (
                  <tr key={p.id} className="hover:bg-blue-50 transition-colors duration-150">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                          {p.name?.charAt(0)?.toUpperCase() || 'P'}
                        </div>
                        <span className="font-medium text-gray-900">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-semibold text-brand-blue">{Number(p.price).toLocaleString()} ₫</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={2} className="py-12 text-center">
                    <div className="text-gray-400 text-4xl mb-2">📦</div>
                    <p className="text-gray-500 font-medium">No products found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export function AdminOrderTable() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true);
  
  useEffect(() => { 
    (async () => { 
      try { 
        const r = await API.get('/orders'); 
        const data = r.data;
        setOrders(Array.isArray(data) ? data : []) 
      } catch (err) {
        console.error('Failed to fetch orders:', err);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    })() 
  }, [])
  
  const getStatusBadge = (status: string) => {
    const statusStyles: Record<string, { bg: string; text: string }> = {
      PENDING: { bg: 'bg-yellow-100', text: 'text-yellow-800' },
      COMPLETED: { bg: 'bg-green-100', text: 'text-green-800' },
      CANCELLED: { bg: 'bg-red-100', text: 'text-red-800' },
      IN_PROGRESS: { bg: 'bg-blue-100', text: 'text-blue-800' },
    };
    const style = statusStyles[status] || { bg: 'bg-gray-100', text: 'text-gray-800' };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${style.bg} ${style.text}`}>
        {status}
      </span>
    );
  };
  
  return (
    <div id="orders" className="card p-6 shadow-lg border-2 border-gray-100 bg-white overflow-hidden">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
        <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center text-xl">📦</div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Orders</h2>
          <p className="text-sm text-gray-500">View and manage customer orders</p>
        </div>
      </div>
      
      {loading ? (
        <div className="py-12 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-purple-500"></div>
          <p className="mt-4 text-gray-500">Loading orders...</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-gray-200">
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">ID</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">User</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Total</th>
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {Array.isArray(orders) && orders.length > 0 ? (
                orders.map(o => (
                  <tr key={o.id} className="hover:bg-purple-50 transition-colors duration-150">
                    <td className="py-4 px-4">
                      <span className="font-mono text-sm font-semibold text-gray-700">#{o.id}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                          {o.user?.username?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <span className="font-medium text-gray-900">{o.user?.username || 'N/A'}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-semibold text-brand-blue">{Number(o.totalAmount).toLocaleString()} ₫</span>
                    </td>
                    <td className="py-4 px-4">
                      {getStatusBadge(o.status)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="py-12 text-center">
                    <div className="text-gray-400 text-4xl mb-2">📋</div>
                    <p className="text-gray-500 font-medium">No orders found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export function AdminUserTable() {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true);
  
  useEffect(() => { 
    (async () => { 
      try { 
        const r = await API.get('/users'); 
        const data = r.data;
        setUsers(Array.isArray(data) ? data : []) 
      } catch (err) {
        console.error('Failed to fetch users:', err);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    })() 
  }, [])
  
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
  
  return (
    <div id="users" className="card p-6 shadow-lg border-2 border-gray-100 bg-white overflow-hidden">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
        <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-xl">👥</div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Users</h2>
          <p className="text-sm text-gray-500">Manage user accounts and roles</p>
        </div>
      </div>
      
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
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {Array.isArray(users) && users.length > 0 ? (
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
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="py-12 text-center">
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
  )
}





