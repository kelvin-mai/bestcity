const API_ROUTE = 'http://localhost:4000/api/v1';

const getAllNotes = async () => {
  const response = await fetch(`${API_ROUTE}/notes`);
  return await response.json();
};

const getNoteById = async (id) => {
  const response = await fetch(`${API_ROUTE}/notes/${id}`);
  return await response.json();
};

const createNote = async ({ title, content }) => {
  const response = await fetch(`${API_ROUTE}/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content }),
  });
  return await response.json();
};

const updateNote = async ({ id, title, content }) => {
  const response = await fetch(`${API_ROUTE}/notes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content }),
  });
  return await response.json();
};

const deleteNote = async (id) => {
  const response = await fetch(`${API_ROUTE}/notes/${id}`, {
    method: 'DELETE',
  });
  return await response.json();
};

export { getAllNotes, getNoteById, createNote, updateNote, deleteNote };
