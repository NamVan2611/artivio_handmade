"use client";
import React, { useState, useEffect } from 'react';
import API from '@/services/api';
import Link from 'next/link';
import AdminGuard from '@/components/admin/AdminGuard';

interface OrderItem {
  id: number;
  product: { 
    id: number;
    name: string;
    imageUrl?: string;
    price: number;
  };
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

interface Order {
  id: number;
  user?: { id: number; username: string; email: string };
  totalAmount: number;
  status: string;
  createdAt?: string;
  shippingName?: string;
  shippingAddress?: string;
  shippingPhone?: string;
  paymentMethod?: string;
  paymentStatus?: string;
  items?: OrderItem[];
}

export default function OrdersManagementPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [expandedOrderId, setExpandedOrderId] = useState<number | null>(null);

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await API.get('/orders');
      let data = res.data || [];
      if (statusFilter) {
        data = data.filter((o: Order) => o.status === statusFilter);
      }
      setOrders(data);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id: number, newStatus: string) => {
    try {
      await API.patch(`/orders/${id}/status`, { status: newStatus });
      fetchOrders();
    } catch (err) {
      alert('Failed to update order status');
      console.error(err);
    }
  };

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

  const statuses = ['', 'PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'];

  return (
    <AdminGuard>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container-responsive py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Orders Management</h1>
              <p className="text-gray-600">View and manage customer orders</p>
            </div>
            <Link href="/admin/dashboard" className="btn-secondary">← Back to Dashboard</Link>
          </div>

          <div className="card p-6 shadow-lg border-2 border-gray-100 bg-white mb-6">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-gray-700">Filter by Status:</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="input-clean max-w-xs"
              >
                <option value="">All Orders</option>
                {statuses.filter(s => s).map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="card p-6 shadow-lg border-2 border-gray-100 bg-white overflow-hidden">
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
                      <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Order ID</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Customer</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Total Amount</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {orders.length > 0 ? (
                      orders.map(o => {
                        const isExpanded = expandedOrderId === o.id;
                        return (
                          <React.Fragment key={o.id}>
                            <tr className="hover:bg-purple-50 transition-colors duration-150">
                              <td className="py-4 px-4">
                                <span className="font-mono text-sm font-semibold text-gray-700">#{o.id}</span>
                              </td>
                              <td className="py-4 px-4">
                                <div>
                                  <div className="font-medium text-gray-900">{o.user?.username || 'N/A'}</div>
                                  <div className="text-sm text-gray-500">{o.user?.email || ''}</div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <span className="font-semibold text-brand-blue">{Number(o.totalAmount).toLocaleString()} ₫</span>
                              </td>
                              <td className="py-4 px-4">
                                {getStatusBadge(o.status)}
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => setExpandedOrderId(isExpanded ? null : o.id)}
                                    className="px-3 py-1.5 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition text-sm flex items-center gap-1"
                                  >
                                    <span>{isExpanded ? 'Hide' : 'View'} Details</span>
                                    <svg
                                      className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                  </button>
                                  <select
                                    value={o.status}
                                    onChange={(e) => handleStatusUpdate(o.id, e.target.value)}
                                    className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    {statuses.filter(s => s).map(status => (
                                      <option key={status} value={status}>{status}</option>
                                    ))}
                                  </select>
                                </div>
                              </td>
                            </tr>
                            {isExpanded && (
                              <tr>
                                <td colSpan={5} className="px-4 py-4 bg-gray-50">
                                  <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                                    <h3 className="text-lg font-bold text-gray-900 mb-4">Order Details</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                      <div className="space-y-4">
                                        <div>
                                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Order ID</label>
                                          <p className="text-sm text-gray-900 mt-1 font-mono">#{o.id}</p>
                                        </div>
                                        <div>
                                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Customer</label>
                                          <p className="text-sm text-gray-900 mt-1">{o.user?.username || 'N/A'}</p>
                                          <p className="text-xs text-gray-500 mt-0.5">{o.user?.email || ''}</p>
                                        </div>
                                        <div>
                                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Order Status</label>
                                          <div className="mt-1">
                                            {getStatusBadge(o.status)}
                                          </div>
                                        </div>
                                        {o.createdAt && (
                                          <div>
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Order Date</label>
                                            <p className="text-sm text-gray-900 mt-1">
                                              {new Date(o.createdAt).toLocaleDateString('en-US', { 
                                                year: 'numeric', 
                                                month: 'long', 
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                              })}
                                            </p>
                                          </div>
                                        )}
                                      </div>
                                      <div className="space-y-4">
                                        <div>
                                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Total Amount</label>
                                          <p className="text-lg text-gray-900 mt-1 font-bold text-brand-blue">{Number(o.totalAmount).toLocaleString()} ₫</p>
                                        </div>
                                        <div>
                                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Payment Method</label>
                                          <p className="text-sm text-gray-900 mt-1">{o.paymentMethod || 'Not specified'}</p>
                                        </div>
                                        <div>
                                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Payment Status</label>
                                          <p className={`text-sm mt-1 font-semibold ${
                                            o.paymentStatus === 'PAID' ? 'text-green-600' : 'text-red-600'
                                          }`}>
                                            {o.paymentStatus || 'UNKNOWN'}
                                          </p>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Shipping Information */}
                                    {(o.shippingName || o.shippingAddress || o.shippingPhone) && (
                                      <div className="mb-6 pt-6 border-t border-gray-200">
                                        <h4 className="text-sm font-bold text-gray-900 mb-3">Shipping Information</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                          {o.shippingName && (
                                            <div>
                                              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Name</label>
                                              <p className="text-sm text-gray-900 mt-1">{o.shippingName}</p>
                                            </div>
                                          )}
                                          {o.shippingPhone && (
                                            <div>
                                              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Phone</label>
                                              <p className="text-sm text-gray-900 mt-1">{o.shippingPhone}</p>
                                            </div>
                                          )}
                                          {o.shippingAddress && (
                                            <div className="md:col-span-2">
                                              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Address</label>
                                              <p className="text-sm text-gray-900 mt-1">{o.shippingAddress}</p>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    )}

                                    {/* Order Items */}
                                    {o.items && o.items.length > 0 && (
                                      <div className="pt-6 border-t border-gray-200">
                                        <h4 className="text-sm font-bold text-gray-900 mb-3">Order Items</h4>
                                        <div className="overflow-x-auto">
                                          <table className="w-full text-sm">
                                            <thead className="bg-gray-50">
                                              <tr>
                                                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-700 uppercase">Product</th>
                                                <th className="text-center py-2 px-3 text-xs font-semibold text-gray-700 uppercase">Quantity</th>
                                                <th className="text-right py-2 px-3 text-xs font-semibold text-gray-700 uppercase">Unit Price</th>
                                                <th className="text-right py-2 px-3 text-xs font-semibold text-gray-700 uppercase">Total</th>
                                              </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-100">
                                              {o.items.map((item) => (
                                                <tr key={item.id} className="hover:bg-gray-50">
                                                  <td className="py-3 px-3">
                                                    <div className="flex items-center gap-3">
                                                      {item.product.imageUrl && (
                                                        <img 
                                                          src={item.product.imageUrl} 
                                                          alt={item.product.name}
                                                          className="w-12 h-12 object-cover rounded border border-gray-200"
                                                        />
                                                      )}
                                                      <div>
                                                        <p className="font-medium text-gray-900">{item.product.name}</p>
                                                        <p className="text-xs text-gray-500">ID: #{item.product.id}</p>
                                                      </div>
                                                    </div>
                                                  </td>
                                                  <td className="py-3 px-3 text-center">
                                                    <span className="font-medium text-gray-900">{item.quantity}</span>
                                                  </td>
                                                  <td className="py-3 px-3 text-right">
                                                    <span className="text-gray-700">{Number(item.unitPrice).toLocaleString()} ₫</span>
                                                  </td>
                                                  <td className="py-3 px-3 text-right">
                                                    <span className="font-semibold text-gray-900">{Number(item.lineTotal).toLocaleString()} ₫</span>
                                                  </td>
                                                </tr>
                                              ))}
                                            </tbody>
                                            <tfoot className="bg-gray-50">
                                              <tr>
                                                <td colSpan={3} className="py-3 px-3 text-right font-semibold text-gray-900">
                                                  Grand Total:
                                                </td>
                                                <td className="py-3 px-3 text-right font-bold text-brand-blue text-base">
                                                  {Number(o.totalAmount).toLocaleString()} ₫
                                                </td>
                                              </tr>
                                            </tfoot>
                                          </table>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={5} className="py-12 text-center">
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
        </div>
      </div>
    </AdminGuard>
  );
}




