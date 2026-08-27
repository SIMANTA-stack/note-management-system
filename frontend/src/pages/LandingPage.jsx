import React from "react";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-[85vh] flex flex-col justify-center items-center text-center px-4">
      <div className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 flex items-center gap-2">
        <Sparkles size={16} /> AI-Powered Note Taking Platform
      </div>
      <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white max-w-3xl leading-tight mb-6">
        Organize Your Thoughts, Study Smarter with AI
      </h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mb-8">
        A centralized place for digital academic and personal notes. Pin
        important topics, categorize efficiently, and generate key summaries
        instantly.
      </p>
      <div className="flex gap-4">
        <Link
          to="/register"
          className="bg-indigo-600 text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition"
        >
          Get Started Free
        </Link>
        <Link
          to="/login"
          className="bg-white dark:bg-gray-800 border dark:border-gray-700 text-gray-700 dark:text-gray-200 font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}
