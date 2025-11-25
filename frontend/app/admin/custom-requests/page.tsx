"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import API from '@/services/api';
import AdminGuard from '@/components/admin/AdminGuard';
import AdminSidebar from '@/components/admin/AdminSidebar';

interface CustomRequest {
  id: number;
  productName: string;
  description: string;
  imageUrl?: string;
  desiredCompletionTime: string;
  budget: number;
  status: string;
  customer: {
    id: number;
    username: string;
    email: string;
  };
  assignedAdmin?: {
    id: number;
    username: string;
  };
  createdAt: string;
}

export default function CustomRequestsPage() {
  const router = useRouter();
  const [requests, setRequests] = useState<CustomRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    fetchRequests();
    fetchCurrentUser();
  }, []);

  const fetchCurrentUser = async () => {
    try {
      const response = await API.get('/auth/me');
      setCurrentUser(response.data);
    } catch (error) {
      console.error('Error fetching current user:', error);
    }
  };

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const response = await API.get('/custom-requests');
      setRequests(response.data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (requestId: number) => {
    if (!confirm('Accept this custom request? You will be able to start a private chat with the customer.')) {
      return;
    }
    try {
      await API.post(`/custom-requests/${requestId}/accept`);
      alert('Request accepted successfully! A private chat room has been created. You can now discuss details with the customer.');
      fetchRequests();
      // Optionally redirect to chat (using replace to prevent back button issues)
      if (confirm('Would you like to open the chat now?')) {
        router.push(`/chat?requestId=${requestId}`);
      }
    } catch (error: any) {
      console.error('Error accepting request:', error);
      alert('Failed to accept request: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleMarkComplete = async (requestId: number) => {
    if (!confirm('Mark this request as completed? This will notify the customer.')) {
      return;
    }
    try {
      await API.post(`/custom-requests/${requestId}/complete`);
      alert('Request marked as completed! Customer has been notified.');
      fetchRequests();
    } catch (error: any) {
      console.error('Error marking complete:', error);
      alert('Failed to mark complete: ' + (error.response?.data?.message || error.message));
    }
  };

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      'PENDING_APPROVAL': 'bg-yellow-100 text-yellow-800',
      'IN_PROGRESS': 'bg-blue-100 text-blue-800',
      'COMPLETED': 'bg-green-100 text-green-800',
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status] || 'bg-gray-100 text-gray-800'}`}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  return (
    <AdminGuard>
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <AdminSidebar />
            </div>
            <div className="lg:col-span-3">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Custom Requests</h1>
            <p className="mt-2 text-gray-600">Manage all custom product requests from customers</p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
              <p className="mt-4 text-gray-600">Loading requests...</p>
            </div>
          ) : requests.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-600">No custom requests found.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {requests.map((request) => (
                <div key={request.id} className="bg-white rounded-lg shadow overflow-hidden">
                  <div className="p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-bold text-gray-900">Request #{request.id}</h3>
                          {getStatusBadge(request.status)}
                        </div>
                        <h4 className="text-xl font-semibold text-gray-900 mb-2">{request.productName}</h4>
                        <p className="text-gray-600 mb-4">{request.description}</p>
                      </div>
                    </div>

                    {request.imageUrl && (
                      <div className="mb-4">
                        <img
                          src={request.imageUrl}
                          alt={request.productName}
                          className="w-full max-w-md h-auto rounded-lg"
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 text-sm">
                      <div>
                        <p className="text-gray-500">Customer</p>
                        <p className="font-semibold">{request.customer.username}</p>
                        <p className="text-gray-500 text-xs">{request.customer.email}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Budget</p>
                        <p className="font-semibold">{formatCurrency(request.budget)}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Desired Completion</p>
                        <p className="font-semibold">{formatDate(request.desiredCompletionTime)}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Submitted</p>
                        <p className="font-semibold">{formatDate(request.createdAt)}</p>
                      </div>
                    </div>

                    {request.assignedAdmin && (
                      <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm text-gray-600">
                          Assigned to: <span className="font-semibold">{request.assignedAdmin.username}</span>
                        </p>
                      </div>
                    )}

                    <div className="pt-4 border-t">
                      <div className="flex flex-wrap gap-2">
                        {request.status === 'PENDING_APPROVAL' && (
                          <button
                            onClick={() => handleAccept(request.id)}
                            className="btn-primary"
                          >
                            ✅ Accept Request
                          </button>
                        )}
                        {request.status === 'IN_PROGRESS' && 
                         request.assignedAdmin?.id === currentUser?.id && (
                          <button
                            onClick={() => handleMarkComplete(request.id)}
                            className="btn-primary bg-green-600 hover:bg-green-700"
                          >
                            ✓ Mark Complete
                          </button>
                        )}
                        {(request.status === 'IN_PROGRESS' || request.status === 'PENDING_APPROVAL') && (
                          <button
                            onClick={() => router.push(`/chat?requestId=${request.id}`)}
                            className="btn-primary bg-blue-600 hover:bg-blue-700"
                          >
                            💬 Chat
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
            </div>
          </div>
        </div>
      </div>
    </AdminGuard>
  );
}

