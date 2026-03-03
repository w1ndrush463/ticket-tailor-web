import { useState, useEffect, useCallback } from 'react';
import { getAllPages } from '../lib/api';

export function useEventData() {
  const [events, setEvents] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [eventsData, ordersData] = await Promise.all([
        getAllPages('event_series'),
        getAllPages('orders'),
      ]);

      setEvents(eventsData);
      setOrders(ordersData);
    } catch (err) {
      setError(err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { events, orders, loading, error, refresh: fetchData };
}
