"use client";

import CartItem from '@/components/CartItem'
import OrderSummary from '@/components/OrderSummary'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface CartItemType {
  id: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

export default function CartPage() {
  const router = useRouter()
  const [items, setItems] = useState<CartItemType[]>([])

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    // Filter out invalid items (missing required fields)
    const validItems = cart.filter((item: CartItemType) => 
      item && 
      typeof item.id === 'number' && 
      typeof item.name === 'string' && 
      typeof item.price === 'number' && 
      typeof item.quantity === 'number'
    )
    setItems(validItems)
    // Update localStorage with cleaned data
    if (validItems.length !== cart.length) {
      localStorage.setItem('cart', JSON.stringify(validItems))
    }
  }, [])

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id)
      return
    }
    const updated = items.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    )
    setItems(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
  }

  const removeItem = (id: number) => {
    const updated = items.filter(item => item.id !== id)
    setItems(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
  }

  const subtotal = items.reduce((s, i) => s + (i.price || 0) * i.quantity, 0)

  if (items.length === 0) {
    return (
      <div className="py-16">
        <div className="card p-12 text-center max-w-md mx-auto">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold mb-2 text-[#181411] dark:text-gray-200">Giỏ hàng của bạn trống</h2>
          <p className="text-[#897561] dark:text-gray-400 mb-6">Thêm những sản phẩm thủ công đẹp mắt vào giỏ hàng!</p>
          <Link href="/products" className="btn-primary">
            Bắt đầu mua sắm
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-[#181411] dark:text-gray-200">Giỏ hàng</h1>
        <p className="text-[#897561] dark:text-gray-400">{items.length} sản phẩm trong giỏ hàng</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card p-6">
          <h2 className="text-lg font-semibold mb-4 text-[#181411] dark:text-gray-200">Sản phẩm</h2>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 py-4 border-b border-gray-200 dark:border-gray-700">
                <img src={item.imageUrl || 'https://picsum.photos/120'} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                <div className="flex-1">
                  <div className="font-medium text-[#181411] dark:text-gray-200">{item.name}</div>
                  <div className="text-sm text-primary font-semibold">{(item.price || 0).toLocaleString()} ₫</div>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 text-[#181411] dark:text-gray-200 transition-colors"
                  >
                    −
                  </button>
                  <span className="w-10 text-center font-medium text-[#181411] dark:text-gray-200">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 text-[#181411] dark:text-gray-200 transition-colors"
                  >
                    +
                  </button>
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 ml-4 transition-colors"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
                <div className="font-bold text-lg w-24 text-right text-[#181411] dark:text-gray-200">
                  {((item.price || 0) * item.quantity).toLocaleString()} ₫
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="sticky top-24 self-start">
          <OrderSummary subtotal={subtotal} />
        </div>
      </div>
    </div>
  )
}





