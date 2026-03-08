import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSpinner } from 'react-icons/fa';

import { createNote, getAllNotes } from '../api/notes';
import NoteForm from '../components/notes/Form';
import NoteDisplay from '../components/notes/Display';

const initialNote = {
  title: '',
  content: '',
};

function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    getAllNotes().then((data) => {
      setNotes(data.notes);
      setLoading(false);
    });
  }, []);

  const handleSubmit = async (value) => {
    setPending(true);
    const { note } = await createNote(value);
    setNotes([...notes, note]);
    setPending(false);
  };

  return (
    <div className='min-h-screen bg-secondary-50 py-16'>
      <div className='container'>
        <div className='max-w-4xl mx-auto mb-12'>
          <div className='bg-white rounded-lg shadow-md p-6'>
            <NoteForm
              value={initialNote}
              disabled={loading || pending}
              onSubmit={handleSubmit}
              buttonText='Create'
            />
          </div>
        </div>

        {!loading ? (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {notes.map((note, i) => (
              <motion.article
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewPort={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className='bg-white rounded-lg shadow-md overflow-hidden'
              >
                <Link to={`/notes/${note.id}`}>
                  <NoteDisplay note={note} />
                </Link>
              </motion.article>
            ))}
          </div>
        ) : (
          <FaSpinner className='text-4xl animate-spin mx-auto' />
        )}
      </div>
    </div>
  );
}

export default Notes;
