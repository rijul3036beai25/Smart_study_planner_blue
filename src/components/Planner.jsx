import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateId, formatDate, daysUntil } from '../utils/helpers';

export default function Planner() {
  const { tasks, setTasks } = useApp();
  const [subject, setSubject] = useState('');
  const [priority, setPriority] = useState('medium');
  const [deadline, setDeadline] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterSubject, setFilterSubject] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!subject || !deadline) return;
    setTasks([...tasks, {
      id: generateId(), subject, priority, deadline,
      completed: false, createdAt: new Date().toISOString()
    }]);
    setSubject(''); setPriority('medium'); setDeadline('');
  }

  function toggleTask(id) {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  function deleteTask(id) {
    if (confirm('Delete this task?')) setTasks(tasks.filter(t => t.id !== id));
  }

  function editTask(id) {
    const task = tasks.find(t => t.id === id);
    const newSubject = prompt('Edit subject:', task.subject);
    const newDeadline = prompt('Edit deadline (YYYY-MM-DD):', task.deadline);
    setTasks(tasks.map(t => t.id === id
      ? { ...t, subject: newSubject || t.subject, deadline: newDeadline || t.deadline }
      : t));
  }

  const filtered = tasks
    .filter(t => {
      const statusMatch = filterStatus === 'all' ||
        (filterStatus === 'completed' && t.completed) ||
        (filterStatus === 'pending' && !t.completed);
      const subjectMatch = t.subject.toLowerCase().includes(filterSubject.toLowerCase());
      return statusMatch && subjectMatch;
    })
    .sort((a, b) => a.completed - b.completed || new Date(a.deadline) - new Date(b.deadline));

  return (
    <div>
      <div className="panel">
        <h3>Add New Task</h3>
        <form className="form-row" onSubmit={handleSubmit}>
          <input type="text" placeholder="Subject (e.g. Math)" value={subject}
            onChange={e => setSubject(e.target.value)} required />
          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} required />
          <button type="submit" className="btn-primary">+ Add Task</button>
        </form>
      </div>

      <div className="panel mt">
        <div className="filter-row">
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
          <input type="text" placeholder="🔍 Filter by subject..." value={filterSubject}
            onChange={e => setFilterSubject(e.target.value)} />
        </div>

        <ul className="task-list">
          {filtered.length === 0 && <li className="empty-state">No tasks found. Add one above!</li>}
          {filtered.map(task => {
            const daysLeft = daysUntil(task.deadline);
            const daysLabel = daysLeft < 0 ? `Overdue by ${Math.abs(daysLeft)}d`
              : daysLeft === 0 ? 'Due today' : `${daysLeft}d left`;
            const isUrgent = daysLeft <= 1 && !task.completed;

            return (
              <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <div className="task-main">
                  <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
                  <div>
                    <strong>{task.subject}</strong>
                    <p className={`muted small ${isUrgent ? 'urgent-text' : ''}`}>
                      📅 {formatDate(task.deadline)} · {daysLabel}
                    </p>
                  </div>
                </div>
                <div className="task-actions">
                  <button onClick={() => toggleTask(task.id)} title="Toggle complete">
                    {task.completed ? '↩️' : '✅'}
                  </button>
                  <button onClick={() => editTask(task.id)} title="Edit">✏️</button>
                  <button onClick={() => deleteTask(task.id)} title="Delete">🗑️</button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}