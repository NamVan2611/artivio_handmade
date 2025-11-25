"use client";

import API from '@/services/api'
import AuthGuard from '@/components/AuthGuard'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  material?: string;
  stock?: number;
  imageUrl?: string;
  category?: { id: number; name: string };
  createdAt?: string;
}

export default function ProductDetailClient({ id }: { id: string }) {
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await API.get(`/products/${id}`)
        setProduct(res.data)
      } catch {
        setProduct(null)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  const addToCart = () => {
    if (!product) return

    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existingItem = cart.find((item: any) => item.id === product.id)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        quantity: quantity
      })
    }

    localStorage.setItem('cart', JSON.stringify(cart))
    
    // Show toast notification
    const toast = document.createElement('div')
    toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in'
    toast.textContent = `✓ ${quantity} x ${product.name} added to cart!`
    document.body.appendChild(toast)
    setTimeout(() => {
      toast.remove()
    }, 3000)
  }

  const buyNow = () => {
    addToCart()
    setTimeout(() => {
      router.push('/checkout')
    }, 500)
  }

  if (loading) {
    return (
      <div className="py-16">
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 dark:border-gray-700 border-t-primary mb-4"></div>
          <p className="text-xl text-[#181411] dark:text-gray-200">Đang tải thông tin sản phẩm...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="text-6xl mb-6">😕</div>
          <h2 className="text-3xl font-bold mb-3 text-[#181411] dark:text-gray-200">Không tìm thấy sản phẩm</h2>
          <p className="text-[#897561] dark:text-gray-400 mb-8">Sản phẩm này không tồn tại hoặc đã bị xóa.</p>
          <Link href="/products" className="btn-primary">Xem tất cả sản phẩm</Link>
        </div>
      </div>
    )
  }

  const isOutOfStock = product.stock !== undefined && product.stock <= 0
  const hasStock = product.stock !== undefined && product.stock > 0
  const maxQuantity = product.stock || 99

  // Create image array (can be extended to support multiple images)
  const productImages = product.imageUrl ? [product.imageUrl] : ['https://picsum.photos/800/800?random=1']

  return (
    <div className="py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm">
        <Link href="/" className="text-[#897561] dark:text-gray-400 hover:text-primary transition-colors">Trang chủ</Link>
        <span className="text-gray-400">/</span>
        <Link href="/products" className="text-[#897561] dark:text-gray-400 hover:text-primary transition-colors">Sản phẩm</Link>
        <span className="text-gray-400">/</span>
        <span className="text-[#181411] dark:text-gray-200 font-medium">{product.name}</span>
      </nav>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Section */}
        <div className="space-y-4">
          <div className="card overflow-hidden bg-gray-50 aspect-square flex items-center justify-center">
            <img 
              src={productImages[selectedImage]} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://picsum.photos/800/800?random=1'
              }}
            />
          </div>
          
          {/* Image thumbnails (if multiple images) */}
          {productImages.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {productImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                    selectedImage === idx ? 'border-brand-blue' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info Section */}
        <div className="space-y-6">
          {/* Title and Price */}
          <div>
            {product.category && (
              <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold rounded-full bg-primary/20 dark:bg-primary/30 text-primary">
                {product.category.name}
              </span>
            )}
            <h1 className="text-4xl font-bold text-[#181411] dark:text-gray-200 mb-4 leading-tight">{product.name}</h1>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-primary">
                {Number(product.price).toLocaleString()} ₫
              </span>
              {product.createdAt && (
                <span className="text-sm text-[#897561] dark:text-gray-400">
                  Thêm vào {new Date(product.createdAt).toLocaleDateString('vi-VN', { month: 'short', year: 'numeric' })}
                </span>
              )}
            </div>
          </div>
          
          {/* Product Attributes */}
          <div className="card p-4 bg-gradient-to-br from-gray-50 to-white border border-gray-200">
            <div className="grid grid-cols-2 gap-4">
              {product.material && (
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🧵</span>
                  <div>
                    <p className="text-xs text-gray-500">Material</p>
                    <p className="text-sm font-semibold text-gray-900">{product.material}</p>
                  </div>
                </div>
              )}
              
              {hasStock && (
                <div className="flex items-center gap-2">
                  <span className="text-2xl">✅</span>
                  <div>
                    <p className="text-xs text-gray-500">Stock</p>
                    <p className="text-sm font-semibold text-green-600">{product.stock} available</p>
                  </div>
                </div>
              )}
              
              {isOutOfStock && (
                <div className="col-span-2 flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <span className="text-2xl">⚠️</span>
                  <div>
                    <p className="text-sm font-semibold text-red-600">Out of Stock</p>
                    <p className="text-xs text-red-500">This item is currently unavailable</p>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Description */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-[#181411] dark:text-gray-200 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">description</span> Mô tả sản phẩm
            </h3>
            <div className="prose prose-sm max-w-none">
              <p className="text-[#181411] dark:text-gray-200 leading-relaxed whitespace-pre-line">
                {product.description || 'Chưa có mô tả cho sản phẩm này.'}
              </p>
            </div>
          </div>
          
          {/* Quantity Selector */}
          {!isOutOfStock && (
            <div className="card p-4">
              <label className="block text-sm font-semibold text-[#181411] dark:text-gray-200 mb-3">Số lượng</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-0 border-2 border-gray-300 rounded-lg overflow-hidden">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition font-bold text-lg text-gray-700"
                    disabled={quantity <= 1}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min="1"
                    max={maxQuantity}
                    value={quantity}
                    onChange={(e) => {
                      const val = Math.max(1, Math.min(maxQuantity, parseInt(e.target.value) || 1))
                      setQuantity(val)
                    }}
                    className="w-16 h-12 text-center font-semibold text-gray-900 border-x border-gray-300 focus:outline-none"
                  />
                  <button 
                    onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
                    className="w-12 h-12 flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition font-bold text-lg text-gray-700"
                    disabled={quantity >= maxQuantity}
                  >
                    +
                  </button>
                </div>
                <span className="text-sm text-[#897561] dark:text-gray-400">
                  {maxQuantity - quantity > 0 
                    ? `Còn ${maxQuantity - quantity} sản phẩm` 
                    : 'Sản phẩm cuối cùng!'}
                </span>
              </div>
            </div>
          )}
          
          {/* Action Buttons */}
          <div className="space-y-3">
            <button 
              onClick={addToCart} 
              className="btn-primary w-full py-4 text-lg font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isOutOfStock}
            >
              <span className="material-symbols-outlined">shopping_cart</span>
              {isOutOfStock ? 'Hết hàng' : 'Thêm vào giỏ hàng'}
            </button>
            
            {!isOutOfStock && (
              <button 
                onClick={buyNow}
                className="btn-secondary w-full py-4 text-lg font-semibold"
              >
                Mua ngay
              </button>
            )}

            {isOutOfStock && (
              <button 
                className="btn-outline w-full py-4 text-lg font-semibold flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined">notifications</span>
                Thông báo khi có hàng
              </button>
            )}
          </div>

          {/* Additional Info */}
          <div className="card p-4 bg-primary/10 dark:bg-primary/20 rounded-lg">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary">info</span>
              <div className="text-sm text-[#181411] dark:text-gray-200">
                <p className="font-semibold mb-1">Miễn phí vận chuyển</p>
                <p className="text-[#897561] dark:text-gray-400">Đơn hàng trên 500.000 ₫ được miễn phí vận chuyển</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


