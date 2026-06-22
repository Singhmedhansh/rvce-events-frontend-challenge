import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, Ticket, Mail, Share2, Bookmark, ArrowLeft, Building, Layers } from 'lucide-react';
import { formatEventDate, useBookmarks } from '../utils';

function EventDetail({ events }) {
  const { id } = useParams();
  const event = events.find(e => e.id === id);
  const { getBookmarks, toggleBookmark } = useBookmarks();
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    setIsBookmarked(getBookmarks().includes(id));
  }, [id, getBookmarks]);

  if (!event) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 0' }}>
        <h2>Event Not Found</h2>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>Back to Feed</Link>
      </div>
    );
  }

  const handleBookmark = () => {
    toggleBookmark(id);
    setIsBookmarked(!isBookmarked);
  };

  const isCancelled = event.is_cancelled === true;
  const isFull = event.current_registrations >= event.max_capacity;

  return (
    <div className="animate-fade-in">
      <Link to="/" className="btn btn-secondary" style={{ marginTop: '2rem', display: 'inline-flex' }}>
        <ArrowLeft size={18} /> Back
      </Link>

      <div className="detail-hero">
        <div className="detail-content">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
                <span className={`event-status ${isCancelled ? 'status-cancelled' : 'status-active'}`} style={{ position: 'relative', top: 0, right: 0 }}>
                  {isCancelled ? 'Cancelled' : 'Active'}
                </span>
                {isFull && <span className="event-status" style={{ background: 'rgba(245, 158, 11, 0.2)', color: '#fcd34d', border: '1px solid rgba(245, 158, 11, 0.3)', position: 'relative', top: 0, right: 0 }}>Full</span>}
              </div>
              <h1 className="text-gradient" style={{ marginBottom: '0.5rem' }}>{event.title || 'Untitled Event'}</h1>
              <p style={{ fontSize: '1.25rem', color: 'var(--text-main)' }}>Hosted by {event.host_club || 'Unknown'}</p>
            </div>
            <button onClick={handleBookmark} className="btn btn-secondary" style={{ background: isBookmarked ? 'var(--primary)' : 'var(--glass-bg)', color: isBookmarked ? '#fff' : 'var(--text-main)' }}>
              <Bookmark size={18} fill={isBookmarked ? 'currentColor' : 'none'} />
              {isBookmarked ? 'Saved' : 'Save Event'}
            </button>
          </div>
        </div>
      </div>

      <div className="detail-grid">
        <div>
          <div style={{ padding: '2rem', marginBottom: '2rem', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>About this Event</h2>
            <p style={{ color: 'var(--text-main)', fontSize: '1.125rem', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
              {event.description || 'No description provided.'}
            </p>
            
            {Array.isArray(event.tags) && event.tags.length > 0 && (
              <div className="event-tags" style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                {event.tags.map((tag, i) => <span key={i} className="tag">{tag}</span>)}
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="info-card">
            <h3 style={{ marginBottom: '1.5rem' }}>Event Details</h3>
            
            <div className="info-row">
              <Calendar className="info-icon" size={20} />
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>Date & Time</div>
                <div>{formatEventDate(event.start_time)}</div>
                {event.end_time && <div style={{ fontSize: '0.875rem' }}>to {formatEventDate(event.end_time)}</div>}
              </div>
            </div>

            <div className="info-row">
              <MapPin className="info-icon" size={20} />
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>Location</div>
                <div>{event.location?.building || 'TBA'}</div>
                {(event.location?.room_number || event.location?.floor) && (
                  <div style={{ fontSize: '0.875rem' }}>
                    {event.location?.room_number ? `Room ${event.location.room_number}` : ''}
                    {event.location?.room_number && event.location?.floor ? ' • ' : ''}
                    {event.location?.floor ? `Floor ${event.location.floor}` : ''}
                  </div>
                )}
              </div>
            </div>

            <div className="info-row">
              <Users className="info-icon" size={20} />
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>Capacity</div>
                <div>{event.current_registrations || 0} / {event.max_capacity || 'Unlimited'}</div>
              </div>
            </div>

            <div className="info-row">
              <Ticket className="info-icon" size={20} />
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>Admission</div>
                <div>{event.requires_ticket ? 'Ticket Required' : 'Free Entry'}</div>
              </div>
            </div>

            {event.contact_email && event.contact_email !== '—' && (
              <div className="info-row">
                <Mail className="info-icon" size={20} />
                <div style={{ overflowWrap: 'anywhere' }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>Contact</div>
                  <a href={`mailto:${event.contact_email}`} style={{ color: 'var(--primary)' }}>{event.contact_email}</a>
                </div>
              </div>
            )}
          </div>
          
          {event.organizer_socials && (
             <div className="info-card">
               <h3 style={{ marginBottom: '1.5rem' }}>Organizer Socials</h3>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                 {Object.entries(event.organizer_socials).map(([platform, handle]) => {
                   if (!handle) return null;
                   return (
                     <div key={platform} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textTransform: 'capitalize' }}>
                       <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{platform}:</span>
                       <span>{handle}</span>
                     </div>
                   );
                 })}
               </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventDetail;
