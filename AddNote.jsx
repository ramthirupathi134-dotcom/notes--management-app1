
import { useNavigate } from 'react-router-dom';
import NoteForm from '../components/NoteForm';

function AddNote({ addNote }) {

  const navigate = useNavigate();

  const handleSave = (note) => {
    addNote(note);
    navigate('/');
  };

  return (
    <main className="form-container">

      <h1>Create New Note</h1>

      <NoteForm
        onSave={handleSave}
        buttonText="Save Note"
      />

    </main>
  );
}

export default AddNote;
