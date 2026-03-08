function NoteDisplay({ note: { title, content, createdAt } }) {
  return (
    <div className='p-6'>
      <h2 className='text-xl font-semibold mb-3 hover:text-primary-600 transition-colors'>
        {title}
      </h2>
      <p className='text-secondary-600 mb-4'>{content}</p>
      <div className='flex items-center text-sm text-secondary-500'>
        {new Date(createdAt).toLocaleString()}
      </div>
    </div>
  );
}

export default NoteDisplay;
