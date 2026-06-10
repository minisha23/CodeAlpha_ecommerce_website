import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import LoadingSpinner from "../components/LoadingSpinner";

const Profile = () => {
  const { user, setUser } = useAuth();
  const { addToast } = useToast();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get("/users/profile");
        setProfile(data.user);
        setName(data.user.name);
      } catch {
        addToast("Failed to load profile", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const { data } = await api.put("/users/profile", { name });
      setProfile((prev) => ({ ...prev, ...data.user }));
      setUser?.(data.user);
      addToast("Profile updated successfully!");
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to update profile", "error");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setSavingPassword(true);
    try {
      await api.put("/users/password", { currentPassword, newPassword });
      addToast("Password changed successfully!");
      setCurrentPassword("");
      setNewPassword("");
    } catch (err) {
      addToast(err.response?.data?.message || "Failed to change password", "error");
    } finally {
      setSavingPassword(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading profile..." />;

  return (
    <div className="container page profile-page">
      <h1>My Profile</h1>

      <div className="profile-layout">
        <div className="profile-card">
          <h2>Account Details</h2>
          <div className="profile-info">
            <div className="profile-avatar">
              {profile?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p><strong>Email:</strong> {profile?.email}</p>
              <p><strong>Role:</strong> {profile?.role}</p>
              <p>
                <strong>Member since:</strong>{" "}
                {new Date(profile?.createdAt).toLocaleDateString()}
              </p>
              <p><strong>Orders:</strong> {profile?._count?.orders || 0}</p>
              <p><strong>Reviews:</strong> {profile?._count?.reviews || 0}</p>
              <p><strong>Wishlist items:</strong> {profile?._count?.wishlist || 0}</p>
            </div>
          </div>
        </div>

        <form className="profile-card" onSubmit={handleUpdateProfile}>
          <h2>Edit Profile</h2>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={savingProfile}>
            {savingProfile ? "Saving..." : "Save Changes"}
          </button>
        </form>

        <form className="profile-card" onSubmit={handleChangePassword}>
          <h2>Change Password</h2>
          <div className="form-group">
            <label htmlFor="currentPassword">Current Password</label>
            <input
              id="currentPassword"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>
            <input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={savingPassword}>
            {savingPassword ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
