import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import RecipeManager from '../components/admin/RecipeManager';
import UserManager from '../components/admin/UserManager';
import ReviewManager from '../components/admin/ReviewManager';
import CategoryManager from '../components/admin/CategoryManager';
import PendingRecipesManager from '../components/admin/PendingRecipesManager';
import { BookOpen, Users, MessageSquare, LogOut, Tag, Clock, Menu, X } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/recipe_share_api';

const AdminPage = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({ recipes: 0, users: 0, reviews: 0, pending: 0 });
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [recipesRes, usersRes, reviewsRes, pendingRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/get_all_recipes.php`),
        axios.get(`${API_BASE_URL}/get_all_users.php`),
        axios.get(`${API_BASE_URL}/get_all_reviews.php`),
        axios.get(`${API_BASE_URL}/get_pending_recipes.php`)
      ]);

      setStats({
        recipes: recipesRes.data.recipes?.length || recipesRes.data.length || 0,
        users: usersRes.data.length || 0,
        reviews: reviewsRes.data.length || 0,
        pending: pendingRes.data.length || 0
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BookOpen },
    { id: 'pending', label: 'Pending Recipes', icon: Clock },
    { id: 'recipes', label: 'All Recipes', icon: BookOpen },
    { id: 'categories', label: 'Categories', icon: Tag },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'reviews', label: 'Reviews', icon: MessageSquare },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">Admin Dashboard</h1>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Welcome back, {user?.name || 'Admin'}
                </p>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-lg border border-red-500 text-red-600 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold hover:bg-red-50 transition-colors"
            >
              <LogOut size={16} className="sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Tabs */}
      <div className="bg-white border-b hidden lg:block">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 lg:px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id
                      ? 'border-green-dark text-green-dark'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                    }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b shadow-lg">
          <div className="container mx-auto px-4 py-2">
            <div className="flex flex-col space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === tab.id
                        ? 'bg-green-50 text-green-dark'
                        : 'text-gray-600 hover:bg-gray-50'
                      }`}
                  >
                    <Icon size={20} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="container mx-auto px-4 py-4 sm:py-6 lg:py-8">
        {activeTab === 'dashboard' && (
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
              <div className="bg-white rounded-lg shadow p-4 sm:p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600 mb-1">Approved Recipes</p>
                    <p className="text-2xl sm:text-3xl font-bold">{loading ? '...' : stats.recipes}</p>
                  </div>
                  <div className="bg-green-100 p-2 sm:p-3 rounded-lg">
                    <BookOpen className="text-green-600 w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-4 sm:p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600 mb-1">Pending Recipes</p>
                    <p className="text-2xl sm:text-3xl font-bold">{loading ? '...' : stats.pending}</p>
                  </div>
                  <div className="bg-yellow-100 p-2 sm:p-3 rounded-lg">
                    <Clock className="text-yellow-600 w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-4 sm:p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Users</p>
                    <p className="text-2xl sm:text-3xl font-bold">{loading ? '...' : stats.users}</p>
                  </div>
                  <div className="bg-blue-100 p-2 sm:p-3 rounded-lg">
                    <Users className="text-blue-600 w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-4 sm:p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Reviews</p>
                    <p className="text-2xl sm:text-3xl font-bold">{loading ? '...' : stats.reviews}</p>
                  </div>
                  <div className="bg-purple-100 p-2 sm:p-3 rounded-lg">
                    <MessageSquare className="text-purple-600 w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-4 sm:p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <button
                  onClick={() => setActiveTab('recipes')}
                  className="text-left p-4 border rounded-lg hover:bg-gray-50 hover:border-green-dark transition-all"
                >
                  <BookOpen className="text-green-600 mb-2" size={24} />
                  <p className="font-medium">Manage Recipes</p>
                  <p className="text-sm text-gray-600">Create, edit, or delete recipes</p>
                </button>
                <button
                  onClick={() => setActiveTab('categories')}
                  className="text-left p-4 border rounded-lg hover:bg-gray-50 hover:border-purple-500 transition-all"
                >
                  <Tag className="text-purple-600 mb-2" size={24} />
                  <p className="font-medium">Manage Categories</p>
                  <p className="text-sm text-gray-600">Create and edit recipe categories</p>
                </button>
                <button
                  onClick={() => setActiveTab('users')}
                  className="text-left p-4 border rounded-lg hover:bg-gray-50 hover:border-blue-500 transition-all"
                >
                  <Users className="text-blue-600 mb-2" size={24} />
                  <p className="font-medium">View Users</p>
                  <p className="text-sm text-gray-600">See all registered users</p>
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className="text-left p-4 border rounded-lg hover:bg-gray-50 hover:border-yellow-500 transition-all"
                >
                  <MessageSquare className="text-yellow-600 mb-2" size={24} />
                  <p className="font-medium">Manage Reviews</p>
                  <p className="text-sm text-gray-600">View and moderate reviews</p>
                </button>
                <button
                  onClick={() => setActiveTab('pending')}
                  className="text-left p-4 border rounded-lg hover:bg-gray-50 hover:border-orange-500 transition-all"
                >
                  <Clock className="text-orange-600 mb-2" size={24} />
                  <p className="font-medium">Pending Recipes</p>
                  <p className="text-sm text-gray-600">Review and approve recipes</p>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pending' && <PendingRecipesManager />}
        {activeTab === 'recipes' && <RecipeManager />}
        {activeTab === 'categories' && <CategoryManager />}
        {activeTab === 'users' && <UserManager />}
        {activeTab === 'reviews' && <ReviewManager />}
      </div>
    </div>
  );
};

export default AdminPage;


