import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import EventCard from '../components/EventCard';

const ITEMS_PER_PAGE = 30;

function EventFeed({ events }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const filteredEvents = useMemo(() => {
    if (!searchQuery.trim()) return events;
    const lowerQ = searchQuery.toLowerCase();
    return events.filter(e => {
      return (
        (e.title && e.title.toLowerCase().includes(lowerQ)) ||
        (e.host_club && e.host_club.toLowerCase().includes(lowerQ)) ||
        (Array.isArray(e.tags) && e.tags.some(t => t.toLowerCase().includes(lowerQ)))
      );
    });
  }, [events, searchQuery]);

  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);
  const currentEvents = filteredEvents.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setPage(1);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="text-gradient">Discover Campus Events</h1>
        <p style={{ marginTop: '0.5rem', fontSize: '1.125rem' }}>Find workshops, seminars, and clubs at RVCE.</p>
      </div>

      <div className="search-bar">
        <Search size={20} className="text-muted" />
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search by title, club, or tags..." 
          value={searchQuery}
          onChange={handleSearch}
        />
      </div>

      <div className="event-grid">
        {currentEvents.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
          <h3>No events found matching "{searchQuery}"</h3>
        </div>
      )}

      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem', marginBottom: '4rem', alignItems: 'center' }}>
          <button 
            className="btn btn-secondary" 
            disabled={page === 1}
            onClick={() => setPage(p => Math.max(1, p - 1))}
          >
            Previous
          </button>
          <span>Page {page} of {totalPages}</span>
          <button 
            className="btn btn-secondary" 
            disabled={page === totalPages}
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default EventFeed;
