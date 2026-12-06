
import { useNavigate, useParams } from 'react-router-dom';
import NoteForm from '../components/NoteForm';

function EditNote({ notes, updateNote }) {

  const { id } = useParams();
  const navigate = useNavigate();

  const note = notes.find(
    item => item.id === Number(id)
  );

  if (!note) {
    return (
      <main className="form-container">
        <h2>Note not found!</h2>
        <button onClick={() => navigate('/')}>
          Go Home
        </button>
      </main>
    );
  }

  const handleUpdate = (updatedNote) => {
    updateNote(id, updatedNote);
    navigate('/');
  };

  return (
    <main className="form-container">

      <h1>Edit Note</h1>

      <NoteForm
        initialNote={note}
        onSave={handleUpdate}
        buttonText="Update Note"
      />

    </main>
  );
}

export default EditNote;
