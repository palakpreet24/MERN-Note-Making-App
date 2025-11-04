export function getAllNotes(req, res)  {
    res.status(200).send("You fetched notes" );
}

export function creataANote(req, res)  {
    res.status(201).json({ message: "Note created successfully" });
}

export function updateNote(req, res)  {
    res.status(200).json({ message: "Note updated successfully" });
}

export function deleteNote(req, res)  {
    res.status(200).json({ message: "Note deleted successfully" });
}

