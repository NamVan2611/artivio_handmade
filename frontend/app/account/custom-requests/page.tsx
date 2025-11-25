"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import API from '@/services/api';
import Link from 'next/link';

interface CustomRequest {
  id: number;
  productName: string;
  description: string;
  imageUrl?: string;
  desiredCompletionTime: string;
  budget: number;
  status: string;
  assignedAdmin?: {
    id: number;
    username: string;
  };
  createdAt: string;
}

export default function MyCustomRequestsPage() {
  const router = useRouter();
  const [requests, setRequests] = useState<CustomRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const response = await API.get('/custom-requests/me');
      setRequests(response.data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      'PENDING_APPROVAL': 'bg-yellow-100 text-yellow-800',
      'IN_PROGRESS': 'bg-blue-100 text-blue-800',
      'COMPLETED': 'bg-green-100 text-green-800',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${colors[status] || 'bg-gray-100 text-gray-800'}`}>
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

  const handleOrder = async (request: CustomRequest) => {
    if (request.status !== 'COMPLETED') {
      alert('This request is not yet completed.');
      return;
    }
    router.push(`/checkout?customRequestId=${request.id}`);
  };

  if (loading) {
    return (
      <div className="container-responsive py-16 text-center">
        <div className="text-6xl mb-4">⏳</div>
        <p className="text-xl text-gray-600">Loading your requests...</p>
      </div>
    );
  }

  return (
    <div className="container-responsive py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Custom Requests</h1>
        <p className="text-gray-600">Track your custom product requests</p>
      </div>

      {requests.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">🎨</div>
          <p className="text-xl text-gray-600 mb-4">No custom requests yet</p>
          <Link href="/custom-request" className="btn-primary">Create Custom Request</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {requests.map((request) => (
            <div key={request.id} className="card overflow-hidden">
              <div className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{request.productName}</h3>
                    <p className="text-gray-600 mb-4">{request.description}</p>
                  </div>
                  <div className="text-right">
                    {getStatusBadge(request.status)}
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-sm">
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
                  {request.status === 'IN_PROGRESS' && request.assignedAdmin && (
                    <div className="flex flex-col gap-2">
                      <Link
                        href={`/chat?requestId=${request.id}`}
                        className="btn-primary"
                      >
                        💬 Chat with Admin
                      </Link>
                      <p className="text-sm text-gray-500">
                        Discuss details and track progress with your assigned admin
                      </p>
                    </div>
                  )}
                  {request.status === 'COMPLETED' && (
                    <div className="flex flex-col gap-2">
                      <div className="p-3 bg-green-50 rounded-lg">
                        <p className="text-sm text-green-800 font-medium">
                          ✅ Your product is completed! Review and confirm your purchase.
                        </p>
                      </div>
                      <button
                        onClick={() => handleOrder(request)}
                        className="btn-primary w-full"
                      >
                        🛒 Place Order
                      </button>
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

