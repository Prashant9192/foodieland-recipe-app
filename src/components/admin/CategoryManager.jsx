import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Edit, Plus, X } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/recipe_share_api';

const bgColorOptions = [
  'bg-yellow-50/70',
  'bg-lime-50/70',
  'bg-rose-50/70',
  'bg-orange-50/70',
  'bg-slate-100/70',
  'bg-amber-100/70',
  'bg-blue-50/70',
  'bg-purple-50/70',
  'bg-pink-50/70',
  'bg-green-50/70',
  'bg-red-50/70',
  'bg-gray-50/70'
];

const CategoryManager = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', emoji: '', bg_color: 'bg-gray-50/70', image: '' });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/get_all_categories.php`);
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category? This will fail if any recipes use this category.')) return;

    try {
      const response = await axios.get(`${API_BASE_URL}/delete_category.php?id=${id}`);
      if (response.data.status === 'error') {
        alert(response.data.message);
      } else {
        fetchCategories();
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Error deleting category');
    }
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name || '',
      emoji: category.emoji || '',
      bg_color: category.bg_color || 'bg-gray-50/70',
      image: category.image || ''
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingCategory) {
        await axios.post(`${API_BASE_URL}/update_category.php`, {
          id: editingCategory.id,
          ...formData
        });
      } else {
        await axios.post(`${API_BASE_URL}/create_category.php`, formData);
      }

      setShowForm(false);
      setEditingCategory(null);
      setFormData({ name: '', emoji: '', bg_color: 'bg-gray-50/70', image: '' });
      fetchCategories();
    } catch (error) {
      alert(error.response?.data?.message || 'Error saving category');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading categories...</div>;
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold">Categories Management</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-green-dark text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base w-full sm:w-auto justify-center"
        >
          <Plus size={18} className="sm:w-5 sm:h-5" />
          Add Category
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg sm:text-xl font-semibold">{editingCategory ? 'Edit Category' : 'Add New Category'}</h3>
            <button onClick={() => { setShowForm(false); setEditingCategory(null); setFormData({ name: '', emoji: '', bg_color: 'bg-gray-50/70', image: '' }); }}>
              <X size={24} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                required
                placeholder="e.g., Breakfast, Vegan"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Emoji</label>
              <input
                type="text"
                value={formData.emoji}
                onChange={(e) => setFormData({ ...formData, emoji: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                placeholder="e.g., 🍙, 🥬"
                maxLength={10}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Background Color</label>
              <select
                value={formData.bg_color}
                onChange={(e) => setFormData({ ...formData, bg_color: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                required
              >
                {bgColorOptions.map(color => (
                  <option key={color} value={color}>{color}</option>
                ))}
              </select>
              <div className="mt-2">
                <div className={`${formData.bg_color} w-full h-12 rounded-lg border`}></div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Image URL (Optional)</label>
              <input
                type="text"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                placeholder="https://example.com/image.png"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-dark text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                {editingCategory ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={() => { setShowForm(false); setEditingCategory(null); setFormData({ name: '', emoji: '', bg_color: 'bg-gray-50/70', image: '' }); }}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Preview</th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden sm:table-cell">Emoji</th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Background</th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Created</th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {categories.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-3 sm:px-6 py-4 text-center text-gray-500">No categories found</td>
                </tr>
              ) : (
                categories.map((category) => (
                  <tr key={category.id} className="hover:bg-gray-50">
                    <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-sm">{category.id}</td>
                    <td className="px-3 sm:px-6 py-4">
                      <div className={`${category.bg_color} rounded-lg p-2 sm:p-3 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center`}>
                        <span className="text-2xl sm:text-3xl">{category.emoji || '📁'}</span>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-4 text-sm font-medium">{category.name}</td>
                    <td className="px-3 sm:px-6 py-4 text-sm hidden sm:table-cell">{category.emoji || '-'}</td>
                    <td className="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden md:table-cell truncate max-w-xs">{category.bg_color}</td>
                    <td className="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden lg:table-cell">
                      {category.created_at ? new Date(category.created_at).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(category)}
                          className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-50 transition-colors"
                          title="Edit"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(category.id)}
                          className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-50 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CategoryManager;

