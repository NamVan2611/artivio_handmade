"use client";
import React, { useState, useEffect } from 'react';
import API from '@/services/api';
import Link from 'next/link';
import AdminGuard from '@/components/admin/AdminGuard';

interface Product {
  id?: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  material?: string;
  stock?: number;
  category?: { id: number; name: string };
  createdAt?: string;
}

interface Category {
  id: number;
  name: string;
}

export default function ProductsManagementPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [expandedProductId, setExpandedProductId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Product>({
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
    material: '',
    stock: 0,
  });

  const pageSize = 10;

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [currentPage, selectedCategory]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params: any = { page: currentPage, size: pageSize };
      if (selectedCategory) params.categoryId = selectedCategory;
      const res = await API.get('/products', { params });
      setProducts(res.data.content || []);
      setTotalPages(res.data.totalPages || 0);
      setTotalElements(res.data.totalElements || 0);
    } catch (err) {
      console.error('Failed to fetch products:', err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await API.get('/categories');
      setCategories(res.data || []);
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const params: any = {};
      if (formData.category?.id) params.categoryId = formData.category.id;
      
      if (editingProduct?.id) {
        await API.put(`/products/${editingProduct.id}`, {
          name: formData.name,
          description: formData.description,
          price: formData.price,
          imageUrl: formData.imageUrl,
          material: formData.material,
          stock: formData.stock,
        }, { params });
      } else {
        await API.post('/products', {
          name: formData.name,
          description: formData.description,
          price: formData.price,
          imageUrl: formData.imageUrl,
          material: formData.material,
          stock: formData.stock,
        }, { params });
      }
      setShowModal(false);
      resetForm();
      fetchProducts();
    } catch (err) {
      alert('Failed to save product');
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      alert('Failed to delete product');
      console.error(err);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description || '',
      price: product.price,
      imageUrl: product.imageUrl || '',
      material: product.material || '',
      stock: product.stock || 0,
      category: product.category,
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      price: 0,
      imageUrl: '',
      material: '',
      stock: 0,
    });
  };

  const fillSampleData = () => {
    const sampleProducts = [
      {
        name: 'Handcrafted Ceramic Vase',
        description: 'Beautiful handcrafted ceramic vase perfect for home decoration. Made with premium clay and fired at high temperatures for durability. Features elegant patterns and smooth finish.',
        price: 450000,
        imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68896?w=800',
        material: 'Ceramic',
        stock: 25,
      },
      {
        name: 'Wooden Coffee Table',
        description: 'Sturdy wooden coffee table crafted from premium oak wood. Features a smooth finish and modern design that complements any living room decor.',
        price: 1200000,
        imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
        material: 'Oak Wood',
        stock: 15,
      },
      {
        name: 'Leather Handbag',
        description: 'Luxurious handcrafted leather handbag with premium stitching. Spacious interior with multiple compartments. Perfect for everyday use or special occasions.',
        price: 850000,
        imageUrl: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800',
        material: 'Genuine Leather',
        stock: 30,
      },
      {
        name: 'Handwoven Bamboo Basket',
        description: 'Eco-friendly bamboo basket handwoven by skilled artisans. Lightweight yet durable, perfect for storage or decorative purposes.',
        price: 280000,
        imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
        material: 'Bamboo',
        stock: 40,
      },
      {
        name: 'Artisan Pottery Set',
        description: 'Complete set of handcrafted pottery including bowls, plates, and mugs. Each piece is uniquely designed and glazed by master artisans.',
        price: 650000,
        imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
        material: 'Clay',
        stock: 20,
      },
    ];

    const randomProduct = sampleProducts[Math.floor(Math.random() * sampleProducts.length)];
    setFormData({
      ...formData,
      name: randomProduct.name,
      description: randomProduct.description,
      price: randomProduct.price,
      imageUrl: randomProduct.imageUrl,
      material: randomProduct.material,
      stock: randomProduct.stock,
    });
  };

  return (
    <AdminGuard>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container-responsive py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Products Management</h1>
              <p className="text-gray-600">Manage your product catalog</p>
            </div>
            <Link href="/admin/dashboard" className="btn-secondary">← Back to Dashboard</Link>
          </div>

          <div className="card p-6 shadow-lg border-2 border-gray-100 bg-white mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-gray-700">Filter by Category:</label>
                <select
                  value={selectedCategory || ''}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value ? Number(e.target.value) : null);
                    setCurrentPage(0);
                  }}
                  className="input-clean max-w-xs"
                >
                  <option value="">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => {
                  resetForm();
                  setShowModal(true);
                }}
                className="btn-primary"
              >
                + Add New Product
              </button>
            </div>
          </div>

          <div className="card p-6 shadow-lg border-2 border-gray-100 bg-white overflow-hidden">
            {loading ? (
              <div className="py-12 text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-brand-blue"></div>
                <p className="mt-4 text-gray-500">Loading products...</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b-2 border-gray-200">
                        <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Image</th>
                        <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Name</th>
                        <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Category</th>
                        <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Material</th>
                        <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Stock</th>
                        <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Price</th>
                        <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {products.length > 0 ? (
                        products.map(p => {
                          const isExpanded = expandedProductId === p.id;
                          return (
                            <React.Fragment key={p.id}>
                              <tr className="hover:bg-blue-50 transition-colors duration-150">
                                <td className="py-4 px-4">
                                  {p.imageUrl ? (
                                    <img src={p.imageUrl} alt={p.name} className="w-16 h-16 object-cover rounded-lg" />
                                  ) : (
                                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">📦</div>
                                  )}
                                </td>
                                <td className="py-4 px-4">
                                  <div>
                                    <span className="font-semibold text-gray-900">{p.name}</span>
                                    {p.description && (
                                      <p className="text-sm text-gray-500 mt-1 line-clamp-2">{p.description}</p>
                                    )}
                                  </div>
                                </td>
                                <td className="py-4 px-4">
                                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                                    {p.category?.name || 'Uncategorized'}
                                  </span>
                                </td>
                                <td className="py-4 px-4">
                                  <span className="text-sm text-gray-700">{p.material || '-'}</span>
                                </td>
                                <td className="py-4 px-4">
                                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                    (p.stock || 0) > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                  }`}>
                                    {p.stock || 0}
                                  </span>
                                </td>
                                <td className="py-4 px-4">
                                  <span className="font-semibold text-brand-blue">{Number(p.price).toLocaleString()}₫</span>
                                </td>
                                <td className="py-4 px-4">
                                  <div className="flex items-center gap-2">
                                    <button
                                      onClick={() => setExpandedProductId(isExpanded ? null : p.id!)}
                                      className="px-3 py-1.5 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition text-sm flex items-center gap-1"
                                    >
                                      <span>Details</span>
                                      <svg
                                        className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                      >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                      </svg>
                                    </button>
                                    <button
                                      onClick={() => handleEdit(p)}
                                      className="px-3 py-1.5 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition text-sm"
                                    >
                                      Edit
                                    </button>
                                    <button
                                      onClick={() => handleDelete(p.id!)}
                                      className="px-3 py-1.5 bg-red-500 text-white rounded-md hover:bg-red-600 transition text-sm"
                                    >
                                      Delete
                                    </button>
                                  </div>
                                </td>
                              </tr>
                              {isExpanded && (
                                <tr>
                                  <td colSpan={7} className="px-4 py-4 bg-gray-50">
                                    <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                                      <h3 className="text-lg font-bold text-gray-900 mb-4">Product Details</h3>
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                          <div>
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Product ID</label>
                                            <p className="text-sm text-gray-900 mt-1 font-mono">#{p.id}</p>
                                          </div>
                                          <div>
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Name</label>
                                            <p className="text-sm text-gray-900 mt-1">{p.name}</p>
                                          </div>
                                          <div>
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Description</label>
                                            <p className="text-sm text-gray-700 mt-1">{p.description || 'No description provided'}</p>
                                          </div>
                                          <div>
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Price</label>
                                            <p className="text-sm text-gray-900 mt-1 font-semibold text-brand-blue">{Number(p.price).toLocaleString()} ₫</p>
                                          </div>
                                        </div>
                                        <div className="space-y-4">
                                          <div>
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Category</label>
                                            <p className="text-sm text-gray-900 mt-1">
                                              <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                                                {p.category?.name || 'Uncategorized'}
                                              </span>
                                            </p>
                                          </div>
                                          <div>
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Material</label>
                                            <p className="text-sm text-gray-900 mt-1">{p.material || 'Not specified'}</p>
                                          </div>
                                          <div>
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Stock Quantity</label>
                                            <p className={`text-sm mt-1 font-semibold ${
                                              (p.stock || 0) > 0 ? 'text-green-600' : 'text-red-600'
                                            }`}>
                                              {p.stock || 0} {p.stock === 1 ? 'item' : 'items'}
                                            </p>
                                          </div>
                                          {p.createdAt && (
                                            <div>
                                              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Created Date</label>
                                              <p className="text-sm text-gray-900 mt-1">
                                                {new Date(p.createdAt).toLocaleDateString('en-US', { 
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
                                      </div>
                                      {p.imageUrl && (
                                        <div className="mt-6 pt-6 border-t border-gray-200">
                                          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Product Image</label>
                                          <img src={p.imageUrl} alt={p.name} className="w-48 h-48 object-cover rounded-lg border border-gray-200" />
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
                          <td colSpan={7} className="py-12 text-center">
                            <div className="text-gray-400 text-4xl mb-2">📦</div>
                            <p className="text-gray-500 font-medium">No products found</p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {totalPages > 1 && (
                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-sm text-gray-600">
                      Showing {currentPage * pageSize + 1} to {Math.min((currentPage + 1) * pageSize, totalElements)} of {totalElements} products
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
                        disabled={currentPage === 0}
                        className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                      >
                        Previous
                      </button>
                      <span className="px-4 py-2 text-sm text-gray-700">
                        Page {currentPage + 1} of {totalPages}
                      </span>
                      <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages - 1, p + 1))}
                        disabled={currentPage >= totalPages - 1}
                        className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                    {!editingProduct && (
                      <button
                        type="button"
                        onClick={fillSampleData}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition flex items-center gap-2"
                        title="Fill with sample product data"
                      >
                        <span>🎲</span>
                        Fill Sample Data
                      </button>
                    )}
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="input-clean"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="input-clean"
                        rows={3}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Price *</label>
                      <input
                        type="number"
                        required
                        min="0"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                        className="input-clean"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                      <input
                        type="url"
                        value={formData.imageUrl}
                        onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                        className="input-clean"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Material</label>
                      <input
                        type="text"
                        value={formData.material}
                        onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                        placeholder="e.g., Wood, Ceramic, Leather"
                        className="input-clean"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity</label>
                      <input
                        type="number"
                        min="0"
                        value={formData.stock}
                        onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                        className="input-clean"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                      <select
                        value={formData.category?.id || ''}
                        onChange={(e) => setFormData({
                          ...formData,
                          category: e.target.value ? categories.find(c => c.id === Number(e.target.value)) : undefined
                        })}
                        className="input-clean"
                      >
                        <option value="">Select a category</option>
                        {categories.map(cat => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex gap-3 pt-4">
                      <button type="submit" className="btn-primary flex-1">
                        {editingProduct ? 'Update Product' : 'Create Product'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowModal(false);
                          resetForm();
                        }}
                        className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminGuard>
  );
}




