import { Link, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { useAuth } from './auth.jsx';
import { Navbar, Page, Spinner } from './ui.jsx';
import Home from './pages/Home.jsx';
import Auth from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Roadmap from './pages/Roadmap.jsx';
import Lesson from './pages/Lesson.jsx';
import Listening from './pages/Listening.jsx';
import Speaking from './pages/Speaking.jsx';
import Reading from './pages/Reading.jsx';
import Writing from './pages/Writing.jsx';
import { ExamList, ExamRun } from './pages/Exam.jsx';
import History from './pages/History.jsx';
import Profile from './pages/Profile.jsx';

function Protected() {
  const { user, loading } = useAuth();
  const loc = useLocation();
  if (loading) return <Page><Spinner /></Page>;
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return <Outlet />;
}

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1"><Outlet /></div>
      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-500 dark:border-ink-600">
        ENGLISH MASTER – Học tiếng Anh từ số 0 • 4 kỹ năng, 10/10 mới được học tiếp
      </footer>
    </div>
  );
}

function NotFound() {
  return (
    <Page>
      <div className="card mx-auto max-w-md text-center">
        <div className="text-5xl">🧭</div>
        <h1 className="mt-3 text-xl font-extrabold">Không tìm thấy trang</h1>
        <p className="mt-1 text-sm text-slate-500">Đường dẫn không tồn tại hoặc đã bị di chuyển.</p>
        <Link to="/" className="btn-primary mt-4">Về trang chủ</Link>
      </div>
    </Page>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
        <Route element={<Protected />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/lesson/:id" element={<Lesson />} />
          <Route path="/lesson/:id/listening" element={<Listening />} />
          <Route path="/lesson/:id/speaking" element={<Speaking />} />
          <Route path="/lesson/:id/reading" element={<Reading />} />
          <Route path="/lesson/:id/writing" element={<Writing />} />
          <Route path="/exam" element={<ExamList />} />
          <Route path="/exam/:level" element={<ExamRun />} />
          <Route path="/history" element={<History />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
