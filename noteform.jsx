
import { useState } from 'react';

function NoteForm({ initialNote, onSave, buttonText }) {

  const [title, setTitle] = useState(
    initialNote?.title || ''
  );

  const [content, setContent] = useState(
    initialNote?.content || ''
  );

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert('Please enter title and content');
      return;
    }

    onSave({
      title: title.trim(),
      content: content.trim()
    });
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>

      <label>Note Title</label>

      <input
        type="text"
        placeholder="Enter note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <label>Note Content</label>

      <textarea
        placeholder="Write your note here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="7"
        required
      />

      <button type="submit" className="save-btn">
        {buttonText}
      </button>

    </form>
  );
}

export default NoteForm;
