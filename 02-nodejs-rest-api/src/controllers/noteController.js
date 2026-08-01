const {
  listNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  applyQueryFilters,
  getNoteStats,
} = require("../services/noteStore");

function isValidNotePayload(payload) {
  // Keep validation explicit so the learner can see what good input means.
  return typeof payload.title === "string" && payload.title.trim().length > 0;
}

function normalizeQueryValue(value, fallback) {
  return typeof value === "string" && value.trim().length > 0
    ? value
    : fallback;
}

function getPositiveInteger(value, fallback) {
  const parsedValue = Number.parseInt(value, 10);
  return Number.isFinite(parsedValue) && parsedValue > 0
    ? parsedValue
    : fallback;
}

function getAllNotes(_request, response) {
  response.json({
    data: listNotes(),
    message: "Notes fetched successfully",
  });
}

function searchNotes(request, response) {
  const searchText = normalizeQueryValue(request.query.q, "");
  const statusFilter = normalizeQueryValue(request.query.status, "all");
  const sortBy = normalizeQueryValue(request.query.sort, "newest");
  const limit = getPositiveInteger(request.query.limit, 10);
  const page = getPositiveInteger(request.query.page, 1);
  const offset = (page - 1) * limit;

  const filteredNotes = applyQueryFilters({
    searchText,
    statusFilter,
    sortBy,
  });

  const paginatedNotes = filteredNotes.slice(offset, offset + limit);

  response.json({
    data: paginatedNotes,
    meta: {
      total: filteredNotes.length,
      page,
      limit,
      totalPages: Math.ceil(filteredNotes.length / limit) || 1,
    },
    message: "Notes fetched successfully",
  });
}

function getNoteSummary(_request, response) {
  response.json({
    data: getNoteStats(),
    message: "Note stats fetched successfully",
  });
}

function getSingleNote(request, response, next) {
  const note = getNoteById(request.params.noteId);

  if (!note) {
    return next({ status: 404, message: "Note not found" });
  }

  response.json({
    data: note,
    message: "Note fetched successfully",
  });
}

function createSingleNote(request, response, next) {
  if (!isValidNotePayload(request.body)) {
    return next({
      status: 400,
      message: "Title is required and must be a non-empty string",
    });
  }

  const note = createNote({
    title: request.body.title.trim(),
    content:
      typeof request.body.content === "string"
        ? request.body.content.trim()
        : "",
    pinned: Boolean(request.body.pinned),
  });

  response.status(201).json({
    data: note,
    message: "Note created successfully",
  });
}

function updateSingleNote(request, response, next) {
  const existingNote = getNoteById(request.params.noteId);

  if (!existingNote) {
    return next({ status: 404, message: "Note not found" });
  }

  if (
    request.body.title !== undefined &&
    typeof request.body.title !== "string"
  ) {
    return next({
      status: 400,
      message: "Title must be a string when provided",
    });
  }

  const updatedNote = updateNote(request.params.noteId, {
    title: request.body.title ? request.body.title.trim() : existingNote.title,
    content:
      request.body.content !== undefined &&
      typeof request.body.content === "string"
        ? request.body.content.trim()
        : existingNote.content,
    pinned:
      request.body.pinned !== undefined
        ? Boolean(request.body.pinned)
        : existingNote.pinned,
  });

  response.json({
    data: updatedNote,
    message: "Note updated successfully",
  });
}

function deleteSingleNote(request, response, next) {
  const removed = deleteNote(request.params.noteId);

  if (!removed) {
    return next({ status: 404, message: "Note not found" });
  }

  response.status(204).send();
}

module.exports = {
  getAllNotes,
  searchNotes,
  getNoteSummary,
  getSingleNote,
  createSingleNote,
  updateSingleNote,
  deleteSingleNote,
};
