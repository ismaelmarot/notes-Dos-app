import { useState } from 'react';
import { createNote } from '../api/notesApi';

interface NoteFormProps {
  onNoteCreated: () => void;
}

export default function NoteForm({ onNoteCreated }: NoteFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    await createNote({ title, content });
    setTitle('');
    setContent('');
    onNoteCreated();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="mb-2">
        <input
          type="text"
          className="form-control"
          placeholder="Título"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
      </div>
      <div className="mb-2">
        <textarea
          className="form-control"
          placeholder="Contenido"
          value={content}
          onChange={e => setContent(e.target.value)}
        />
      </div>
      <button className="btn btn-primary">Agregar nota</button>
    </form>
  );
}
