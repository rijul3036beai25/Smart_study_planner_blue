import { useApp } from '../context/AppContext';
import { formatDate } from '../utils/helpers';

export default function Dashboard({ setActiveTab }) {
  const { tasks, goals } = useApp();

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  const subjectCounts = {};
  tasks.forEach(t => { subjectCounts[t.subject] = (subjectCounts[t.subject] || 0) + 1; });
  const maxCount = Math.max(1, ...Object.values(subjectCounts));

  const upcoming = tasks
    .filter(t => !t.completed)
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 5);

  const achievedGoals = goals.filter(g => g.achieved).length;

  return (
    <div>
      <div className="stat-grid">
        <div className="stat-card grad-1">
          <div className="stat-icon">📋</div>
          <div>
            <span className="stat-value">{total}</span>
            <p className="stat-label">Total Tasks</p>
          </div>
        </div>
        <div className="stat-card grad-2">
          <div className="stat-icon">✅</div>
          <div>
            <span className="stat-value">{completed}</span>
            <p className="stat-label">Completed</p>
          </div>
        </div>
        <div className="stat-card grad-3">
          <div className="stat-icon">⏳</div>
          <div>
            <span className="stat-value">{pending}</span>
            <p className="stat-label">Pending</p>
          </div>
        </div>
        <div className="stat-card grad-4">
          <div className="stat-icon">🎯</div>
          <div>
            <span className="stat-value">{achievedGoals}/{goals.length}</span>
            <p className="stat-label">Goals Achieved</p>
          </div>
        </div>
      </div>

      <div className="grid-2col">
        <div className="panel">
          <div className="panel-header">
            <h3>Overall Progress</h3>
            <span className="percent-badge">{percent}%</span>
          </div>
          <div className="progress-bar big">
            <div className="progress-fill" style={{ width: `${percent}%` }}></div>
          </div>
          <p className="muted">{completed} of {total} tasks completed</p>

          <h3 className="mt">Tasks by Subject</h3>
          <div className="bar-chart">
            {Object.keys(subjectCounts).length === 0 && <p className="muted">No data yet. Add a task to see stats.</p>}
            {Object.entries(subjectCounts).map(([subject, count]) => (
              <div className="bar-row" key={subject}>
                <span className="label">{subject}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(count / maxCount) * 100}%` }}></div>
                </div>
                <span className="count">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3>Upcoming Deadlines</h3>
            <button className="link-btn" onClick={() => setActiveTab('planner')}>View all →</button>
          </div>
          <ul className="clean-list">
            {upcoming.length === 0 && <li className="empty-state">🎉 Nothing due soon!</li>}
            {upcoming.map(t => (
              <li key={t.id} className="deadline-item">
                <span className={`dot priority-${t.priority}`}></span>
                <div>
                  <strong>{t.subject}</strong>
                  <p className="muted small">{formatDate(t.deadline)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}