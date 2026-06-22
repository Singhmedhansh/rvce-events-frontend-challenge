import { useState, useEffect } from 'react';
import EventCard from '../components/EventCard';
import { useBookmarks } from '../utils';

function Bookmarks({ events }) {
  const { getBookmarks } = useBookmarks();
  const [bookmarkedEvents, setBookmarkedEvents] = useState([]);

  useEffect(() => {
    const ids = getBookmarks();
    const saved = events.filter(e => ids.includes(e.id));
    setBookmarkedEvents(saved);
  }, [events]);

  return (
    <div>
      <div className="page-header">
        <h1 className="text-gradient">Your Bookmarks</h1>
        <p style={{ marginTop: '0.5rem', fontSize: '1.125rem' }}>Keep track of events you don't want to miss.</p>
      </div>

      {bookmarkedEvents.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
          <h3>No bookmarked events yet</h3>
          <p style={{ marginTop: '1rem' }}>Browse the feed and save events to see them here.</p>
        </div>
      ) : (
        <div className="event-grid">
          {bookmarkedEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Bookmarks;
