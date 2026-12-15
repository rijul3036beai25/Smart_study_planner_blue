const NAV_GROUPS = [
  { title: 'OVERVIEW', items: [
    { id: 'dashboard', label: 'Dashboard', icon: '▦' },
    { id: 'planner', label: 'Study planner', icon: '✓' },
    { id: 'timetable', label: 'Timetable', icon: '▦' },
    { id: 'calendar', label: 'Calendar', icon: '▣' },
  ]},
  { title: 'STUDY TOOLS', items: [
    { id: 'pomodoro', label: 'Focus timer', icon: '◷' },
    { id: 'assignments', label: 'Assignments', icon: '▤' },
    { id: 'attendance', label: 'Attendance', icon: '◉' },
    { id: 'flashcards', label: 'Flashcards', icon: '▱' },
    { id: 'notes', label: 'Notes', icon: '▧' },
    { id: 'quiz', label: 'Quiz', icon: '?' },
    { id: 'goals', label: 'Goals', icon: '◎' },
    { id: 'exams', label: 'Exam countdown', icon: '◷' },
  ]},
  { title: 'YOUR PROGRESS', items: [
    { id: 'stats', label: 'Statistics', icon: '▥' },
    { id: 'notifications', label: 'Notifications', icon: '♧' },
  ]},
];

export default function Sidebar({ activeTab, setActiveTab, profile }) {
  return <aside className="sidebar"><div className="sidebar-brand"><span className="brand-icon">✦</span><span className="brand-text">StudyFlow<span className="brand-subtitle">STUDENT WORKSPACE</span></span></div><nav className="sidebar-nav">{NAV_GROUPS.map(group=><div className="nav-group" key={group.title}><p className="nav-group-title">{group.title}</p>{group.items.map(item=><button key={item.id} className={`nav-item ${activeTab===item.id?'active':''}`} onClick={()=>setActiveTab(item.id)}><span className="nav-icon">{item.icon}</span><span className="nav-label">{item.label}</span></button>)}</div>)}</nav><button className={`sidebar-profile ${activeTab==='settings'?'active':''}`} onClick={()=>setActiveTab('settings')}><span className="avatar">{(profile?.name||'S').slice(0,1).toUpperCase()}</span><span><strong>{profile?.name||'Student'}</strong><small>Profile & settings</small></span><span className="profile-dots">···</span></button><div className="sidebar-footer"><p>StudyFlow v2.0</p><p className="sidebar-sub">Small steps. Real progress.</p></div></aside>;
}
