import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateId } from '../utils/helpers';

export default function Goals() {
  const { goals, setGoals } = useApp();
  const [text, setText] = useState('');
  const [period, setPeriod] = useState('daily');

  function handleSubmit(e) {
    e.preventDefault();
    if (!text) return;
    setGoals([...goals, { id: generateId(), text, period, achieved: false, createdAt: new Date().toISOString() }]);
    setText('');
  }

  function toggleGoal(id) {
    setGoals(goals.map(g => g.id === id ? { ...g, achieved: !g.achieved } : g));
  }

  function deleteGoal(id) {
    if (confirm('Delete this goal?')) setGoals(goals.filter(g => g.id !== id));
  }

  const dailyGoals = goals.filter(g => g.period === 'daily');
  const weeklyGoals = goals.filter(g => g.period === 'weekly');
  const achievedCount = goals.filter(g => g.achieved).length;
  const percent = goals.length === 0 ? 0 : Math.round((achievedCount / goals.length) * 100);

  return (
    <div>
      <div className="panel">
        <h3>Set a New Goal</h3>
        <form className="form-row" onSubmit={handleSubmit}>
          <input
            type="text" placeholder="e.g. Study Chemistry for 2 hours"
            value={text} onChange={e => setText(e.target.value)} required
          />
          <select value={period} onChange={e => setPeriod(e.target.value)}>
            <option value="daily">Daily Goal</option>
            <option value="weekly">Weekly Goal</option>
          </select>
          <button type="submit" className="btn-primary">+ Add Goal</button>
        </form>
      </div>

      <div className="panel mt">
        <div className="panel-header">
          <h3>Goal Achievement</h3>
          <span className="percent-badge">{percent}%</span>
        </div>
        <div className="progress-bar big">
          <div className="progress-fill" style={{ width: `${percent}%` }}></div>
        </div>
        <p className="muted">{achievedCount} of {goals.length} goals achieved</p>
      </div>

      <div className="grid-2col mt">
        <div className="panel">
          <h3>📆 Daily Goals</h3>
          <ul className="task-list">
            {dailyGoals.length === 0 && <li className="empty-state">No daily goals set.</li>}
            {dailyGoals.map(goal => (
              <li key={goal.id} className={`task-item ${goal.achieved ? 'completed' : ''}`}>
                <div>{goal.text}</div>
                <div className="task-actions">
                  <button onClick={() => toggleGoal(goal.id)}>{goal.achieved ? '↩️' : '✅'}</button>
                  <button onClick={() => deleteGoal(goal.id)}>🗑️</button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h3>🗓️ Weekly Goals</h3>
          <ul className="task-list">
            {weeklyGoals.length === 0 && <li className="empty-state">No weekly goals set.</li>}
            {weeklyGoals.map(goal => (
              <li key={goal.id} className={`task-item ${goal.achieved ? 'completed' : ''}`}>
                <div>{goal.text}</div>
                <div className="task-actions">
                  <button onClick={() => toggleGoal(goal.id)}>{goal.achieved ? '↩️' : '✅'}</button>
                  <button onClick={() => deleteGoal(goal.id)}>🗑️</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}