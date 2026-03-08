import { useEffect, useState } from 'react';

function NoteForm({ value, disabled, onSubmit, buttonText }) {
  const [note, setNote] = useState(value);
  useEffect(() => {
    setNote(value);
  }, [value]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(note);
  };

  return (
    <form className='space-y-2' onSubmit={handleSubmit}>
      <div>
        <label htmlFor='title'>Title</label>
        <input
          id='title'
          className='w-full border rounded-lg px-2'
          value={note.title}
          onChange={(e) => setNote({ ...note, title: e.target.value })}
        />
      </div>
      <div>
        <label htmlFor='content'>Content</label>
        <textarea
          id='content'
          className='w-full border rounded-lg px-2'
          value={note.content}
          onChange={(e) => setNote({ ...note, content: e.target.value })}
        />
      </div>
      <button
        type='submit'
        className='btn disabled:opacity-70 disabled:cursor-wait'
        disabled={disabled}
      >
        {buttonText}
      </button>
    </form>
  );
}

export default NoteForm;
