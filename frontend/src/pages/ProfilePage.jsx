import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";
import { User, Mail, FileText, Calendar } from "lucide-react";

export default function ProfilePage() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ totalNotes: 0, pinnedNotes: 0 });

  useEffect(() => {
    API.get("/notes").then((res) => {
      setStats({
        totalNotes: res.data.length,
        pinnedNotes: res.data.filter((n) => n.isPinned).length,
      });
    });
  }, []);

  return (
    <div className="max-w-xl mx-auto my-12 bg-white p-8 rounded-xl border shadow-sm">
      <div className="flex items-center gap-4 border-b pb-6 mb-6">
        <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-2xl">
          {user?.name?.charAt(0)}
        </div>
        <div>
          <h2 className="text-2xl font-bold">{user?.name}</h2>
          <p className="text-gray-500 text-sm flex items-center gap-1.5 mt-0.5">
            <Mail size={14} /> {user?.email}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-50 p-4 rounded-lg border text-center">
          <FileText className="mx-auto text-indigo-600 mb-1" size={24} />
          <div className="text-2xl font-bold">{stats.totalNotes}</div>
          <div className="text-xs text-gray-500 font-medium uppercase mt-1">
            Total Notes
          </div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg border text-center">
          <Calendar className="mx-auto text-amber-600 mb-1" size={24} />
          <div className="text-2xl font-bold">{stats.pinnedNotes}</div>
          <div className="text-xs text-gray-500 font-medium uppercase mt-1">
            Pinned Notes
          </div>
        </div>
      </div>
    </div>
  );
}
