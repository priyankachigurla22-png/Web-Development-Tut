const { randomUUID } = require("node:crypto");

// In-memory data keeps the first backend project simple and easy to reset.
const notes = [
  {
    id: randomUUID(),
    title: "Read Express routing",
    content: "Learn how a request moves through middleware and route handlers.",
    pinned: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    title: "Practice request validation",
    content: "Reject bad payloads before they reach business logic.",
    pinned: true,
    createdAt: new Date().toISOString(),
  },
];

function listNotes() {
  return notes;
}

function applyQueryFilters({
  searchText = "",
  statusFilter = "all",
  sortBy = "newest",
}) {
  const normalizedSearch = searchText.trim().toLowerCase();

  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      note.title.toLowerCase().includes(normalizedSearch) ||
      note.content.toLowerCase().includes(normalizedSearch);

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "pinned" && note.pinned) ||
      (statusFilter === "unpinned" && !note.pinned);

    return matchesSearch && matchesStatus;
  });

  return [...filteredNotes].sort((leftNote, rightNote) => {
    if (sortBy === "title") {
      return leftNote.title.localeCompare(rightNote.title);
    }

    if (sortBy === "oldest") {
      return new Date(leftNote.createdAt) - new Date(rightNote.createdAt);
    }

    return new Date(rightNote.createdAt) - new Date(leftNote.createdAt);
  });
}

function getNoteStats() {
  const pinned = notes.filter((note) => note.pinned).length;

  return {
    total: notes.length,
    pinned,
    unpinned: notes.length - pinned,
    pinnedRate:
      notes.length === 0 ? 0 : Math.round((pinned / notes.length) * 100),
  };
}

function getNoteById(noteId) {
  return notes.find((note) => note.id === noteId) || null;
}

function createNote({ title, content, pinned = false }) {
  const newNote = {
    id: randomUUID(),
    title,
    content,
    pinned,
    createdAt: new Date().toISOString(),
  };

  notes.unshift(newNote);
  return newNote;
}

function updateNote(noteId, updates) {
  const noteIndex = notes.findIndex((note) => note.id === noteId);

  if (noteIndex === -1) {
    return null;
  }

  notes[noteIndex] = {
    ...notes[noteIndex],
    ...updates,
  };

  return notes[noteIndex];
}

function deleteNote(noteId) {
  const originalLength = notes.length;
  const filteredNotes = notes.filter((note) => note.id !== noteId);

  notes.length = 0;
  notes.push(...filteredNotes);

  return filteredNotes.length !== originalLength;
}

module.exports = {
  listNotes,
  applyQueryFilters,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  getNoteStats,
};
