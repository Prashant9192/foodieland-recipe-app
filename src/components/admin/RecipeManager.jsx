import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { Trash2, Edit, Plus, X, Search, ChevronLeft, ChevronRight, CheckCircle, XCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/recipe_share_api';
const ITEMS_PER_PAGE = 10;

const RecipeManager = () => {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    category: 'Recipe',
    calories: '',
    total_fat: '',
    protein: '',
    carbohydrate: '',
    cholesterol: '',
    user_id: user?.id || ''
  });
  const [categories, setCategories] = useState(['Recipe']); // Default fallback
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchRecipes();
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/get_all_categories.php`);
      const categoryNames = ['Recipe', ...response.data.map(cat => cat.name)];
      setCategories(categoryNames);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchRecipes = async () => {
    try {
      // Admin can see all recipes including pending/rejected
      const response = await axios.get(`${API_BASE_URL}/get_all_recipes_admin.php`);
      setRecipes(response.data);
    } catch (error) {
      console.error('Error fetching recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filter recipes based on search term
  const filteredRecipes = useMemo(() => {
    if (!searchTerm) return recipes;
    const term = searchTerm.toLowerCase();
    return recipes.filter(recipe =>
      recipe.title?.toLowerCase().includes(term) ||
      recipe.author?.toLowerCase().includes(term) ||
      recipe.description?.toLowerCase().includes(term)
    );
  }, [recipes, searchTerm]);

  // Pagination
  const totalPages = Math.ceil(filteredRecipes.length / ITEMS_PER_PAGE);
  const paginatedRecipes = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredRecipes.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredRecipes, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this recipe?')) return;

    try {
      await axios.get(`${API_BASE_URL}/delete_recipe.php?id=${id}`);
      fetchRecipes();
      setSelectedItems(selectedItems.filter(item => item !== id));
    } catch (error) {
      alert('Error deleting recipe');
    }
  };

  const handleApprove = async (id, status) => {
    const action = status === 'approved' ? 'approve' : 'reject';
    const confirmMessage = status === 'approved'
      ? 'Are you sure you want to approve this recipe? It will be visible to all users.'
      : 'Are you sure you want to reject this recipe?';

    if (!window.confirm(confirmMessage)) return;

    try {
      const response = await axios.post(`${API_BASE_URL}/approve_recipe.php`, {
        id: id,
        status: status
      });

      if (response.data.status === 'success') {
        fetchRecipes();
        alert(`Recipe ${status} successfully!`);
      } else {
        alert(response.data.message || 'Error updating recipe status');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating recipe status');
    }
  };

  const handleBulkDelete = async () => {
    if (selectedItems.length === 0) return;
    if (!window.confirm(`Are you sure you want to delete ${selectedItems.length} recipe(s)?`)) return;

    try {
      await axios.post(`${API_BASE_URL}/bulk_delete_recipes.php`, { ids: selectedItems });
      fetchRecipes();
      setSelectedItems([]);
    } catch (error) {
      alert('Error deleting recipes');
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedItems(paginatedRecipes.map(r => r.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleEdit = (recipe) => {
    setEditingRecipe(recipe);
    setFormData({
      title: recipe.title || '',
      description: recipe.description || '',
      image: recipe.image || '',
      category: recipe.category || 'Recipe',
      calories: recipe.calories || '',
      total_fat: recipe.total_fat || '',
      protein: recipe.protein || '',
      carbohydrate: recipe.carbohydrate || '',
      cholesterol: recipe.cholesterol || '',
      user_id: recipe.user_id || user?.id || ''
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingRecipe) {
        await axios.post(`${API_BASE_URL}/update_recipe.php`, {
          id: editingRecipe.id,
          ...formData
        });
      } else {
        await axios.post(`${API_BASE_URL}/create_recipe.php`, formData);
      }

      setShowForm(false);
      setEditingRecipe(null);
      setFormData({
        title: '',
        description: '',
        image: '',
        category: 'Recipe',
        calories: '',
        total_fat: '',
        protein: '',
        carbohydrate: '',
        cholesterol: '',
        user_id: user?.id || ''
      });
      fetchRecipes();
    } catch (error) {
      alert('Error saving recipe');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading recipes...</div>;
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold">Recipes Management</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-green-dark text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base w-full sm:w-auto justify-center"
        >
          <Plus size={18} className="sm:w-5 sm:h-5" />
          Add Recipe
        </button>
      </div>

      {/* Search and Bulk Actions */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search recipes by title, author, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-dark"
            />
          </div>
          {selectedItems.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              <Trash2 size={18} />
              Delete Selected ({selectedItems.length})
            </button>
          )}
        </div>
        <div className="mt-2 text-sm text-gray-600">
          Showing {paginatedRecipes.length} of {filteredRecipes.length} recipe(s)
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 mb-4 sm:mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg sm:text-xl font-semibold">{editingRecipe ? 'Edit Recipe' : 'Add New Recipe'}</h3>
            <button onClick={() => {
              setShowForm(false);
              setEditingRecipe(null);
              setFormData({
                title: '',
                description: '',
                image: '',
                category: 'Recipe',
                calories: '',
                total_fat: '',
                protein: '',
                carbohydrate: '',
                cholesterol: '',
                user_id: user?.id || ''
              });
            }}>
              <X size={24} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                rows="3"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Image URL</label>
              <input
                type="text"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                required
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Nutrition Information Section */}
            <div className="border-t pt-4 mt-4">
              <h4 className="text-lg font-semibold mb-4">Nutrition Information</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Calories</label>
                  <input
                    type="text"
                    value={formData.calories}
                    onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2"
                    placeholder="e.g., 450 kcal"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Total Fat</label>
                  <input
                    type="text"
                    value={formData.total_fat}
                    onChange={(e) => setFormData({ ...formData, total_fat: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2"
                    placeholder="e.g., 30 g"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Protein</label>
                  <input
                    type="text"
                    value={formData.protein}
                    onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2"
                    placeholder="e.g., 35 g"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Carbohydrate</label>
                  <input
                    type="text"
                    value={formData.carbohydrate}
                    onChange={(e) => setFormData({ ...formData, carbohydrate: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2"
                    placeholder="e.g., 10 g"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Cholesterol</label>
                  <input
                    type="text"
                    value={formData.cholesterol}
                    onChange={(e) => setFormData({ ...formData, cholesterol: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2"
                    placeholder="e.g., 150 mg"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">User ID</label>
              <input
                type="number"
                value={formData.user_id}
                onChange={(e) => setFormData({ ...formData, user_id: e.target.value })}
                className="w-full border rounded-lg px-3 py-2"
                required
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-dark text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                {editingRecipe ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingRecipe(null);
                  setFormData({
                    title: '',
                    description: '',
                    image: '',
                    category: 'Recipe',
                    calories: '',
                    total_fat: '',
                    protein: '',
                    carbohydrate: '',
                    cholesterol: '',
                    user_id: user?.id || ''
                  });
                }}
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
          <table className="w-full min-w-[800px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 sm:px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={paginatedRecipes.length > 0 && selectedItems.length === paginatedRecipes.length}
                    onChange={handleSelectAll}
                    className="rounded"
                  />
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Image</th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden sm:table-cell">Author</th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Status</th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Created</th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedRecipes.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-3 sm:px-6 py-4 text-center text-gray-500">
                    {searchTerm ? 'No recipes match your search' : 'No recipes found'}
                  </td>
                </tr>
              ) : (
                paginatedRecipes.map((recipe) => (
                  <tr key={recipe.id} className="hover:bg-gray-50">
                    <td className="px-3 sm:px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(recipe.id)}
                        onChange={() => handleSelectItem(recipe.id)}
                        className="rounded"
                      />
                    </td>
                    <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-sm">{recipe.id}</td>
                    <td className="px-3 sm:px-6 py-4">
                      {recipe.image ? (
                        <img src={recipe.image} alt={recipe.title} className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded" />
                      ) : (
                        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded"></div>
                      )}
                    </td>
                    <td className="px-3 sm:px-6 py-4 text-sm font-medium max-w-xs truncate">{recipe.title}</td>
                    <td className="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden sm:table-cell">{recipe.author}</td>
                    <td className="px-3 sm:px-6 py-4 text-sm hidden md:table-cell">
                      {(() => {
                        const status = recipe.status || 'pending';
                        switch (status) {
                          case 'approved':
                            return <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">Approved</span>;
                          case 'rejected':
                            return <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-medium">Rejected</span>;
                          case 'pending':
                          default:
                            return <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-medium">Pending</span>;
                        }
                      })()}
                    </td>
                    <td className="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden lg:table-cell">
                      {recipe.created_at ? new Date(recipe.created_at).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(recipe)}
                          className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-50 transition-colors"
                          title="Edit"
                        >
                          <Edit size={18} />
                        </button>
                        {(recipe.status === 'pending' || recipe.status === 'rejected') && (
                          <button
                            onClick={() => handleApprove(recipe.id, 'approved')}
                            className="text-green-600 hover:text-green-800 p-1 rounded hover:bg-green-50 transition-colors"
                            title="Approve Recipe"
                          >
                            <CheckCircle size={18} />
                          </button>
                        )}
                        {(recipe.status === 'pending' || recipe.status === 'approved') && (
                          <button
                            onClick={() => handleApprove(recipe.id, 'rejected')}
                            className="text-orange-600 hover:text-orange-800 p-1 rounded hover:bg-orange-50 transition-colors"
                            title={recipe.status === 'approved' ? 'Unapprove / Reject' : 'Reject Recipe'}
                          >
                            <XCircle size={18} />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(recipe.id)}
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              <ChevronLeft size={18} />
              Previous
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-4 py-2 border rounded-lg ${currentPage === i + 1
                    ? 'bg-green-dark text-white border-green-dark'
                    : 'hover:bg-gray-50'
                  }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeManager;
