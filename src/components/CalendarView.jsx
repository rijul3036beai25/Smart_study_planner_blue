import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatDate, todayISO } from '../utils/helpers';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarView() {
  const { tasks } = useApp();

  const [calDate, setCalDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  // Important dates and notes
  const [importantDates, setImportantDates] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('importantDates')) || {};
    } catch {
      return {};
    }
  });

  const [noteTitle, setNoteTitle] = useState('');
  const [noteText, setNoteText] = useState('');

  const year = calDate.getFullYear();
  const month = calDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = todayISO();

  // Save important dates whenever they change
  useEffect(() => {
    localStorage.setItem('importantDates', JSON.stringify(importantDates));
  }, [importantDates]);

  function changeMonth(offset) {
    setCalDate(new Date(year, month + offset, 1));
  }

  function buildDateStr(day) {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  function selectDate(dateStr) {
    setSelectedDate(dateStr);

    const saved = importantDates[dateStr];

    if (saved) {
      setNoteTitle(saved.title || '');
      setNoteText(saved.note || '');
    } else {
      setNoteTitle('');
      setNoteText('');
    }
  }

  function saveImportantDate() {
    if (!selectedDate) return;

    if (!noteTitle.trim() && !noteText.trim()) {
      alert('Please enter a title or note.');
      return;
    }

    setImportantDates(prev => ({
      ...prev,
      [selectedDate]: {
        title: noteTitle.trim() || 'Important Date',
        note: noteText.trim()
      }
    }));
  }

  function removeImportantDate() {
    if (!selectedDate) return;

    setImportantDates(prev => {
      const updated = { ...prev };
      delete updated[selectedDate];
      return updated;
    });

    setNoteTitle('');
    setNoteText('');
  }

  const cells = [];

  for (let i = 0; i < firstDay; i++) {
    cells.push(null);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d);
  }

  const dayTasks = selectedDate
    ? tasks.filter(t => t.deadline === selectedDate)
    : [];

  const selectedImportantDate = selectedDate
    ? importantDates[selectedDate]
    : null;

  return (
    <div>

      {/* CALENDAR */}
      <div className="panel">
        <div className="cal-header">
          <button
            className="icon-btn"
            onClick={() => changeMonth(-1)}
          >
            ◀
          </button>

          <h3>
            {MONTH_NAMES[month]} {year}
          </h3>

          <button
            className="icon-btn"
            onClick={() => changeMonth(1)}
          >
            ▶
          </button>
        </div>

        <div className="cal-grid">

          {WEEKDAYS.map(day => (
            <div key={day} className="cal-weekday">
              {day}
            </div>
          ))}

          {cells.map((day, idx) => {

            if (day === null) {
              return (
                <div
                  key={idx}
                  className="cal-cell empty"
                ></div>
              );
            }

            const dateStr = buildDateStr(day);

            const hasTask = tasks.some(
              t => t.deadline === dateStr
            );

            const isToday = dateStr === today;

            const isSelected = dateStr === selectedDate;

            const isImportant = Boolean(
              importantDates[dateStr]
            );

            return (
              <div
                key={idx}
                className={`
                  cal-cell
                  ${hasTask ? 'has-task' : ''}
                  ${isToday ? 'today' : ''}
                  ${isSelected ? 'selected' : ''}
                  ${isImportant ? 'important-date' : ''}
                `}
                onClick={() => selectDate(dateStr)}
              >
                {day}

                {isImportant && (
                  <span className="important-marker">
                    ★
                  </span>
                )}

              </div>
            );
          })}

        </div>
      </div>


      {/* SELECTED DATE */}
      <div className="panel mt">

        <h3>
          {selectedDate
            ? `Details for ${formatDate(selectedDate)}`
            : 'Select a date'}
        </h3>


        {!selectedDate && (
          <div className="empty-state">
            Click a date on the calendar to view tasks
            and add an important note.
          </div>
        )}


        {selectedDate && (
          <>

            {/* IMPORTANT DATE SECTION */}
            <div className="calendar-note-box">

              <h4>
                ⭐ Important Date
              </h4>

              <label>
                Title
              </label>

              <input
                type="text"
                placeholder="e.g. FEE Exam"
                value={noteTitle}
                onChange={e => setNoteTitle(e.target.value)}
              />

              <label>
                Note
              </label>

              <textarea
                placeholder="Add details about this important date..."
                value={noteText}
                onChange={e => setNoteText(e.target.value)}
                rows="4"
              />

              <div className="calendar-buttons">

                <button
                  className="primary-btn"
                  onClick={saveImportantDate}
                >
                  ⭐ Save Important Date
                </button>

                {selectedImportantDate && (
                  <button
                    className="danger-btn"
                    onClick={removeImportantDate}
                  >
                    Delete
                  </button>
                )}

              </div>

            </div>


            {/* TASKS */}
            <div className="calendar-tasks">

              <h4>
                Tasks on {formatDate(selectedDate)}
              </h4>

              <ul className="clean-list">

                {dayTasks.length === 0 && (
                  <li className="empty-state">
                    No tasks on this day.
                  </li>
                )}

                {dayTasks.map(t => (
                  <li
                    key={t.id}
                    className="deadline-item"
                  >

                    <span
                      className={`dot priority-${t.priority}`}
                    ></span>

                    <div>
                      <strong>{t.subject}</strong>

                      <p className="muted small">
                        {t.completed
                          ? '✅ Completed'
                          : '⏳ Pending'}
                        {' · '}
                        {t.priority} priority
                      </p>
                    </div>

                  </li>
                ))}

              </ul>

            </div>


            {/* SHOW SAVED NOTE */}
            {selectedImportantDate && (
              <div className="saved-calendar-note">

                <h4>
                  ⭐ {selectedImportantDate.title}
                </h4>

                {selectedImportantDate.note && (
                  <p>
                    {selectedImportantDate.note}
                  </p>
                )}

              </div>
            )}

          </>
        )}

      </div>

    </div>
  );
}