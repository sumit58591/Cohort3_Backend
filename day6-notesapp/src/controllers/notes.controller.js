const NotesModel = require("../models/notes.model");

// For creating new data
const createNotesController = async (req, res) => {
    try {
            let body = req.body;
            let { title, description } = body;
            let newNote = await NotesModel.create({
                title,
                description
            });

            return res.status(201).json({
                message: "Note created successfully",
                data: newNote
        });
    } catch(error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

// For get all data
const getAllNotesController = async (req, res) => {
    try {
        const allNotes = await NotesModel.find();
        res.status(200).json({
            message: "All notes fetched",
            data: allNotes
        });
    } catch(error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

// For get single data
const getSingleNoteController = async (req, res) => {
    try {
        let noteId = req.params.id;
        let note = await NotesModel.findById(noteId);
        res.status(200).json({
            message: "Note fetched successfully",
            data: note
        });
    } catch(error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

// For put
const updateNotesController = async(req, res) => {
    try {
        let noteId = req.params.id;
        let body = req.body;
        let updatedNote = await NotesModel.findByIdAndUpdate(noteId, body, {new: true});

        return res.status(200).json({
            message: "Note updated successfully",
            data: updatedNote
        })
    } catch(error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

// For patch
const singleEntityUpdateController = async(req, res) => {
    try {
        let noteId = req.params.id;
        let body = req.body;

        let updatedNote = NotesModel.findByIdAndUpdate(noteId, body, {new:true});

        return res.status(200).json({
            message: "Note updated successfully",
            data: updatedNote
        });
    } catch(error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

const deleteNoteController = async(req, res) => {
    try {
        let noteId = req.params.id;
        await NotesModel.findByIdAndDelete(noteId);
        return res.status(200).json({
            message: "Note deleted",
    
        })
    } catch(error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = { createNotesController, getAllNotesController, getSingleNoteController, updateNotesController, deleteNoteController, singleEntityUpdateController }; 