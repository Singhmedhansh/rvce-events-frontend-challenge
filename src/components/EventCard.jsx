import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, Ticket } from 'lucide-react';
import { formatEventDate } from '../utils';

function EventCard({ event }) {
  const isCancelled = event.is_cancelled === true;
  
  return (
    <div className="event-card">
      <div className={`event-status ${isCancelled ? 'status-cancelled' : 'status-active'}`}>
        {isCancelled ? 'Cancelled' : 'Active'}
      </div>
      
      <div className="event-date">
        <Calendar size={16} />
        {formatEventDate(event.start_time)}
      </div>
      
      <h3 className="event-title">{event.title || 'Untitled Event'}</h3>
      <p className="event-host">by {event.host_club || 'Unknown Host'}</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MapPin size={14} /> 
          {event.location?.building || 'Location TBA'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Users size={14} /> 
          {event.current_registrations || 0} / {event.max_capacity || '?'} registered
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Ticket size={14} />
          {event.requires_ticket ? 'Ticket Required' : 'Free Entry'}
        </div>
      </div>
      
      <div className="event-tags">
        {Array.isArray(event.tags) && event.tags.slice(0, 3).map((tag, i) => (
          <span key={i} className="tag">{tag}</span>
        ))}
        {Array.isArray(event.tags) && event.tags.length > 3 && (
          <span className="tag">+{event.tags.length - 3}</span>
        )}
      </div>
      
      <Link to={`/event/${event.id}`} className="btn btn-secondary" style={{ marginTop: '1.5rem', width: '100%' }}>
        View Details
      </Link>
    </div>
  );
}

export default EventCard;
