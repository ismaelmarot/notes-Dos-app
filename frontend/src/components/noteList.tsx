import { useEffect, useState } from 'react';
import { getNotes, deleteNote, Note } from '../api/notesApi';

export default function NoteList() {
  const [notes, setNotes] = useState<Note[]>([]);

  const loadNotes = async () => {
    const data = await getNotes();
    setNotes(data);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleDelete = async (id?: number) => {
    if (!id) return;
    await deleteNote(id);
    loadNotes();
  };

  return (
    <div>
      {notes.map(note => (
        <div key={note.id} className="card mb-2">
          <div className="card-body">
            <h5 className="card-title">{note.title}</h5>
            <p className="card-text">{note.content}</p>
            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(note.id)}>
              Borrar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
