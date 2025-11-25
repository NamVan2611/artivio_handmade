"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import CustomRequestForm from '@/components/forms/CustomRequestForm';
import API from '@/services/api';

export default function CustomRequestPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (data: any) => {
    setLoading(true);
    try {
      await API.post('/custom-requests', data);
      setSuccess(true);
      setTimeout(() => {
        router.push('/account/custom-requests');
      }, 3000);
    } catch (error: any) {
      console.error('Error submitting request:', error);
      alert('Failed to submit request: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="card p-8 text-center">
            <div className="text-6xl mb-4">✅</div>
            <h1 className="text-2xl font-bold text-[#181411] dark:text-gray-200 mb-4">Yêu cầu đã được gửi thành công!</h1>
            <p className="text-[#897561] dark:text-gray-400 mb-6">
              Yêu cầu của bạn đã được gửi, vui lòng chờ xác nhận từ quản trị viên.
            </p>
            <p className="text-sm text-[#897561] dark:text-gray-500">
              Đang chuyển hướng đến trang đơn hàng của bạn...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="card p-8">
          <h1 className="text-3xl font-bold text-[#181411] dark:text-gray-200 mb-2">Yêu cầu tùy chỉnh</h1>
          <p className="text-[#897561] dark:text-gray-400 mb-8">
            Điền vào biểu mẫu bên dưới để yêu cầu một sản phẩm thủ công tùy chỉnh. Đội ngũ của chúng tôi sẽ xem xét yêu cầu của bạn và phản hồi sớm nhất.
          </p>
          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <p className="mt-4 text-[#897561] dark:text-gray-400">Đang gửi yêu cầu của bạn...</p>
            </div>
          ) : (
            <CustomRequestForm onSubmit={handleSubmit} />
          )}
        </div>
      </div>
    </div>
  );
}

