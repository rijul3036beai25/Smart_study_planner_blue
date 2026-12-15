import { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { daysUntil } from '../utils/helpers';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('ssp_theme', 'light');
  const [tasks, setTasks] = useLocalStorage('ssp_tasks', []);
  const [timetable, setTimetable] = useLocalStorage('ssp_timetable', []);
  const [notes, setNotes] = useLocalStorage('ssp_notes', []);
  const [goals, setGoals] = useLocalStorage('ssp_goals', []);
  const [attendance, setAttendance] = useLocalStorage('ssp_attendance', []);
  const [flashcards, setFlashcards] = useLocalStorage('ssp_flashcards', []);
  const [assignments, setAssignments] = useLocalStorage('ssp_assignments', []);
  const [exams, setExams] = useLocalStorage('ssp_exams', []);
  const [studySessions, setStudySessions] = useLocalStorage('ssp_study_sessions', []);
  const [profile, setProfile] = useLocalStorage('ssp_profile', { name: 'Student', email: '', targetHours: 12, attendanceTarget: 75 });
  const [auth, setAuth] = useLocalStorage('ssp_auth', null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const overdueTasks = tasks.filter(t => !t.completed && daysUntil(t.deadline) < 0);
  const dueSoonTasks = tasks.filter(t => !t.completed && daysUntil(t.deadline) >= 0 && daysUntil(t.deadline) <= 1);
  const notifications = [
    ...overdueTasks.map(t => ({ id: `task-${t.id}`, title: `Overdue: ${t.subject}`, detail: `Deadline was ${t.deadline}`, type: 'danger' })),
    ...dueSoonTasks.map(t => ({ id: `soon-${t.id}`, title: `Due soon: ${t.subject}`, detail: `Deadline: ${t.deadline}`, type: 'warning' })),
    ...assignments.filter(a => !a.completed && daysUntil(a.deadline) <= 2 && daysUntil(a.deadline) >= 0).map(a => ({ id: `assignment-${a.id}`, title: `Assignment due: ${a.title}`, detail: `Deadline: ${a.deadline}`, type: 'warning' })),
    ...exams.filter(e => daysUntil(e.date) >= 0 && daysUntil(e.date) <= 7).map(e => ({ id: `exam-${e.id}`, title: `Upcoming exam: ${e.subject}`, detail: `Exam date: ${e.date}`, type: 'info' })),
  ];

  const value = {
    theme, setTheme, tasks, setTasks, timetable, setTimetable, notes, setNotes, goals, setGoals,
    attendance, setAttendance, flashcards, setFlashcards, assignments, setAssignments,
    exams, setExams, studySessions, setStudySessions, profile, setProfile, auth, setAuth,
    overdueTasks, dueSoonTasks, notifications,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
