const express = require('express');
const { createNotesController, getAllNotesController, getSingleNoteController, updateNotesController, deleteNoteController, singleEntityUpdateController } = require('../controllers/notes.controller');

const router = express.Router();

// Read
router.get('/allNotes', getAllNotesController)

// Create 
router.post('/create', createNotesController);

// Read one
router.get('/:id', getSingleNoteController);

// Update - Put
router.put('/:id', updateNotesController)

// Update - Patch 
router.patch('/:id', singleEntityUpdateController);

// Delete
router.delete('/:id/single', deleteNoteController)

module.exports = router;