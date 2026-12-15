import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateId } from '../utils/helpers';

const DAYS_ORDER = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

export default function Timetable() {
  const { timetable, setTimetable } = useApp();
  const [day, setDay] = useState('Monday');
  const [subject, setSubject] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!subject || !start || !end) return;
    setTimetable([...timetable, { id: generateId(), day, subject, start, end }]);
    setSubject(''); setStart(''); setEnd('');
  }

  function deleteSlot(id) {
    setTimetable(timetable.filter(t => t.id !== id));
  }

  return (
    <div>
      <div className="panel">
        <h3>Add Study Session</h3>
        <form className="form-row" onSubmit={handleSubmit}>
          <select value={day} onChange={e => setDay(e.target.value)}>
            {DAYS_ORDER.map(d => <option key={d}>{d}</option>)}
          </select>
          <input type="text" placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} required />
          <input type="time" value={start} onChange={e => setStart(e.target.value)} required />
          <input type="time" value={end} onChange={e => setEnd(e.target.value)} required />
          <button type="submit" className="btn-primary">+ Add Slot</button>
        </form>
      </div>

      <div className="timetable-grid mt">
        {DAYS_ORDER.map(d => {
          const daySlots = timetable.filter(t => t.day === d).sort((a, b) => a.start.localeCompare(b.start));
          return (
            <div className="tt-day-col" key={d}>
              <h4>{d}</h4>
              {daySlots.length === 0 && <p className="muted small">No sessions</p>}
              {daySlots.map(slot => (
                <div className="tt-slot" key={slot.id}>
                  <span>{slot.subject}<br /><small>{slot.start} - {slot.end}</small></span>
                  <button onClick={() => deleteSlot(slot.id)}>✕</button>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}