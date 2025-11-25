"use client";

import API from '@/services/api';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface OrderItem {
  id: number;
  product: {
    id: number;
    name: string;
    imageUrl: string;
    price: number;
  };
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

interface Order {
  id: number;
  totalAmount: number;
  status: string;
  createdAt: string;
  shippingName: string;
  shippingAddress: string;
  shippingPhone: string;
  paymentMethod: string;
  paymentStatus: string;
  items: OrderItem[];
}

export default function MyOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth/login');
      return;
    }

    async function fetchOrders() {
      try {
        const res = await API.get('/orders/me');
        console.log('Orders response:', res.data);
        // Ensure we have an array
        const ordersData = Array.isArray(res.data) ? res.data : [];
        setOrders(ordersData);
      } catch (err: any) {
        console.error('Error fetching orders:', err);
        if (err.response?.status === 401) {
          router.push('/auth/login');
        } else {
          setError(err.message || 'Failed to load orders');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [router]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-800';
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800';
      case 'PENDING': return 'bg-yellow-100 text-yellow-800';
      case 'CANCELLED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="container-responsive py-16 text-center">
        <div className="text-6xl mb-4">⏳</div>
        <p className="text-xl text-gray-600">Loading your orders...</p>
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
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Orders</h1>
        <p className="text-gray-600">View your order history</p>
      </div>

      {orders.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-xl text-gray-600 mb-4">No orders yet</p>
          <Link href="/products" className="btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="card overflow-hidden">
              <div className="bg-gradient-to-r from-brand-blue/10 to-brand-orange/10 p-6 border-b">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold">Order #{order.id}</h3>
                    <p className="text-sm text-gray-600">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-brand-blue">
                      {Number(order.totalAmount).toLocaleString()} ₫
                    </p>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">📦 Items</h4>
                  <div className="space-y-2">
                    {order.items && order.items.length > 0 ? (
                      order.items.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                          <img
                            src={item.product?.imageUrl || 'https://picsum.photos/100'}
                            alt={item.product?.name || 'Product'}
                            className="w-16 h-16 rounded object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-medium">{item.product?.name || 'Unknown Product'}</p>
                            <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                          </div>
                          <p className="font-bold">
                            {Number(item.lineTotal || item.unitPrice * item.quantity).toLocaleString()} ₫
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500">No items found</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
                  {(order.shippingName || order.shippingAddress || order.shippingPhone) && (
                    <div>
                      <h4 className="font-semibold mb-2">🚚 Shipping</h4>
                      {order.shippingName && <p className="text-sm text-gray-600">{order.shippingName}</p>}
                      {order.shippingAddress && <p className="text-sm text-gray-600">{order.shippingAddress}</p>}
                      {order.shippingPhone && <p className="text-sm text-gray-600">{order.shippingPhone}</p>}
                    </div>
                  )}
                  {(order.paymentMethod || order.paymentStatus) && (
                    <div>
                      <h4 className="font-semibold mb-2">💳 Payment</h4>
                      {order.paymentMethod && (
                        <p className="text-sm text-gray-600">Method: {order.paymentMethod}</p>
                      )}
                      {order.paymentStatus && (
                        <p className="text-sm text-gray-600">
                          Status: <span className={order.paymentStatus === 'PAID' ? 'text-green-600 font-medium' : 'text-yellow-600 font-medium'}>
                            {order.paymentStatus}
                          </span>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


