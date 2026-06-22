import { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Compass, Bookmark, LayoutGrid } from 'lucide-react';
import { fetchEvents } from './api';
import EventFeed from './pages/EventFeed';
import EventDetail from './pages/EventDetail';
import Bookmarks from './pages/Bookmarks';

function Header() {
  const location = useLocation();
  
  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <Compass className="text-primary" />
          <span>RVCE <span className="text-gradient">Events</span></span>
        </Link>
        <nav className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            <LayoutGrid size={18} /> Feed
          </Link>
          <Link to="/bookmarks" className={`nav-link ${location.pathname === '/bookmarks' ? 'active' : ''}`}>
            <Bookmark size={18} /> Bookmarks
          </Link>
        </nav>
      </div>
    </header>
  );
}

function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEvents()
      .then(data => {
        setEvents(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p className="text-gradient" style={{ fontWeight: 600 }}>Loading Campus Events...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
        <h2 className="text-gradient" style={{ color: 'var(--danger)' }}>Error Loading Events</h2>
        <p>{error}</p>
        <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="app">
      <Header />
      <main className="container animate-fade-in">
        <Routes>
          <Route path="/" element={<EventFeed events={events} />} />
          <Route path="/event/:id" element={<EventDetail events={events} />} />
          <Route path="/bookmarks" element={<Bookmarks events={events} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
