const express = require('express');
const { createNotesController, getAllNotesController, getSingleNoteController, updateNotesController, deleteNoteController } = require('../controllers/notes.controller');

const router = express.Router();

// Read
router.get('/allNotes', getAllNotesController)

// Create 
router.post('/create', createNotesController);

// Read one
router.get('/:id', getSingleNoteController);

// Update
router.put('/:id', updateNotesController)

// Delete
router.delete('/:id', deleteNoteController)

module.exports = router;