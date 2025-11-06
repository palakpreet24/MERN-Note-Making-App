import express from 'express';
import { creataANote, getAllNotes, updateNote, deleteNote,getANotebyId} from '../controllers/notesControllers.js';
 
const router = express.Router();

router.get("/",getAllNotes);//getallnotes is a function to save space
router.get("/:id",getANotebyId);
router.post("/",creataANote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;