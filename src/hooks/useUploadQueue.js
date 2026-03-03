import { useState, useCallback, useRef } from 'react';
import { post } from '../lib/api';
import { priceToPence, toIsoDateTime } from '../lib/formatters';

export function useUploadQueue() {
  const [queue, setQueue] = useState([]);
  const [uploading, setUploading] = useState(false);
  const abortRef = useRef(false);

  const updateItem = (id, updates) => {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const startUpload = useCallback(async (events) => {
    abortRef.current = false;

    const initialQueue = events.map((event, index) => ({
      id: event._id || `event-${index}`,
      name: event.name,
      status: 'pending',
      step: null,
      error: null,
    }));

    setQueue(initialQueue);
    setUploading(true);

    for (let i = 0; i < events.length; i++) {
      if (abortRef.current) break;

      const event = events[i];
      const itemId = initialQueue[i].id;

      try {
        // Step 1: Create event series
        updateItem(itemId, { status: 'uploading', step: 'creating_series' });

        const seriesBody = {
          name: event.name,
          description: event.description || '',
          status: event.status || 'draft',
          currency: event.currency || 'GBP',
        };

        if (event.online_event) {
          seriesBody.online_event = 'true';
        } else {
          if (event.venue?.name) seriesBody['venue[name]'] = event.venue.name;
          if (event.venue?.postal_code) seriesBody['venue[postal_code]'] = event.venue.postal_code;
          if (event.venue?.city) seriesBody['venue[city]'] = event.venue.city;
          if (event.venue?.country) seriesBody['venue[country]'] = event.venue.country;
        }

        if (event.private) {
          seriesBody.private = 'true';
        }

        const series = await post('event_series', seriesBody);
        const seriesId = series.id;

        // Step 2: Add occurrences / dates
        updateItem(itemId, { step: 'adding_dates' });

        for (const occ of event.occurrences) {
          const dateBody = {
            'start[date]': occ.start_date,
            'start[time]': occ.start_time,
            'end[date]': occ.end_date,
            'end[time]': occ.end_time,
          };

          if (occ.hide_after && occ.hide_after_time) {
            dateBody.hidden_after = toIsoDateTime(occ.hide_after, occ.hide_after_time);
          } else if (occ.hide_after) {
            dateBody.hidden_after = toIsoDateTime(occ.hide_after, '00:00');
          }

          await post(`event_series/${seriesId}/events`, dateBody);
        }

        // Step 3: Add ticket types
        updateItem(itemId, { step: 'adding_tickets' });

        for (const ticket of event.ticket_types) {
          const priceInPence = priceToPence(ticket.price);

          const ticketBody = {
            name: ticket.name,
            price: String(priceInPence),
            quantity: String(ticket.quantity),
            description: ticket.description || '',
            type: priceInPence > 0 ? 'paid' : 'free',
          };

          await post(`event_series/${seriesId}/ticket_types`, ticketBody);
        }

        // Step 4: Done
        updateItem(itemId, { status: 'done', step: 'done' });
      } catch (err) {
        updateItem(itemId, {
          status: 'error',
          error: err.message || 'Unknown error',
        });
      }

      // Rate limit safety: 1-second delay between events
      if (i < events.length - 1) {
        await new Promise((r) => setTimeout(r, 1000));
      }
    }

    setUploading(false);
  }, []);

  const reset = useCallback(() => {
    abortRef.current = true;
    setQueue([]);
    setUploading(false);
  }, []);

  return { queue, uploading, startUpload, reset };
}
