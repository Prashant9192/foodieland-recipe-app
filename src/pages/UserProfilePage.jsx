import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { User, Mail, Edit2, Save, X } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/recipe_share_api';

const UserProfilePage = () => {
    const { user } = useAuth();
    const { success, error: showError } = useToast();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [profile, setProfile] = useState({
        name: '',
        email: '',
        bio: '',
        avatar: ''
    });
    const [editForm, setEditForm] = useState({
        name: '',
        email: '',
        bio: '',
        avatar: ''
    });

    useEffect(() => {
        if (user) {
            fetchProfile();
        }
    }, [user]);

    const fetchProfile = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/get_profile.php?user_id=${user.id}`);
            if (response.data.status === 'success') {
                const profileData = {
                    name: response.data.name || user.name || '',
                    email: response.data.email || user.email || '',
                    bio: response.data.bio || '',
                    avatar: response.data.avatar || ''
                };
                setProfile(profileData);
                setEditForm(profileData);
            }
        } catch (err) {
            console.error('Error fetching profile:', err);
        }
    };

    const handleEdit = () => {
        setIsEditing(true);
        setEditForm({ ...profile });
    };

    const handleCancel = () => {
        setIsEditing(false);
        setEditForm({ ...profile });
    };

    const handleChange = (e) => {
        setEditForm({
            ...editForm,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await axios.post(
                `${API_BASE_URL}/update_profile.php`,
                {
                    user_id: user.id,
                    name: editForm.name,
                    email: editForm.email,
                    bio: editForm.bio,
                    avatar: editForm.avatar
                },
                { headers: { 'Content-Type': 'application/json' } }
            );

            if (response.data.status === 'success') {
                setProfile(editForm);
                setIsEditing(false);
                success('Profile updated successfully!');

                // Update user in localStorage
                const updatedUser = { ...user, name: editForm.name, email: editForm.email };
                localStorage.setItem('recipe_share_user', JSON.stringify(updatedUser));
            } else {
                showError(response.data.message || 'Failed to update profile');
            }
        } catch (err) {
            showError('Error updating profile. Please try again.');
            console.error('Error updating profile:', err);
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-4xl font-bold mb-4">Not Logged In</h1>
                <p className="text-lg text-gray-600">Please login to view your profile.</p>
            </div>
        );
    }

    return (
        <div className="bg-gray-50/50 min-h-screen py-16">
            <div className="container mx-auto px-4 max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl lg:text-5xl font-bold mb-2">My Profile</h1>
                    <p className="text-gray-600">Manage your account information</p>
                </div>

                {/* Profile Card */}
                <div className="bg-white rounded-3xl shadow-md p-8 lg:p-12">
                    {/* Avatar Section */}
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-4xl font-bold mb-4 shadow-lg">
                            {profile.avatar ? (
                                <img src={profile.avatar} alt={profile.name} className="w-full h-full rounded-full object-cover" />
                            ) : (
                                <User size={64} />
                            )}
                        </div>
                        {!isEditing && (
                            <button
                                onClick={handleEdit}
                                className="flex items-center gap-2 bg-green-dark text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                            >
                                <Edit2 size={18} />
                                Edit Profile
                            </button>
                        )}
                    </div>

                    {/* Profile Form */}
                    <form onSubmit={handleSubmit}>
                        {/* Name */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <User size={16} className="inline mr-2" />
                                Name
                            </label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    name="name"
                                    value={editForm.name}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-dark"
                                    required
                                />
                            ) : (
                                <p className="text-lg text-gray-900 bg-gray-50 rounded-lg px-4 py-3">{profile.name || 'Not set'}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                <Mail size={16} className="inline mr-2" />
                                Email
                            </label>
                            {isEditing ? (
                                <input
                                    type="email"
                                    name="email"
                                    value={editForm.email}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-dark"
                                    required
                                />
                            ) : (
                                <p className="text-lg text-gray-900 bg-gray-50 rounded-lg px-4 py-3">{profile.email || 'Not set'}</p>
                            )}
                        </div>

                        {/* Bio */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Bio
                            </label>
                            {isEditing ? (
                                <textarea
                                    name="bio"
                                    value={editForm.bio}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-dark"
                                    placeholder="Tell us about yourself..."
                                />
                            ) : (
                                <p className="text-lg text-gray-900 bg-gray-50 rounded-lg px-4 py-3 min-h-[100px]">
                                    {profile.bio || 'No bio yet'}
                                </p>
                            )}
                        </div>

                        {/* Avatar URL */}
                        <div className="mb-8">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Avatar URL
                            </label>
                            {isEditing ? (
                                <input
                                    type="url"
                                    name="avatar"
                                    value={editForm.avatar}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-dark"
                                    placeholder="https://example.com/avatar.jpg"
                                />
                            ) : (
                                <p className="text-lg text-gray-900 bg-gray-50 rounded-lg px-4 py-3">
                                    {profile.avatar || 'No avatar URL'}
                                </p>
                            )}
                        </div>

                        {/* Action Buttons */}
                        {isEditing && (
                            <div className="flex gap-4 justify-center">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex items-center gap-2 bg-green-dark text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Save size={18} />
                                    {loading ? 'Saving...' : 'Save Changes'}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="flex items-center gap-2 bg-gray-200 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                                >
                                    <X size={18} />
                                    Cancel
                                </button>
                            </div>
                        )}
                    </form>
                </div>

                {/* User's Recipes Section */}
                <div className="mt-12">
                    <h2 className="text-3xl font-bold mb-6">My Recipes</h2>
                    <UserRecipes userId={user.id} />
                </div>
            </div>
        </div>
    );
};

// User Recipes Component
const UserRecipes = ({ userId }) => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUserRecipes();
    }, [userId]);

    const fetchUserRecipes = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/get_user_recipes.php?user_id=${userId}`);
            if (response.data) {
                setRecipes(Array.isArray(response.data) ? response.data : []);
            }
        } catch (err) {
            console.error('Error fetching user recipes:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="text-center py-8">Loading recipes...</div>;
    }

    if (recipes.length === 0) {
        return (
            <div className="text-center py-12 bg-white rounded-3xl shadow-md">
                <p className="text-gray-600 text-lg">You haven't created any recipes yet.</p>
                <p className="text-gray-500 mt-2">Start sharing your culinary creations!</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
        </div>
    );
};

export default UserProfilePage;
