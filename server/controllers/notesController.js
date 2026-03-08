const { v4: uuidv4 } = require('uuid');
const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');

let notes = [
  {
    id: uuidv4(),
    title: 'First note',
    content: 'Some content for the first note',
    createdAt: new Date(),
  },
  {
    id: uuidv4(),
    title: 'Second note',
    content: 'Some content for the second note',
    createdAt: new Date(),
  },
];

exports.createNote = asyncErrorHandler((req, res) => {
  const { title, content } = req.body;
  const note = { id: uuidv4(), title, content, createdAt: new Date() };
  notes.push(note);
  res.status(201).json({ success: true, note });
});

exports.getAllNotes = asyncErrorHandler((_, res) => {
  res.status(200).json({ success: true, notes });
});

exports.getNoteById = asyncErrorHandler((req, res) => {
  const note = notes.find((n) => n.id === req.params.id);
  if (!note) {
    return res
      .status(404)
      .json({ success: false, message: 'Resource not found' });
  }
  res.status(200).json({ success: true, note });
});

exports.updateNote = asyncErrorHandler((req, res) => {
  const id = req.params.id;
  const note = notes.find((n) => n.id === req.params.id);
  const { title, content } = req.body;
  const updated = { ...note, title, content };
  if (!note) {
    return res
      .status(404)
      .json({ success: false, message: 'Resource not found' });
  }
  notes = notes.map((n) => (n.id === id ? updated : n));
  res.status(200).json({ success: true, note: updated });
});

exports.deleteNote = asyncErrorHandler((req, res) => {
  const id = req.params.id;
  const note = notes.find((n) => n.id === req.params.id);
  if (!note) {
    return res
      .status(404)
      .json({ success: false, message: 'Resource not found' });
  }
  notes = notes.filter((n) => n.id !== id);
  res.status(200).json({ success: true, message: 'Resource deleted' });
});
