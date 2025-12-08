"use client";
import CheckoutForm from '@/components/forms/CheckoutForm'
import API from '@/services/api'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

export default function CheckoutPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(false)
  const [customRequestId, setCustomRequestId] = useState<string | null>(null)
  const [product, setProduct] = useState<any>(null)
  
  useEffect(() => {
    const requestId = searchParams.get('customRequestId')
    if (requestId) {
      setCustomRequestId(requestId)
      fetchCustomRequestProduct(requestId)
    }
  }, [searchParams])
  
  const fetchCustomRequestProduct = async (requestId: string) => {
    try {
      // First, create a product from the custom request
      const productResponse = await API.post(`/products/from-custom-request/${requestId}`)
      setProduct(productResponse.data)
    } catch (error: any) {
      console.error('Error creating product from custom request:', error)
      alert('Failed to create product from custom request: ' + (error.response?.data?.message || error.message))
      router.push('/account/custom-requests')
    }
  }
  
  const handleSubmit = async (data: any) => {
    setLoading(true)
    try {
      let items: any[] = []
      
      if (customRequestId && product) {
        // Order from custom request
        items = [{
          productId: product.id,
          quantity: 1
        }]
      } else {
        // Regular cart order
        const cartItems = JSON.parse(localStorage.getItem('cart') || '[]')
        if (cartItems.length === 0) {
          alert('Your cart is empty! Please add some products.')
          router.push('/products')
          return
        }
        // Filter out invalid items and map to order items
        items = cartItems
          .filter((item: any) => item && item.id && item.quantity && item.quantity > 0)
          .map((item: any) => ({
            productId: Number(item.id), // Ensure it's a number
            quantity: Number(item.quantity) // Ensure it's a number
          }))
        
        if (items.length === 0) {
          alert('No valid items in cart. Please add products to your cart.')
          router.push('/products')
          return
        }
      }

      await API.post('/orders', {
        items: items,
        note: data.note,
        shippingAddress: data.shippingAddress,
        shippingPhone: data.shippingPhone,
        shippingName: data.shippingName,
        paymentMethod: data.paymentMethod
      });
      
      // Clear cart after successful order
      localStorage.removeItem('cart')
      alert('Order placed successfully! 🎉')
      router.push('/account/orders')
    } catch (err: any) {
      console.error('Order error:', err)
      const errorMessage = err.response?.data?.message || err.message || 'Failed to place order. Please try again.'
      alert(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-[#181411] dark:text-gray-200">Thanh toán</h1>
        <p className="text-[#897561] dark:text-gray-400">Hoàn tất đơn hàng của bạn</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card p-8">
          <CheckoutForm onSubmit={handleSubmit} />
          {loading && (
            <div className="mt-4 text-center text-[#897561] dark:text-gray-400">
              Đang xử lý đơn hàng của bạn...
            </div>
          )}
        </div>
        <div className="card p-6">
          <h2 className="text-xl font-bold mb-4 text-[#181411] dark:text-gray-200">Tóm tắt đơn hàng</h2>
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-sm text-[#897561] dark:text-gray-400">Các sản phẩm trong giỏ hàng sẽ hiển thị ở đây</p>
              <p className="text-xs text-[#897561] dark:text-gray-500 mt-2">Đang tích hợp giỏ hàng</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}





