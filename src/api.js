const CACHE_KEY = 'events_data_cache';

export async function fetchEvents() {
  const dataSource = import.meta.env.VITE_DATA_SOURCE;

  // Simulate network delay to make the loader visible for a better premium feel
  await new Promise(resolve => setTimeout(resolve, 800));

  let url;
  if (dataSource && dataSource.startsWith('http')) {
    url = dataSource;
  } else {
    // Fallback to local file in public folder if no VITE_DATA_SOURCE or it's a file path
    url = '/events.json';
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch events from", url, error);
    throw error;
  }
}
