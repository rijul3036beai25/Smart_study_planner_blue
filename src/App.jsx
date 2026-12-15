import { useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import Planner from './components/Planner';
import Timetable from './components/Timetable';
import Notes from './components/Notes';
import Quiz from './components/Quiz';
import Goals from './components/Goals';
import CalendarView from './components/CalendarView';
import Stats from './components/Stats';
import AuthPage from './components/AuthPage';
import { Assignments, AttendanceTracker, ExamCountdown, Flashcards, GlobalSearch, NotificationCenter, PomodoroTimer, ProfileSettings, exportStudyData } from './components/ExtraFeatures';
import { useApp } from './context/AppContext';

const TITLES = { dashboard:'Dashboard overview', planner:'Study planner', timetable:'Weekly timetable', notes:'Notes manager', quiz:'Knowledge quiz', goals:'Goal tracker', calendar:'Calendar & deadlines', stats:'Study statistics', pomodoro:'Focus timer', assignments:'Assignment tracker', attendance:'Attendance tracker', flashcards:'Flashcards & revision', exams:'Exam countdown', notifications:'Notification center', settings:'Profile & settings', search:'Search results' };

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [search, setSearch] = useState('');
  const { auth, setAuth, profile, tasks, assignments, attendance, exams, studySessions } = useApp();
  const exportData = () => exportStudyData({ tasks, assignments, attendance, exams, studySessions });
  const content = useMemo(() => {
    switch(activeTab) {
      case 'dashboard': return <Dashboard setActiveTab={setActiveTab} />;
      case 'planner': return <Planner />;
      case 'timetable': return <Timetable />;
      case 'notes': return <Notes />;
      case 'quiz': return <Quiz />;
      case 'goals': return <Goals />;
      case 'calendar': return <CalendarView />;
      case 'stats': return <Stats />;
      case 'pomodoro': return <PomodoroTimer />;
      case 'assignments': return <Assignments />;
      case 'attendance': return <AttendanceTracker />;
      case 'flashcards': return <Flashcards />;
      case 'exams': return <ExamCountdown />;
      case 'notifications': return <NotificationCenter />;
      case 'settings': return <ProfileSettings onExport={exportData} />;
      case 'search': return <GlobalSearch query={search} setActiveTab={setActiveTab} />;
      default: return <Dashboard setActiveTab={setActiveTab} />;
    }
  }, [activeTab, search, tasks, assignments, attendance, exams, studySessions]);

  if (!auth) return <AuthPage />;
  return <div className="app-shell"><Sidebar activeTab={activeTab} setActiveTab={setActiveTab} profile={profile} /><div className="main-content"><Topbar title={TITLES[activeTab]||'StudyFlow'} setActiveTab={setActiveTab} search={search} setSearch={setSearch} onLogout={()=>{setAuth(null);setActiveTab('dashboard');}}/><main className="page-content">{content}<footer className="page-footer"><span>© {new Date().getFullYear()} StudyFlow</span><span>Built for better learning habits</span></footer></main></div></div>;
}
