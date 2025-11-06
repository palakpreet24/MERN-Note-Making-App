import Note from '../models/Note.js';

export async function getAllNotes(req, res)  {
    try {
        //logic to get all notes from database
        const notes = await Note.find().sort({ createdAt: -1 }); // Sort by newest first
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: "Error fetching notes" });
    }
}

export async function getANotebyId(req, res)  {
    try {
        const note = await Note.findById(req.params.id);  
        if(!note) return res.status(404).json({message: "Note not found"});
        res.status(200).json(note);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching note" }); 
    }  
}   

export async function creataANote(req, res)  {
   try {
    const { title, content } = req.body;
    const newNote = new Note({ title, content });
    const savedNote = await newNote.save();
    res.status(201).json({message: "Note created successfully", note: savedNote});
   } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating note" }); 
   }
}

export async function updateNote(req, res)  {
    try {
        const {title, content} = req.body;
        const updatedNote=await Note.findByIdAndUpdate(req.params.id, {title, content});
        if(!updateNote) return res.status(404).json({message: "Note not found"});
        res.status(200).json({updatedNote, message: "Note updated successfully"});
    } catch (error) {
        console.error(error);
    res.status(500).json({ message: "Error updating note" }); 
    }
}

export async function deleteNote(req, res)  {
   try {
     const deletedNote=await Note.findByIdAndDelete(req.params.id);
     if(!deletedNote) return res.status(404).json({message: "Note not found"});
     res.status(200).json({ message: "Note deleted successfully" });
   } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error deleting note" }); 
   }
}

