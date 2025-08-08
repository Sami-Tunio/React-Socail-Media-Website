import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { logout } from "../redux/authSlice";
import {
  Home,
  AccountCircle,
  Settings,
  Notifications,
  Logout,
} from "@mui/icons-material";

const Navbar = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("user");
  };

  return (
    <nav className="p-4 bg-gradient-to-r from-purple-600 to-blue-500 shadow-md flex justify-between items-center">
      {/* Logo */}
      <Link to="/" className="text-3xl font-bold text-white">
        SocialApp
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center space-x-6">
        <Link
          to="/"
          className="text-white flex items-center space-x-1 hover:scale-105 transition-transform"
        >
          <Home fontSize="large" />
          <span className="hidden sm:inline text-lg font-medium">Home</span>
        </Link>

        <Link
          to="/profile"
          className="text-white flex items-center space-x-1 hover:scale-105 transition-transform"
        >
          <AccountCircle fontSize="large" />
          <span className="hidden sm:inline text-lg font-medium">Profile</span>
        </Link>

        <Link
          to="/settings"
          className="text-white flex items-center space-x-1 hover:scale-105 transition-transform"
        >
          <Settings fontSize="large" />
          <span className="hidden sm:inline text-lg font-medium">Settings</span>
        </Link>
      </div>

      {/* Right Section - Notifications, User Info & Logout */}
      <div className="flex items-center space-x-4">
        <button className="text-white hover:scale-110 transition-transform">
          <Notifications fontSize="large" />
        </button>

        {isAuthenticated ? (
          <div className="flex items-center space-x-3">
            {/* User Avatar & Name */}
            <img
              src={user?.avatar}
              alt="User Avatar"
              className="w-10 h-10 rounded-full border-2 border-white"
            />
            <span className="text-white font-semibold hidden sm:inline">
              {user?.name}
            </span>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="text-white hover:scale-105 transition-transform"
            >
              <Logout fontSize="large" />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="bg-white text-purple-600 px-4 py-2 rounded-lg shadow-md hover:bg-gray-200 transition"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
