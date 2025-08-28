const API_URL = 'http://localhost:4000/api/notes';

export interface Note {
  id?: number;
  title: string;
  content: string;
}

export async function getNotes(): Promise<Note[]> {
  const res = await fetch(API_URL);
  return res.json();
}

export async function createNote(note: Note): Promise<void> {
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(note)
  });
}

export async function deleteNote(id: number): Promise<void> {
  await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
}
