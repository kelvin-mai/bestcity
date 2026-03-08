import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSpinner } from 'react-icons/fa';
import { FiArrowLeft } from 'react-icons/fi';

import { deleteNote, getNoteById, updateNote } from '../api/notes';
import NoteForm from '../components/notes/Form';
import NoteDisplay from '../components/notes/Display';

function Note() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState({});
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    getNoteById(id).then((data) => {
      setNote(data.note);
      setLoading(false);
    });
  }, []);

  const handleSubmit = async (value) => {
    setPending(true);
    const { note } = await updateNote(value);
    setNote(note);
    setPending(false);
  };

  const handleDelete = async () => {
    setPending(true);
    if (note.id) {
      await deleteNote(note.id);
      navigate('/notes');
    }
  };

  return (
    <div className='min-h-screen bg-secondary-50 py-16'>
      <div className='container space-y-4'>
        <Link
          to='/notes'
          className='inline-flex items-center  mb-6 hover:text-primary-500'
        >
          <FiArrowLeft className='mr-2' />
          Back to Notes
        </Link>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          {!loading ? (
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewPort={{ once: true }}
              className='bg-white rounded-lg shadow-md overflow-hidden'
            >
              <NoteDisplay note={note} />
            </motion.article>
          ) : (
            <FaSpinner className='text-4xl animate-spin mx-auto' />
          )}

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewPort={{ once: true }}
            transition={{ delay: 0.1 }}
            className='bg-white rounded-lg shadow-md overflow-hidden'
          >
            <div className='p-6'>
              <NoteForm
                value={note}
                disabled={pending || loading}
                onSubmit={handleSubmit}
                buttonText='Edit'
              />
            </div>
          </motion.article>
        </div>
        <button
          className='btn-secondary disabled:opacity-70 disabled:cursor-wait'
          disabled={pending || loading}
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Note;
