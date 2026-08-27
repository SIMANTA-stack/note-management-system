import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { BookOpen, User, LogOut, Sun, Moon } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Theme State
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-indigo-600 dark:bg-gray-800 text-white px-6 py-4 flex justify-between items-center shadow-md transition-colors duration-300">
      <Link to="/" className="flex items-center gap-2 font-bold text-xl">
        <BookOpen size={24} /> NoteSmart
      </Link>
      <div className="flex items-center gap-4">
        {/* Dark Mode Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 bg-indigo-500 dark:bg-gray-700 rounded-full hover:bg-indigo-700 dark:hover:bg-gray-600 transition"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {user ? (
          <>
            <Link to="/dashboard" className="hover:underline font-medium">
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded text-sm flex items-center gap-1 transition"
            >
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="hover:underline font-medium">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
