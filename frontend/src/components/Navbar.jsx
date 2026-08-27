import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { BookOpen, User, LogOut } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link to="/" className="flex items-center gap-2 font-bold text-xl">
        <BookOpen size={24} /> NoteSmart
      </Link>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <Link to="/dashboard" className="hover:underline font-medium">
              Dashboard
            </Link>
            <Link
              to="/profile"
              className="flex items-center gap-1 hover:underline font-medium"
            >
              <User size={18} /> Profile
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded text-sm flex items-center gap-1 transition"
            >
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline font-medium">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-white text-indigo-600 px-3 py-1.5 rounded font-semibold hover:bg-gray-100 transition"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
