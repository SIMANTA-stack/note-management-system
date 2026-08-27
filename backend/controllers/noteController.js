const Note = require("../models/Note");

// @route GET /api/notes
exports.getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user._id })
      .populate("category", "name")
      .sort({ updatedAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route GET /api/notes/:id
exports.getNoteById = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate("category", "name");
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route POST /api/notes
exports.createNote = async (req, res) => {
  const { title, content, tags, category, isPinned } = req.body;
  try {
    const note = new Note({
      title,
      content,
      tags: tags || [],
      category: category || null,
      isPinned: isPinned || false,
      user: req.user._id,
    });

    const createdNote = await note.save();
    const populatedNote = await Note.findById(createdNote._id).populate(
      "category",
      "name",
    );

    // 🔴 SOCKET.IO: tell frontend a note was created
    req.app
      .get("io")
      .to(req.user._id.toString())
      .emit("noteCreated", populatedNote);

    res.status(201).json(populatedNote);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route PUT /api/notes/:id
exports.updateNote = async (req, res) => {
  const { title, content, tags, category, isPinned } = req.body;
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user._id });
    if (!note) return res.status(404).json({ message: "Note not found" });

    note.title = title !== undefined ? title : note.title;
    note.content = content !== undefined ? content : note.content;
    note.tags = tags !== undefined ? tags : note.tags;
    note.category = category !== undefined ? category : note.category;
    note.isPinned = isPinned !== undefined ? isPinned : note.isPinned;

    const updatedNote = await note.save();
    const populatedNote = await Note.findById(updatedNote._id).populate(
      "category",
      "name",
    );

    // 🔴 SOCKET.IO: tell frontend a note was updated
    req.app
      .get("io")
      .to(req.user._id.toString())
      .emit("noteUpdated", populatedNote);

    res.json(populatedNote);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route DELETE /api/notes/:id
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!note) return res.status(404).json({ message: "Note not found" });

    // 🔴 SOCKET.IO: tell frontend a note was deleted
    req.app
      .get("io")
      .to(req.user._id.toString())
      .emit("noteDeleted", req.params.id);

    res.json({ message: "Note removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route PUT /api/notes/:id/pin
exports.togglePinNote = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user._id });
    if (!note) return res.status(404).json({ message: "Note not found" });

    note.isPinned = !note.isPinned;
    await note.save();

    const populatedNote = await Note.findById(note._id).populate(
      "category",
      "name",
    );

    // 🔴 SOCKET.IO: tell frontend pin status changed
    req.app
      .get("io")
      .to(req.user._id.toString())
      .emit("noteUpdated", populatedNote);

    res.json(populatedNote);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
