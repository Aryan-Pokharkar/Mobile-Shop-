import React, { useState, useEffect, useRef } from "react";
import { getLoggedInUser, logoutUser } from "../utils/authUtils";
import { toast } from "react-toastify";
import defaultAvatar from "../assets/default-avatar.png";
import { Link, useNavigate } from "react-router-dom";
import AuthModal from "../components/AuthModal"; //  Import this

export default function Profile() {
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false); // ✅

  const [allUsers, setAllUsers] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({});
  const [avatar, setAvatar] = useState(null);
  const [notifications, setNotifications] = useState(false);
  const [orders, setOrders] = useState([]);
  const [errors, setErrors] = useState({});
  const [orderTab, setOrderTab] = useState("current");
  const [trackOrderId, setTrackOrderId] = useState("");
  const fileInputRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    const current = getLoggedInUser();
    if (!current) {
      setShowAuthModal(true); // ✅ Show modal for guests
      return;
    }

    setUser(current);
    setForm(current || {});
    setAvatar(current?.avatar || null);
    setNotifications(current?.notifications || false);

    const users = JSON.parse(localStorage.getItem("users")) || [];
    setAllUsers(users);

    const userOrders = JSON.parse(localStorage.getItem(`orders_${current?.email}`)) || [];
    const globalOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const syncedOrders = userOrders.map((uo) => {
      const globalMatch = globalOrders.find((go) => go.id === uo.id);
      return globalMatch ? { ...uo, status: globalMatch.status } : uo;
    });
    setOrders(syncedOrders);

    const handleVisibility = () => {
      const refreshedUserOrders = JSON.parse(localStorage.getItem(`orders_${current?.email}`)) || [];
      const refreshedGlobalOrders = JSON.parse(localStorage.getItem("orders")) || [];
      const refreshedSyncedOrders = refreshedUserOrders.map((uo) => {
        const globalMatch = refreshedGlobalOrders.find((go) => go.id === uo.id);
        return globalMatch ? { ...uo, status: globalMatch.status } : uo;
      });
      setOrders(refreshedSyncedOrders);
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [navigate, orderTab]);

  if (showAuthModal) {
    return (
      <AuthModal
        onClose={() => {
          setShowAuthModal(false);
          navigate(-1);
        }}
        setUser={() => {
          const current = getLoggedInUser();
          if (current) {
            setUser(current);
            setShowAuthModal(false);
          }
        }}
      />
    );
  }
  // Cancel order handler
  const handleCancelOrder = (orderId) => {
    // Update user orders
    const updatedUserOrders = orders.map(o =>
      o.id === orderId ? { ...o, status: 'Cancelled' } : o
    );
    setOrders(updatedUserOrders);
    localStorage.setItem(`orders_${user.email}`, JSON.stringify(updatedUserOrders));
    // Update global orders
    const globalOrders = JSON.parse(localStorage.getItem('orders')) || [];
    const updatedGlobalOrders = globalOrders.map(o =>
      o.id === orderId ? { ...o, status: 'Cancelled' } : o
    );
    localStorage.setItem('orders', JSON.stringify(updatedGlobalOrders));
    toast.info('Order cancelled');
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    toast.info("👋 Logged out");
  };

  const handleDeleteAccount = () => {
    const updatedUsers = allUsers.filter((u) => u.email !== user.email);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    logoutUser();
    toast.success("✅ Account deleted");
    setUser(null);
  };

  const handleSwitchUser = (email) => {
    const selectedUser = allUsers.find((u) => u.email === email);
    if (selectedUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(selectedUser));
      setUser(selectedUser);
      setForm(selectedUser);
      setAvatar(selectedUser.avatar || null);
      setNotifications(selectedUser.notifications || false);
      toast.success(`🔄 Switched to ${selectedUser.name}`);
    }
  };

  const handleEdit = () => setEditMode(true);
  const handleCancel = () => {
    setEditMode(false);
    setForm(user);
    setAvatar(user?.avatar || null);
    setNotifications(user?.notifications || false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setAvatar(ev.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNotificationToggle = () => {
    setNotifications((prev) => !prev);
  };

  // Validation
  const validateForm = () => {
    const newErrors = {};
    if (!form.name || form.name.length < 2) newErrors.name = "Name is required.";
    if (!form.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) newErrors.email = "Valid email required.";
    if (!form.phone || !/^\d{10}$/.test(form.phone)) newErrors.phone = "Valid 10-digit phone required.";
    if (!form.address) newErrors.address = "Address required.";
    if (!form.gender) newErrors.gender = "Gender required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) {
      toast.error("Please fix errors before saving.");
      return;
    }
    const updatedUser = { ...form, avatar, notifications };
    setUser(updatedUser);
    setEditMode(false);
    // Update users list
    const updatedUsers = allUsers.map((u) =>
      u.email === updatedUser.email ? updatedUser : u
    );
    setAllUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    // Save to admin dashboard (simulate by updating localStorage)
    localStorage.setItem("adminUserUpdates", JSON.stringify(updatedUsers));
    toast.success("✅ Profile updated");
  };

  // Order management
  // Removed unused: handleTrackOrder

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white">
      <div className="w-full max-w-3xl p-8 bg-white rounded-2xl shadow-2xl border-t-4 border-blue-400">
      {/* Profile Header */}
        <div className="flex items-center gap-6 mb-8">
        <div className="relative">
          <img
            src={avatar || defaultAvatar}
            alt="Avatar"
            className="w-24 h-24 rounded-full object-cover border"
          />
          {editMode && (
            <button
              className="absolute bottom-0 right-0 bg-blue-600 text-white px-2 py-1 rounded text-xs"
              onClick={() => fileInputRef.current.click()}
            >Change</button>
          )}
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleAvatarChange}
          />
        </div>
        <div className="flex-1">
          {editMode ? (
            <>
              <input
                type="text"
                name="name"
                value={form.name || ""}
                onChange={handleInputChange}
                className="border px-2 py-1 rounded w-full mb-2"
                placeholder="Name"
              />
              {errors.name && <p className="text-red-500 text-xs mb-1">{errors.name}</p>}
              <input
                type="email"
                name="email"
                value={form.email || ""}
                onChange={handleInputChange}
                className="border px-2 py-1 rounded w-full mb-2"
                placeholder="Email"
                disabled
              />
              {errors.email && <p className="text-red-500 text-xs mb-1">{errors.email}</p>}
              <input
                type="text"
                name="phone"
                value={form.phone || ""}
                onChange={handleInputChange}
                className="border px-2 py-1 rounded w-full mb-2"
                placeholder="Phone"
              />
              {errors.phone && <p className="text-red-500 text-xs mb-1">{errors.phone}</p>}
              <input
                type="text"
                name="address"
                value={form.address || ""}
                onChange={handleInputChange}
                className="border px-2 py-1 rounded w-full mb-2"
                placeholder="Address"
              />
              {errors.address && <p className="text-red-500 text-xs mb-1">{errors.address}</p>}
              <select
                name="gender"
                value={form.gender || ""}
                onChange={handleInputChange}
                className="border px-2 py-1 rounded w-full mb-2"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.gender && <p className="text-red-500 text-xs mb-1">{errors.gender}</p>}
              <div className="flex items-center gap-2 mb-2">
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={handleNotificationToggle}
                  id="notifications"
                />
                <label htmlFor="notifications" className="text-sm">Enable notifications</label>
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >Save</button>
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
                >Cancel</button>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
              <p className="text-gray-600 mb-1">{user.email}</p>
              <p className="text-gray-600 mb-1">{user.phone}</p>
              <p className="text-gray-600 mb-1">{user.address}</p>
              <p className="text-gray-600 mb-1">Gender: {user.gender}</p>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm">Notifications:</span>
                <span className={`px-2 py-1 rounded text-xs ${user.notifications ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-700'}`}>{user.notifications ? 'Enabled' : 'Disabled'}</span>
              </div>
              <button
                onClick={handleEdit}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 mt-2"
              >Edit Profile</button>
            </>
          )}
        </div>
      </div>

      {/* Orders Tabs Section */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-2">Orders</h3>
        <div className="flex gap-4 mb-4">
          <button
            className={`px-3 py-1 rounded transition-all duration-200 flex items-center gap-2 ${orderTab === 'current' ? 'bg-blue-600 text-white shadow-lg scale-105' : 'bg-gray-200 text-black hover:bg-blue-100'}`}
            onClick={() => setOrderTab('current')}
            title="View your current orders"
          >
            <span role="img" aria-label="current">🕒</span> Current Orders
          </button>
          <button
            className={`px-3 py-1 rounded transition-all duration-200 flex items-center gap-2 ${orderTab === 'history' ? 'bg-blue-600 text-white shadow-lg scale-105' : 'bg-gray-200 text-black hover:bg-blue-100'}`}
            onClick={() => setOrderTab('history')}
            title="View your order history"
          >
            <span role="img" aria-label="history">📦</span> My Orders
          </button>
          <button
            className={`px-3 py-1 rounded transition-all duration-200 flex items-center gap-2 ${orderTab === 'track' ? 'bg-blue-600 text-white shadow-lg scale-105' : 'bg-gray-200 text-black hover:bg-blue-100'}`}
            onClick={() => setOrderTab('track')}
            title="Track your orders"
          >
            <span role="img" aria-label="track">🚚</span> Track Order
          </button>
        </div>
        <div className="bg-gray-50 p-4 rounded shadow">
          {orderTab === 'current' && (
            orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length === 0 ? (
              <p className="text-gray-500">No current orders.</p>
            ) : (
              <ul className="space-y-2">
                {orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').map(o => (
                  <li key={o.id} className="flex justify-between items-center group hover:bg-blue-50 rounded transition-all duration-200 p-2">
                    <span className="flex items-center gap-2">
                      <span role="img" aria-label="order">🛒</span>
                      <span>Order #{o.id} - {o.product}</span>
                    </span>
                    <span className="px-2 py-1 rounded bg-yellow-100 text-yellow-700 text-xs flex items-center gap-1">
                      <span role="img" aria-label="status">⏳</span> {o.status}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/track-order?id=${o.id}`)}
                        className="ml-2 px-2 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 flex items-center gap-1"
                        title="Track this order"
                      >
                        <span role="img" aria-label="track">🚚</span> Track
                      </button>
                      <button
                        onClick={() => handleCancelOrder(o.id)}
                        className="px-2 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-700 flex items-center gap-1"
                        title="Cancel this order"
                      >
                        <span role="img" aria-label="cancel">❌</span> Cancel
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )
          )}
          {orderTab === 'history' && (
            orders.filter(o => o.status !== 'Cancelled').length === 0 ? (
              <p className="text-gray-500">No orders found.</p>
            ) : (
              <ul className="space-y-2">
                {orders.filter(o => o.status !== 'Cancelled').map(o => (
                  <li key={o.id} className="flex justify-between items-center group hover:bg-green-50 rounded transition-all duration-200 p-2">
                    <span className="flex items-center gap-2">
                      <span role="img" aria-label="order">📦</span>
                      <span>Order #{o.id} - {o.product}</span>
                    </span>
                    <span className="px-2 py-1 rounded bg-green-100 text-green-700 text-xs flex items-center gap-1">
                      <span role="img" aria-label="status">✅</span> {o.status}
                    </span>
                    <button
                      onClick={() => navigate(`/track-order?id=${o.id}`)}
                      className="ml-2 px-2 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 flex items-center gap-1"
                      title="Track this order"
                    >
                      <span role="img" aria-label="track">🚚</span> Track
                    </button>
                  </li>
                ))}
              </ul>
            )
          )}
          {orderTab === 'track' && (
            <div>
              <p className="text-gray-500 mb-2">Enter your Order ID below to track its status.</p>
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder="Order ID"
                  className="border px-2 py-1 rounded"
                  value={trackOrderId}
                  onChange={e => setTrackOrderId(e.target.value)}
                />
                <button
                  onClick={() => trackOrderId && navigate(`/track-order?id=${trackOrderId}`)}
                  className="px-2 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 flex items-center gap-1"
                  disabled={!trackOrderId}
                  title="Track this order"
                >
                  <span role="img" aria-label="track">🚚</span> Track
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Account Actions */}
      <div className="mt-8 flex gap-4 justify-end">
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 flex items-center gap-2"
          title="Logout from your account"
        >
          <span role="img" aria-label="logout">🔒</span> Logout
        </button>
        <button
          onClick={handleDeleteAccount}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 flex items-center gap-2"
          title="Delete your account"
        >
          <span role="img" aria-label="delete">🗑️</span> Delete Account
        </button>
      </div>


      {allUsers.length > 1 && (
        <div className="mt-8">
          <h3 className="font-semibold mb-2">Switch Account:</h3>
          <ul className="space-y-2">
            {allUsers.map((u) => (
              <li key={u.email}>
                <button
                  onClick={() => handleSwitchUser(u.email)}
                  className={`text-blue-600 hover:underline px-2 py-1 rounded transition-all duration-200 ${u.email === user.email ? 'bg-blue-100 font-bold cursor-default' : ''}`}
                  disabled={u.email === user.email}
                  title={u.email === user.email ? 'Current account' : 'Switch to this account'}
                >
                  {u.email === user.email ? <span role="img" aria-label="active">⭐</span> : null}
                  {u.name} ({u.email})
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      </div>
    </div>
  );
}
