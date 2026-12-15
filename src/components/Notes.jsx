import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateId } from '../utils/helpers';

export default function Notes() {
  const { notes, setNotes } = useApp();
  const [subject, setSubject] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [search, setSearch] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!subject || !title || !content) return;
    setNotes([...notes, { id: generateId(), subject, title, content, updatedAt: new Date().toISOString() }]);
    setSubject(''); setTitle(''); setContent('');
  }

  function deleteNote(id) {
    if (confirm('Delete this note?')) setNotes(notes.filter(n => n.id !== id));
  }

  function editNote(id) {
    const note = notes.find(n => n.id === id);
    const newTitle = prompt('Edit title:', note.title);
    const newContent = prompt('Edit content:', note.content);
    setNotes(notes.map(n => n.id === id
      ? { ...n, title: newTitle || n.title, content: newContent || n.content, updatedAt: new Date().toISOString() }
      : n));
  }

  const filtered = notes
    .filter(n =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.subject.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

  return (
    <div>
      <div className="panel">
        <h3>Create Note</h3>
        <form className="form-col" onSubmit={handleSubmit}>
          <div className="form-row">
            <input type="text" placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} required />
            <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
          </div>
          <textarea placeholder="Write your note here..." rows="4" value={content} onChange={e => setContent(e.target.value)} required />
          <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>Save Note</button>
        </form>
      </div>

      <div className="mt">
        <input className="search-input" type="text" placeholder="🔍 Search notes by title, subject or content..."
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="notes-grid mt">
        {filtered.length === 0 && <p className="empty-state">No notes found.</p>}
        {filtered.map(note => (
          <div className="note-card" key={note.id}>
            <span className="note-subject-tag">{note.subject}</span>
            <h4>{note.title}</h4>
            <p className="note-content">{note.content}</p>
            <div className="note-actions">
              <button onClick={() => editNote(note.id)}>✏️ Edit</button>
              <button onClick={() => deleteNote(note.id)}>🗑️ Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}