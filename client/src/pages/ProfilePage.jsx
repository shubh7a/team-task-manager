import React, { useState, useEffect } from 'react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';
import toast from 'react-hot-toast';
import { Camera, Save } from 'lucide-react';

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
  });
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await updateProfile(formData);
      toast.success('Profile updated successfully');
    } catch (error) {
      console.error('Failed to update profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    try {
      setLoading(true);
      await authService.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      toast.success('Password changed successfully');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setShowPasswordForm(false);
    } catch (error) {
      console.error('Failed to change password:', error);
      toast.error('Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-2xl space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Profile Settings</h1>
          <p className="text-neutral-500 mt-1">Manage your account settings</p>
        </div>

        {/* Profile Form */}
        <Card className="p-8">
          <h3 className="text-lg font-bold mb-6">Personal Information</h3>
          <form onSubmit={handleUpdateProfile} className="space-y-6">
            {/* Avatar */}
            <div>
              <label className="block text-sm font-semibold text-neutral-900 mb-4">Avatar</label>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <Button variant="secondary" type="button">
                  <Camera size={16} />
                  Upload Photo
                </Button>
              </div>
            </div>

            {/* Name */}
            <Input
              label="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            {/* Email */}
            <Input
              label="Email"
              type="email"
              value={user?.email}
              disabled
              className="bg-neutral-50 cursor-not-allowed"
            />

            {/* Bio */}
            <div>
              <label className="block text-sm font-semibold text-neutral-900 mb-2">Bio</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="Tell us about yourself..."
                className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                rows={4}
              />
            </div>

            <Button type="submit" isLoading={loading}>
              <Save size={16} />
              Save Changes
            </Button>
          </form>
        </Card>

        {/* Password Form */}
        <Card className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Security</h3>
            <Button
              variant="secondary"
              size="sm"
              type="button"
              onClick={() => setShowPasswordForm(!showPasswordForm)}
            >
              {showPasswordForm ? 'Cancel' : 'Change Password'}
            </Button>
          </div>

          {showPasswordForm && (
            <form onSubmit={handleChangePassword} className="space-y-4">
              <Input
                label="Current Password"
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                required
              />
              <Input
                label="New Password"
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                required
              />
              <Input
                label="Confirm Password"
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                required
              />
              <Button type="submit" isLoading={loading}>
                Update Password
              </Button>
            </form>
          )}
        </Card>

        {/* Account Info */}
        <Card className="p-8 bg-neutral-50 border-neutral-200">
          <h3 className="text-lg font-bold mb-4">Account Information</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-600">Role:</span>
              <span className="font-semibold capitalize">{user?.role}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Joined:</span>
              <span className="font-semibold">{new Date(user?.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
};

export default ProfilePage;
