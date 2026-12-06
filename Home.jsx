
import { useState } from 'react';
import NoteCard from '../components/NoteCard';

function Home({ notes, deleteNote }) {

  const [search, setSearch] = useState('');

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="container">

      <h1>My Notes</h1>

      <p className="subtitle">
        Create and manage your personal notes.
      </p>

      <input
        className="search-box"
        type="text"
        placeholder="Search your notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="notes-grid">

        {filteredNotes.length > 0 ? (

          filteredNotes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              deleteNote={deleteNote}
            />
          ))

        ) : (

          <p className="empty-message">
            {notes.length === 0
              ? 'No notes yet. Create your first note!'
              : 'No matching notes found.'}
          </p>

        )}

      </div>

    </main>
  );
}

export default Home;
