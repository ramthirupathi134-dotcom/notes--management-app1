
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddNote from './pages/AddNote';
import EditNote from './pages/EditNote';

function App() {

  // Load notes from Local Storage
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('myNotes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  // Save notes whenever they change
  useEffect(() => {
    localStorage.setItem('myNotes', JSON.stringify(notes));
  }, [notes]);

  // Add new note
  const addNote = (note) => {
    const newNote = {
      ...note,
      id: Date.now()
    };

    setNotes(previous => [newNote, ...previous]);
  };

  // Update existing note
  const updateNote = (id, updatedNote) => {
    setNotes(previous =>
      previous.map(note =>
        note.id === Number(id)
          ? { ...note, ...updatedNote }
          : note
      )
    );
  };

  // Delete note
  const deleteNote = (id) => {
    setNotes(previous =>
      previous.filter(note => note.id !== id)
    );
  };

  return (
    <div>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              notes={notes}
              deleteNote={deleteNote}
            />
          }
        />

        <Route
          path="/add"
          element={<AddNote addNote={addNote} />}
        />

        <Route
          path="/edit/:id"
          element={
            <EditNote
              notes={notes}
              updateNote={updateNote}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
