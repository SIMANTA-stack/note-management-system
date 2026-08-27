import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function NoteModal({
  isOpen,
  onClose,
  onSave,
  currentNote,
  categories,
}) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("");
  const [isPinned, setIsPinned] = useState(false);

  useEffect(() => {
    if (currentNote) {
      setTitle(currentNote.title || "");
      setContent(currentNote.content || "");
      setTags(currentNote.tags ? currentNote.tags.join(", ") : "");
      setCategory(currentNote.category?._id || currentNote.category || "");
      setIsPinned(currentNote.isPinned || false);
    } else {
      setTitle("");
      setContent("");
      setTags("");
      setCategory("");
      setIsPinned(false);
    }
  }, [currentNote, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      title,
      content,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      category: category || null,
      isPinned,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-xl p-6 shadow-xl relative border dark:border-gray-700">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
        >
          <X size={20} />
        </button>
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
          {currentNote ? "Edit Note" : "Create Note"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Note Title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <textarea
            placeholder="Write your note content here..."
            required
            rows="5"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          ></textarea>
          <div className="grid grid-cols-2 gap-4">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Tags (comma separated)"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer text-gray-700 dark:text-gray-300">
            <input
              type="checkbox"
              checked={isPinned}
              onChange={(e) => setIsPinned(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded"
            />
            <span className="text-sm font-medium">Pin this note</span>
          </label>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-lg hover:bg-indigo-700 transition"
          >
            Save Note
          </button>
        </form>
      </div>
    </div>
  );
}
