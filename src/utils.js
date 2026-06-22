import { format, isValid } from 'date-fns';

export function parseDate(dateInput) {
  if (!dateInput) return null;
  
  // Handle both integer timestamps and ISO string dates.
  // The dataset contains timestamps in ms, and some ISO strings.
  let dateObj;
  
  if (typeof dateInput === 'number') {
    dateObj = new Date(dateInput);
  } else if (typeof dateInput === 'string') {
    dateObj = new Date(dateInput);
  }

  if (dateObj && isValid(dateObj)) {
    return dateObj;
  }
  
  return null;
}

export function formatEventDate(dateInput) {
  const dateObj = parseDate(dateInput);
  if (!dateObj) return 'TBA';
  
  return format(dateObj, 'MMM d, yyyy • h:mm a');
}

export function useBookmarks() {
  const getBookmarks = () => {
    try {
      const item = window.localStorage.getItem('rvce_bookmarks');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.warn('Error reading localStorage', error);
      return [];
    }
  };

  const toggleBookmark = (eventId) => {
    try {
      const bookmarks = getBookmarks();
      const index = bookmarks.indexOf(eventId);
      let newBookmarks;
      if (index > -1) {
        newBookmarks = bookmarks.filter(id => id !== eventId);
      } else {
        newBookmarks = [...bookmarks, eventId];
      }
      window.localStorage.setItem('rvce_bookmarks', JSON.stringify(newBookmarks));
      return newBookmarks;
    } catch (error) {
      console.warn('Error setting localStorage', error);
      return getBookmarks();
    }
  };

  return { getBookmarks, toggleBookmark };
}
