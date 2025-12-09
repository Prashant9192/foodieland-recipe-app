import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Plus, X, Edit, Trash2, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/recipe_share_api';

const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { success, error: showError } = useToast();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [categories, setCategories] = useState(['Recipe']);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    category: 'Recipe',
    calories: '',
    total_fat: '',
    protein: '',
    carbohydrate: '',
    cholesterol: ''
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchRecipes();
    fetchCategories();
  }, [user, navigate]);

  const fetchRecipes = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/get_user_recipes.php?user_id=${user.id}`);
      setRecipes(response.data);
    } catch (error) {
      console.error('Error fetching recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/get_all_categories.php`);
      const categoryNames = ['Recipe', ...response.data.map(cat => cat.name)];
      setCategories(categoryNames);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingRecipe) {
        await axios.post(`${API_BASE_URL}/update_recipe.php`, {
          id: editingRecipe.id,
          ...formData,
          user_id: user.id
        });
      } else {
        await axios.post(`${API_BASE_URL}/create_recipe.php`, {
          ...formData,
          user_id: user.id
        });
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
        cholesterol: ''
      });
      fetchRecipes();
      const message = editingRecipe
        ? (editingRecipe.status === 'approved'
          ? 'Recipe updated and submitted for re-approval!'
          : 'Recipe updated successfully!')
        : 'Recipe submitted for approval!';
      success(message);
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Error saving recipe';
      showError(errorMsg);
    }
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
      cholesterol: recipe.cholesterol || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this recipe?')) return;

    try {
      await axios.get(`${API_BASE_URL}/delete_recipe.php?id=${id}`);
      fetchRecipes();
      success('Recipe deleted successfully');
    } catch (error) {
      showError('Error deleting recipe');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium flex items-center gap-1"><CheckCircle size={14} /> Approved</span>;
      case 'rejected':
        return <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-medium flex items-center gap-1"><XCircle size={14} /> Rejected</span>;
      case 'pending':
      default:
        return <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-medium flex items-center gap-1"><Clock size={14} /> Pending</span>;
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold">My Recipes</h1>
            <p className="text-black-60 mt-2">Manage your submitted recipes</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-green-dark text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus size={20} />
            Add Recipe
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xl font-semibold">{editingRecipe ? 'Edit Recipe' : 'Add New Recipe'}</h3>
                {editingRecipe && editingRecipe.status === 'approved' && (
                  <p className="text-sm text-yellow-600 mt-1">
                    ⚠️ Editing an approved recipe will require admin re-approval
                  </p>
                )}
              </div>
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
                  cholesterol: ''
                });
              }}>
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title *</label>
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
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Category *</label>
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

              {/* Nutrition Information */}
              <div className="border-t pt-4 mt-4">
                <h4 className="text-lg font-semibold mb-4">Nutrition Information (Optional)</h4>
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

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-green-dark text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  {editingRecipe ? 'Update Recipe' : 'Submit for Approval'}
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
                      cholesterol: ''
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
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Image</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recipes.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-gray-500">No recipes found. Create your first recipe!</td>
                </tr>
              ) : (
                recipes.map((recipe) => (
                  <tr key={recipe.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      {recipe.image ? (
                        <img src={recipe.image} alt={recipe.title} className="w-16 h-16 object-cover rounded" />
                      ) : (
                        <div className="w-16 h-16 bg-gray-200 rounded"></div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">{recipe.title}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{recipe.category}</td>
                    <td className="px-6 py-4 text-sm">
                      {getStatusBadge(recipe.status)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {recipe.created_at ? new Date(recipe.created_at).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(recipe)}
                          className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-50 transition-colors"
                          title="Edit Recipe"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(recipe.id)}
                          className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-50 transition-colors"
                          title="Delete Recipe"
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

export default UserDashboard;

