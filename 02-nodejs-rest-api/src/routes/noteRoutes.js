const express = require("express");
const {
  getAllNotes,
  searchNotes,
  getNoteSummary,
  getSingleNote,
  createSingleNote,
  updateSingleNote,
  deleteSingleNote,
} = require("../controllers/noteController");

const router = express.Router();

// Each HTTP verb maps to one action, which is the heart of REST.
router.get("/", getAllNotes);
router.get("/search", searchNotes);
router.get("/stats", getNoteSummary);
router.get("/:noteId", getSingleNote);
router.post("/", createSingleNote);
router.put("/:noteId", updateSingleNote);
router.delete("/:noteId", deleteSingleNote);

module.exports = router;
