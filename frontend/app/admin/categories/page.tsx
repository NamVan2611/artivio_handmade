"use client";
import { useState, useEffect } from 'react';
import API from '@/services/api';
import Link from 'next/link';
import AdminGuard from '@/components/admin/AdminGuard';

interface Category {
  id?: number;
  name: string;
  slug?: string;
  description: string;
}

export default function CategoriesManagementPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState<Category>({
    name: '',
    description: '',
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await API.get('/categories');
      setCategories(res.data || []);
    } catch (err) {
      console.error('Failed to fetch categories:', err);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCategory?.id) {
        await API.put(`/categories/${editingCategory.id}`, formData);
      } else {
        await API.post('/categories', formData);
      }
      setShowModal(false);
      resetForm();
      fetchCategories();
    } catch (err) {
      alert('Failed to save category');
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this category? Products in this category will be uncategorized.')) return;
    try {
      await API.delete(`/categories/${id}`);
      fetchCategories();
    } catch (err) {
      alert('Failed to delete category');
      console.error(err);
    }
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description || '',
      slug: category.slug,
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setEditingCategory(null);
    setFormData({
      name: '',
      description: '',
    });
  };

  return (
    <AdminGuard>
      <div className="min-h-screen bg-background-light dark:bg-background-dark">
        <div className="py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#181411] dark:text-gray-200 mb-2">Quản lý danh mục</h1>
              <p className="text-[#897561] dark:text-gray-400">Quản lý danh mục sản phẩm</p>
            </div>
            <Link href="/admin/dashboard" className="btn-secondary">← Về Dashboard</Link>
          </div>

          <div className="card p-6 mb-6">
            <button
              onClick={() => {
                resetForm();
                setShowModal(true);
              }}
              className="btn-primary"
            >
              + Thêm danh mục mới
            </button>
          </div>

          <div className="card p-6 overflow-hidden">
            {loading ? (
              <div className="py-12 text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 dark:border-gray-700 border-t-primary"></div>
                <p className="mt-4 text-[#897561] dark:text-gray-400">Đang tải danh mục...</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800 border-b-2 border-gray-200 dark:border-gray-700">
                      <th className="text-left py-4 px-4 text-sm font-semibold text-[#181411] dark:text-gray-200 uppercase tracking-wider">Tên</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-[#181411] dark:text-gray-200 uppercase tracking-wider">Slug</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-[#181411] dark:text-gray-200 uppercase tracking-wider">Mô tả</th>
                      <th className="text-left py-4 px-4 text-sm font-semibold text-[#181411] dark:text-gray-200 uppercase tracking-wider">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {categories.length > 0 ? (
                      categories.map(cat => (
                        <tr key={cat.id} className="hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors duration-150">
                          <td className="py-4 px-4">
                            <span className="font-semibold text-[#181411] dark:text-gray-200">{cat.name}</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-sm text-[#897561] dark:text-gray-400 font-mono">{cat.slug || 'N/A'}</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-[#181411] dark:text-gray-200">{cat.description || '—'}</span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleEdit(cat)}
                                className="px-3 py-1.5 bg-primary text-[#181411] rounded-lg hover:opacity-90 transition text-sm font-medium"
                              >
                                Sửa
                              </button>
                              <button
                                onClick={() => handleDelete(cat.id!)}
                                className="px-3 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-sm font-medium"
                              >
                                Xóa
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="py-12 text-center">
                          <div className="text-[#897561] dark:text-gray-400 text-4xl mb-2">🏷️</div>
                          <p className="text-[#897561] dark:text-gray-400 font-medium">Không tìm thấy danh mục</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="card max-w-xl w-full">
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-4 text-[#181411] dark:text-gray-200">{editingCategory ? 'Sửa danh mục' : 'Thêm danh mục mới'}</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[#181411] dark:text-gray-200 mb-1">Tên *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="input-clean"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#181411] dark:text-gray-200 mb-1">Mô tả</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="input-clean"
                        rows={3}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#181411] dark:text-gray-200 mb-1">Slug (tùy chọn)</label>
                      <input
                        type="text"
                        value={formData.slug || ''}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        className="input-clean"
                        placeholder="Tự động tạo nếu để trống"
                      />
                    </div>
                    <div className="flex gap-3 pt-4">
                      <button type="submit" className="btn-primary flex-1">
                        {editingCategory ? 'Cập nhật danh mục' : 'Tạo danh mục'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowModal(false);
                          resetForm();
                        }}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-[#181411] dark:text-gray-200 transition-colors"
                      >
                        Hủy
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




