import { useApp } from '../context/AppContext';

export default function Stats() {
  const { tasks, studySessions, assignments, goals, profile } = useApp();
  const completedTasks = tasks.filter(t => t.completed);
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const weekStart = new Date(now); weekStart.setDate(now.getDate() - 6); weekStart.setHours(0,0,0,0);
  const recentSessions = studySessions.filter(s => new Date(`${s.date}T00:00:00`) >= weekStart);
  const minutesStudied = recentSessions.reduce((sum, s) => sum + Number(s.minutes || 0), 0);
  const subjectCounts = {};
  tasks.forEach(t => { subjectCounts[t.subject] = (subjectCounts[t.subject] || 0) + 1; });
  const maxCount = Math.max(1, ...Object.values(subjectCounts));
  const topSubject = Object.entries(subjectCounts).sort((a, b) => b[1] - a[1])[0];
  const last7Days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d; });
  const dayLabels = last7Days.map(d => d.toLocaleDateString('en-US', { weekday: 'short' }));
  const dayMinutes = last7Days.map(d => { const date = d.toISOString().slice(0,10); return studySessions.filter(s => s.date === date).reduce((sum,s)=>sum+Number(s.minutes||0),0); });
  const maxDayMinutes = Math.max(25, ...dayMinutes);
  const weeklyGoal = Math.max(1, Number(profile.targetHours || 12) * 60);
  const goalPct = Math.min(100, Math.round(minutesStudied / weeklyGoal * 100));
  const streakDates = new Set(studySessions.map(s => s.date));
  let streak = 0; const cursor = new Date();
  while (streakDates.has(cursor.toISOString().slice(0,10))) { streak += 1; cursor.setDate(cursor.getDate()-1); }
  if (!streakDates.has(today)) { const yesterday = new Date(); yesterday.setDate(yesterday.getDate()-1); if (streakDates.has(yesterday.toISOString().slice(0,10))) { cursor.setTime(yesterday.getTime()); while(streakDates.has(cursor.toISOString().slice(0,10))){streak+=1;cursor.setDate(cursor.getDate()-1);} } }

  return <div className="feature-page"><div className="section-heading"><div><span className="eyebrow">YOUR PROGRESS</span><h2>Study statistics</h2><p>A snapshot of your recent focus, tasks, and learning habits.</p></div></div><div className="stat-grid"><div className="stat-card grad-1"><div className="stat-icon">◷</div><div><span className="stat-value">{Math.floor(minutesStudied/60)}h {minutesStudied%60}m</span><p className="stat-label">Actual focus time · 7 days</p></div></div><div className="stat-card grad-2"><div className="stat-icon">✓</div><div><span className="stat-value">{completedTasks.length}</span><p className="stat-label">Tasks completed</p></div></div><div className="stat-card grad-3"><div className="stat-icon">↗</div><div><span className="stat-value">{topSubject ? topSubject[0] : '—'}</span><p className="stat-label">Most active task subject</p></div></div><div className="stat-card grad-4"><div className="stat-icon">♨</div><div><span className="stat-value">{streak} day{streak===1?'':'s'}</span><p className="stat-label">Current study streak</p></div></div></div>
    <div className="grid-2col"><div className="panel"><div className="panel-header"><h3>Weekly focus time</h3><span className="muted">{goalPct}% of goal</span></div><div className="progress-bar big"><div className="progress-fill" style={{width:`${goalPct}%`}}/></div><p className="muted">{(minutesStudied/60).toFixed(1)} of {profile.targetHours||12} weekly hours</p><div className="week-chart">{dayMinutes.map((minutes,idx)=><div className="week-bar-col" key={idx}><div className="week-bar-track"><div className="week-bar-fill" style={{height:`${Math.max(minutes?4:0,minutes/maxDayMinutes*100)}%`}} title={`${minutes} minutes`}/></div><span className="week-bar-label">{dayLabels[idx]}</span><small className="muted">{minutes}m</small></div>)}</div></div><div className="panel"><h3>Task completion</h3><div className="analytics-number">{tasks.length?Math.round(completedTasks.length/tasks.length*100):0}%</div><div className="progress-bar big"><div className="progress-fill" style={{width:`${tasks.length?completedTasks.length/tasks.length*100:0}%`}}/></div><p className="muted">{completedTasks.length} of {tasks.length} tasks completed</p><div className="mini-stat-row"><div><strong>{assignments.filter(a=>!a.completed).length}</strong><span>Open assignments</span></div><div><strong>{goals.filter(g=>g.achieved).length}/{goals.length}</strong><span>Goals achieved</span></div></div></div></div>
    <div className="panel"><h3>Tasks by subject</h3><div className="bar-chart">{Object.keys(subjectCounts).length===0&&<p className="empty-state">Add tasks to see subject breakdown.</p>}{Object.entries(subjectCounts).map(([subject,count])=><div className="bar-row" key={subject}><span className="label">{subject}</span><div className="bar-track"><div className="bar-fill" style={{width:`${count/maxCount*100}%`}}/></div><span className="count">{count}</span></div>)}</div></div>
  </div>;
}
