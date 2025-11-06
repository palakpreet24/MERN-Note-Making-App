import mongoose from "mongoose";

//1 - create a schema
//2 - create a model

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    }
}, { timestamps: true });//to automatically create createdAt and updatedAt fields

const Note = mongoose.model("Note", noteSchema);//model name is Note and schema is noteSchema every note is based on noteSchema
export default Note;