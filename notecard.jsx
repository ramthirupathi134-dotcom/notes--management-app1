
import { Link } from 'react-router-dom';

function NoteCard({ note, deleteNote }) {
  return (
    <div className="note-card">

      <h3>{note.title}</h3>

      <p>{note.content}</p>

      <small>
        {new Date(note.id).toLocaleDateString()}
      </small>

      <div className="card-buttons">

        <Link
          to={`/edit/${note.id}`}
          className="edit-btn"
        >
          Edit
        </Link>

        <button
          className="delete-btn"
          onClick={() => {
            if (window.confirm('Delete this note?')) {
              deleteNote(note.id);
            }
          }}
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default NoteCard;
