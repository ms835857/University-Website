import React from 'react';
import { BrowserRouter, HashRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { Navigation, Footer } from './components/Layout';
import { demo } from './directory';
import Home from './pages/Home';
import StudentsPage from './pages/Students';
import CoursesPage from './pages/Courses';
import './App.css';

function Welcome() {
  const navigate = useNavigate();
  return <Home onGetStarted={() => navigate('/courses')} />;
}

export default function App() {
  const Router = demo ? HashRouter : BrowserRouter;
  return (
    <Router>
      <div className="app">
        <Navigation />
        {demo && <aside className="demo-note">Read-only university demo · All records are fictional</aside>}
        <main>
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/students" element={<StudentsPage />} />
            <Route path="/courses" element={<CoursesPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
