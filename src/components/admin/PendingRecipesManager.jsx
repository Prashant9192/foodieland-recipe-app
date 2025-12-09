import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CheckCircle, XCircle, Eye, X } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/recipe_share_api';

const PendingRecipesManager = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    fetchPendingRecipes();
  }, []);

  const fetchPendingRecipes = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/get_pending_recipes.php`);
      setRecipes(response.data);
    } catch (error) {
      console.error('Error fetching pending recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id, status) => {
    const action = status === 'approved' ? 'approve' : 'reject';
    const confirmMessage = status === 'approved'
      ? 'Are you sure you want to approve this recipe? It will be visible to all users.'
      : 'Are you sure you want to reject this recipe? The user will be notified.';

    if (!window.confirm(confirmMessage)) return;

    try {
      const response = await axios.post(`${API_BASE_URL}/approve_recipe.php`, {
        id: id,
        status: status
      });

      if (response.data.status === 'success') {
        fetchPendingRecipes();
        setSelectedRecipe(null);
        alert(`Recipe ${status} successfully!`);
      } else {
        alert(response.data.message || 'Error updating recipe status');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating recipe status');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading pending recipes...</div>;
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold">Pending Recipes Approval</h2>
        <div className="text-sm text-gray-600">
          {recipes.length} recipe(s) pending approval
        </div>
      </div>

      {recipes.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-6 sm:p-8 text-center">
          <p className="text-gray-600">No pending recipes. All recipes have been reviewed!</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Image</th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden sm:table-cell">Author</th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Category</th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Submitted</th>
                  <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recipes.map((recipe) => (
                  <tr key={recipe.id} className="hover:bg-gray-50">
                    <td className="px-3 sm:px-6 py-4">
                      {recipe.image ? (
                        <img src={recipe.image} alt={recipe.title} className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded" />
                      ) : (
                        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded"></div>
                      )}
                    </td>
                    <td className="px-3 sm:px-6 py-4 text-sm font-medium max-w-xs truncate">{recipe.title}</td>
                    <td className="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden sm:table-cell">{recipe.author}</td>
                    <td className="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden md:table-cell">{recipe.category}</td>
                    <td className="px-3 sm:px-6 py-4 text-sm text-gray-500 hidden lg:table-cell">
                      {recipe.created_at ? new Date(recipe.created_at).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedRecipe(recipe)}
                          className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-50 transition-colors"
                          title="View Details"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => handleApprove(recipe.id, 'approved')}
                          className="text-green-600 hover:text-green-800 p-1 rounded hover:bg-green-50 transition-colors"
                          title="Approve Recipe"
                        >
                          <CheckCircle size={18} />
                        </button>
                        <button
                          onClick={() => handleApprove(recipe.id, 'rejected')}
                          className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-50 transition-colors"
                          title="Reject Recipe"
                        >
                          <XCircle size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Recipe Details Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedRecipe(null)}>
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 sm:p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl sm:text-2xl font-bold pr-4">{selectedRecipe.title}</h3>
                <button
                  onClick={() => setSelectedRecipe(null)}
                  className="text-gray-500 hover:text-gray-700 p-1 rounded hover:bg-gray-100 transition-colors flex-shrink-0"
                >
                  <X size={24} />
                </button>
              </div>

              {selectedRecipe.image && (
                <img src={selectedRecipe.image} alt={selectedRecipe.title} className="w-full h-48 sm:h-64 object-cover rounded-lg mb-4" />
              )}

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Description</h4>
                  <p className="text-gray-700 text-sm sm:text-base">{selectedRecipe.description || 'No description provided'}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Category</h4>
                    <p className="text-gray-700">{selectedRecipe.category}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Author</h4>
                    <p className="text-gray-700">{selectedRecipe.author}</p>
                  </div>
                </div>

                {(selectedRecipe.calories || selectedRecipe.total_fat || selectedRecipe.protein || selectedRecipe.carbohydrate) && (
                  <div>
                    <h4 className="font-semibold mb-2">Nutrition Information</h4>
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                        {selectedRecipe.calories && <p><span className="font-medium">Calories:</span> {selectedRecipe.calories}</p>}
                        {selectedRecipe.total_fat && <p><span className="font-medium">Total Fat:</span> {selectedRecipe.total_fat}</p>}
                        {selectedRecipe.protein && <p><span className="font-medium">Protein:</span> {selectedRecipe.protein}</p>}
                        {selectedRecipe.carbohydrate && <p><span className="font-medium">Carbohydrate:</span> {selectedRecipe.carbohydrate}</p>}
                        {selectedRecipe.cholesterol && <p><span className="font-medium">Cholesterol:</span> {selectedRecipe.cholesterol}</p>}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-2 mt-6">
                <button
                  onClick={() => handleApprove(selectedRecipe.id, 'approved')}
                  className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <CheckCircle size={18} />
                  Approve Recipe
                </button>
                <button
                  onClick={() => handleApprove(selectedRecipe.id, 'rejected')}
                  className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <XCircle size={18} />
                  Reject Recipe
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PendingRecipesManager;

