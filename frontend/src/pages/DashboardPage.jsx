import React, { useState, useEffect } from "react";
import API from "../services/api";
import NoteModal from "../components/NoteModal";
import AISummaryModal from "../components/AISummaryModal";
import {
  Plus,
  Pin,
  Trash2,
  Edit,
  Sparkles,
  Search,
  FolderPlus,
} from "lucide-react";

export default function DashboardPage() {
  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState(null);
  const [newCatName, setNewCatName] = useState("");

  // AI Modal States
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiData, setAiData] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    fetchNotes();
    fetchCategories();
  }, []);

  const fetchNotes = async () => {
    const res = await API.get("/notes");
    setNotes(res.data);
  };

  const fetchCategories = async () => {
    const res = await API.get("/categories");
    setCategories(res.data);
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCatName) return;
    const res = await API.post("/categories", { name: newCatName });
    setCategories([...categories, res.data]);
    setNewCatName("");
  };

  const handleSaveNote = async (noteData) => {
    if (currentNote) {
      const res = await API.put(`/notes/${currentNote._id}`, noteData);
      setNotes(notes.map((n) => (n._id === currentNote._id ? res.data : n)));
    } else {
      const res = await API.post("/notes", noteData);
      setNotes([res.data, ...notes]);
    }
  };

  const handleDelete = async (id) => {
    await API.delete(`/notes/${id}`);
    setNotes(notes.filter((n) => n._id !== id));
  };

  const handleTogglePin = async (id) => {
    const res = await API.put(`/notes/${id}/pin`);
    setNotes(notes.map((n) => (n._id === id ? res.data : n)));
  };

  const handleAISummarize = async (content) => {
    setAiModalOpen(true);
    setAiLoading(true);
    try {
      const res = await API.post("/ai/summarize", { content });
      setAiData(res.data);
    } catch (err) {
      alert("AI Summarization failed");
    } finally {
      setAiLoading(false);
    }
  };

  const filteredNotes = notes.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCat
      ? n.category?._id === selectedCat || n.category === selectedCat
      : true;
    return matchesSearch && matchesCat;
  });

  const pinnedNotes = filteredNotes.filter((n) => n.isPinned);
  const otherNotes = filteredNotes.filter((n) => !n.isPinned);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Top Search & Controls */}
      <div className="flex flex-wrap gap-4 items-center justify-between mb-8">
        <div className="flex items-center gap-3 bg-white border px-3 py-2 rounded-lg w-full md:w-96 shadow-sm">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none text-sm bg-transparent"
          />
        </div>

        <div className="flex gap-3 items-center">
          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="bg-white border rounded-lg px-3 py-2 text-sm outline-none shadow-sm"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>

          <button
            onClick={() => {
              setCurrentNote(null);
              setIsModalOpen(true);
            }}
            className="bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition"
          >
            <Plus size={18} /> New Note
          </button>
        </div>
      </div>

      {/* Category Creation Bar */}
      <form
        onSubmit={handleAddCategory}
        className="flex gap-2 mb-8 items-center bg-indigo-50/50 p-3 rounded-lg border border-indigo-100 max-w-md"
      >
        <FolderPlus size={18} className="text-indigo-600" />
        <input
          type="text"
          placeholder="New Category Name"
          value={newCatName}
          onChange={(e) => setNewCatName(e.target.value)}
          className="bg-white border rounded px-2.5 py-1 text-sm outline-none flex-grow"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white text-xs px-3 py-1.5 rounded font-semibold hover:bg-indigo-700"
        >
          Add
        </button>
      </form>

      {/* Pinned Notes Section */}
      {pinnedNotes.length > 0 && (
        <div className="mb-10">
          <h2 className="text-lg font-bold text-gray-700 flex items-center gap-2 mb-4">
            <Pin size={18} className="text-indigo-600" /> Pinned Notes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pinnedNotes.map((note) => renderNoteCard(note))}
          </div>
        </div>
      )}

      {/* All Notes Section */}
      <div>
        <h2 className="text-lg font-bold text-gray-700 mb-4">All Notes</h2>
        {otherNotes.length === 0 && pinnedNotes.length === 0 ? (
          <p className="text-gray-500 text-center py-12">
            No notes found. Create your first note!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherNotes.map((note) => renderNoteCard(note))}
          </div>
        )}
      </div>

      <NoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveNote}
        currentNote={currentNote}
        categories={categories}
      />

      <AISummaryModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        data={aiData}
        loading={aiLoading}
      />
    </div>
  );

  function renderNoteCard(note) {
    return (
      <div
        key={note._id}
        className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col justify-between relative group"
      >
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-lg text-gray-900 leading-snug">
              {note.title}
            </h3>
            <button
              onClick={() => handleTogglePin(note._id)}
              className={`${note.isPinned ? "text-indigo-600" : "text-gray-300"} hover:text-indigo-600`}
            >
              <Pin size={18} />
            </button>
          </div>
          <p className="text-gray-600 text-sm mb-4 whitespace-pre-wrap line-clamp-4">
            {note.content}
          </p>
        </div>

        <div>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {note.category && (
              <span className="bg-indigo-50 text-indigo-700 text-xs px-2 py-0.5 rounded font-medium">
                {note.category.name}
              </span>
            )}
            {note.tags.map((t, idx) => (
              <span
                key={idx}
                className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded"
              >
                #{t}
              </span>
            ))}
          </div>

          <div className="flex justify-between items-center border-t pt-3 mt-auto">
            <button
              onClick={() => handleAISummarize(note.content)}
              className="text-xs text-indigo-600 font-semibold flex items-center gap-1 hover:underline bg-indigo-50 px-2 py-1 rounded"
            >
              <Sparkles size={14} /> Summarize
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setCurrentNote(note);
                  setIsModalOpen(true);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <Edit size={16} />
              </button>
              <button
                onClick={() => handleDelete(note._id)}
                className="text-gray-400 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
