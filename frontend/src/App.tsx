import { useState } from 'react';
import NoteForm from './components/noteForm';
import NoteList from './components/noteList';

function App() {
  const [reload, setReload] = useState(false);

  return (
    <div className="container py-4">
      <h1 className="mb-4">Notas</h1>
      <NoteForm onNoteCreated={() => setReload(!reload)} />
      <NoteList key={reload ? 1 : 0} />
    </div>
  );
}

export default App;
