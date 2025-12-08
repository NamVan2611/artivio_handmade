'use client'

import ProductGrid from '@/components/ProductGrid'
import AuthGuard from '@/components/AuthGuard'
import API from '@/services/api'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

function ProductsPageContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const page = Number(searchParams.get('page') ?? 0)
  const size = Number(searchParams.get('size') ?? 48)

  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [materials, setMaterials] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Filter states
  const [filters, setFilters] = useState({
    categoryId: searchParams.get('categoryId') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    material: searchParams.get('material') || '',
    inStock: searchParams.get('inStock') === 'true',
  })

  const [pageInfo, setPageInfo] = useState({
    page: 0,
    totalPages: 0,
    size: 12
  })

  const updatePage = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    params.set("size", String(size)); // giữ nguyên size

    router.push(`?${params.toString()}`);
  };



  // Update filters when URL params change
  useEffect(() => {
    setFilters({
      categoryId: searchParams.get('categoryId') || '',
      minPrice: searchParams.get('minPrice') || '',
      maxPrice: searchParams.get('maxPrice') || '',
      material: searchParams.get('material') || '',
      inStock: searchParams.get('inStock') === 'true',
    })
  }, [searchParams])

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      setError(null)
      try {
        // Fetch categories and materials
        const [catRes, matRes] = await Promise.all([
          API.get('/categories'),
          API.get('/products/materials').catch(() => ({ data: [] }))
        ])
        setCategories(catRes.data || [])
        setMaterials(matRes.data || [])
      } catch (err) {
        console.error('Error fetching categories/materials:', err)
      }
    }
    fetchData()
  }, [])

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true)
      setError(null)
      try {
        const params: any = { page, size }

        // Build filter params
        const hasAnyFilter = filters.categoryId || filters.minPrice || filters.maxPrice || filters.material || filters.inStock

        if (filters.categoryId) params.categoryId = Number(filters.categoryId)
        if (filters.minPrice) params.minPrice = Number(filters.minPrice)
        if (filters.maxPrice) params.maxPrice = Number(filters.maxPrice)
        if (filters.material) params.material = filters.material
        if (filters.inStock) params.inStock = true

        const endpoint = hasAnyFilter ? '/products/filter' : '/products'
        const res = await API.get(endpoint, { params })
        if (res.data.content) {
          setProducts(res.data.content)
          setPageInfo({
            page: res.data.number,
            totalPages: res.data.totalPages,
            size: res.data.size
          })
        } else {
          // fallback nếu API trả về list đơn
          setProducts(res.data)
        }

      } catch (err: any) {
        console.error('Error fetching products:', err)
        setError(err.message || 'Failed to load products')
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [page, size, filters.categoryId, filters.minPrice, filters.maxPrice, filters.material, filters.inStock])

  const updateFilters = (newFilters: any) => {
    setFilters(newFilters)
    // Update URL params
    const params = new URLSearchParams()
    if (newFilters.categoryId) params.set('categoryId', newFilters.categoryId)
    if (newFilters.minPrice) params.set('minPrice', newFilters.minPrice)
    if (newFilters.maxPrice) params.set('maxPrice', newFilters.maxPrice)
    if (newFilters.material) params.set('material', newFilters.material)
    if (newFilters.inStock) params.set('inStock', 'true')
    router.push(`/products?${params.toString()}`)
  }

  const clearFilters = () => {
    const clearedFilters = {
      categoryId: '',
      minPrice: '',
      maxPrice: '',
      material: '',
      inStock: false,
    }
    setFilters(clearedFilters)
    router.push('/products')
  }

  const hasActiveFilters = filters.categoryId || filters.minPrice || filters.maxPrice || filters.material || filters.inStock

  if (loading && products.length === 0) {
    return (
      <div className="py-16">
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 dark:border-gray-700 border-t-primary mb-4"></div>
          <p className="text-xl text-[#181411] dark:text-gray-200">Đang tải sản phẩm...</p>
        </div>
      </div>
    )
  }

  if (error && products.length === 0) {
    return (
      <div className="py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="text-6xl mb-6">❌</div>
          <h2 className="text-2xl font-bold mb-2 text-red-600 dark:text-red-400">Lỗi</h2>
          <p className="text-[#181411] dark:text-gray-200 mb-6">{error}</p>
          <button onClick={() => window.location.reload()} className="btn-primary">
            Thử lại
          </button>
        </div>
      </div>
    )
  }

  const selectedCategory = categories.find(cat => String(cat.id) === filters.categoryId);
  const pageTitle = selectedCategory ? selectedCategory.name : 'Tất cả sản phẩm';
  const pageDescription = selectedCategory
    ? `Khám phá các sản phẩm trong danh mục ${selectedCategory.name}`
    : 'Khám phá bộ sưu tập thủ công của chúng tôi';

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-[#181411] dark:text-gray-200 mb-2">{pageTitle}</h1>
        <p className="text-[#897561] dark:text-gray-400">{pageDescription}</p>
      </div>

      {/* Filters Section */}
      <div className="card p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold flex items-center gap-2 text-[#181411] dark:text-gray-200">
            <span className="material-symbols-outlined text-primary">filter_list</span> Bộ lọc
          </h2>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-primary hover:opacity-80 font-medium transition-colors"
            >
              Xóa tất cả bộ lọc
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-[#181411] dark:text-gray-200 mb-2">Danh mục</label>
            <select
              value={filters.categoryId}
              onChange={(e) => updateFilters({ ...filters, categoryId: e.target.value })}
              className="input-clean w-full"
            >
              <option value="">Tất cả danh mục</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-[#181411] dark:text-gray-200 mb-2">Giá tối thiểu (₫)</label>
            <input
              type="number"
              placeholder="Tối thiểu"
              value={filters.minPrice}
              onChange={(e) => updateFilters({ ...filters, minPrice: e.target.value })}
              className="input-clean w-full"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#181411] dark:text-gray-200 mb-2">Giá tối đa (₫)</label>
            <input
              type="number"
              placeholder="Tối đa"
              value={filters.maxPrice}
              onChange={(e) => updateFilters({ ...filters, maxPrice: e.target.value })}
              className="input-clean w-full"
              min="0"
            />
          </div>

          {/* Material Filter */}
          <div>
            <label className="block text-sm font-medium text-[#181411] dark:text-gray-200 mb-2">Chất liệu</label>
            <select
              value={filters.material}
              onChange={(e) => updateFilters({ ...filters, material: e.target.value })}
              className="input-clean w-full"
            >
              <option value="">Tất cả chất liệu</option>
              {materials.map(mat => (
                <option key={mat} value={mat}>{mat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* In Stock Filter */}
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.inStock}
              onChange={(e) => updateFilters({ ...filters, inStock: e.target.checked })}
              className="w-4 h-4 text-primary rounded focus:ring-primary"
            />
            <span className="text-sm font-medium text-[#181411] dark:text-gray-200">✅ Chỉ còn hàng</span>
          </label>
        </div>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-xl text-[#181411] dark:text-gray-200 mb-2">Không tìm thấy sản phẩm</p>
          <p className="text-sm text-[#897561] dark:text-gray-400 mb-4">Hãy thử điều chỉnh bộ lọc hoặc quay lại sau</p>
          {hasActiveFilters && (
            <button onClick={clearFilters} className="btn-primary">
              Xóa bộ lọc
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="mb-4 text-sm text-[#897561] dark:text-gray-400">
            Hiển thị {products.length} {products.length === 1 ? 'sản phẩm' : 'sản phẩm'}
            {hasActiveFilters && ' (đã lọc)'}
          </div>
          <ProductGrid products={products.map((p: any) => ({
            id: p.id,
            name: p.name,
            price: Number(p.price),
            imageUrl: p.imageUrl,
            material: p.material,
            stock: p.stock,
            description: p.description,
            category: p.category,
            createdAt: p.createdAt
          }))} />
        </>

      )}
      {pageInfo.totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">

          {/* Trang đầu */}
          <button
            disabled={pageInfo.page === 0}
            onClick={() => updatePage(0)}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            «
          </button>

          {/* Trang trước */}
          <button
            disabled={pageInfo.page === 0}
            onClick={() => updatePage(pageInfo.page - 1)}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            ‹
          </button>

          {/* Danh sách số trang */}
          {[...Array(pageInfo.totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => updatePage(i)}
              className={`px-3 py-1 border rounded ${i === pageInfo.page ? "bg-black text-white" : ""
                }`}
            >
              {i + 1}
            </button>
          ))}

          {/* Trang sau */}
          <button
            disabled={pageInfo.page >= pageInfo.totalPages - 1}
            onClick={() => updatePage(pageInfo.page + 1)}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            ›
          </button>

          {/* Trang cuối */}
          <button
            disabled={pageInfo.page >= pageInfo.totalPages - 1}
            onClick={() => updatePage(pageInfo.totalPages - 1)}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            »
          </button>
        </div>
      )}


    </div>
  )
}

export default function ProductsPage() {
  return (
    <AuthGuard>
      <Suspense fallback={
        <div className="py-16">
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 dark:border-gray-700 border-t-primary mb-4"></div>
            <p className="text-xl text-[#181411] dark:text-gray-200">Đang tải...</p>
          </div>
        </div>
      }>
        <ProductsPageContent />
      </Suspense>
    </AuthGuard>
  )
}


