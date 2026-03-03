import Papa from 'papaparse';
import { validateCsvRow } from './validation';

export function parseCsvFile(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (h) => h.trim().toLowerCase(),
      complete: (results) => {
        if (results.errors.length > 0) {
          reject(new Error(results.errors.map((e) => e.message).join(', ')));
          return;
        }
        resolve(results.data);
      },
      error: (err) => reject(err),
    });
  });
}

export function validateCsvData(rows) {
  const errors = [];
  rows.forEach((row, i) => {
    errors.push(...validateCsvRow(row, i));
  });
  return errors;
}

export function csvRowToEvent(row) {
  const isOnline = String(row.online_event).toUpperCase() === 'TRUE';
  const isPrivate = String(row.private).toUpperCase() === 'TRUE';

  return {
    name: row.name?.trim(),
    description: row.description?.trim() || '',
    online_event: isOnline,
    private: isPrivate,
    currency: row.currency?.trim() || 'GBP',
    status: row.status?.trim() || 'draft',
    venue: isOnline
      ? null
      : {
          name: row.venue_name?.trim(),
          address: row.venue_address?.trim() || '',
          city: row.venue_city?.trim() || '',
          postal_code: row.venue_postal_code?.trim() || '',
          country: row.venue_country?.trim() || 'GB',
        },
    occurrences: [
      {
        start_date: row.start_date?.trim(),
        start_time: row.start_time?.trim(),
        end_date: row.end_date?.trim(),
        end_time: row.end_time?.trim(),
        hide_after: row.hide_after?.trim() || '',
        hide_after_time: row.hide_after_time?.trim() || '',
      },
    ],
    ticket_types: [
      {
        name: row.ticket_name?.trim(),
        price: row.ticket_price,
        quantity: parseInt(row.ticket_quantity, 10) || 100,
        description: row.ticket_description?.trim() || '',
      },
    ],
  };
}
