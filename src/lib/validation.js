export function validateEvent(event) {
  const errors = [];

  if (!event.name?.trim()) {
    errors.push('Event name is required');
  }

  if (!event.online_event) {
    if (!event.venue?.name?.trim()) errors.push('Venue name is required for in-person events');
  }

  if (!event.occurrences?.length) {
    errors.push('At least one occurrence (date/time) is required');
  } else {
    event.occurrences.forEach((occ, i) => {
      if (!occ.start_date) errors.push(`Occurrence ${i + 1}: start date is required`);
      if (!occ.start_time) errors.push(`Occurrence ${i + 1}: start time is required`);
      if (!occ.end_date) errors.push(`Occurrence ${i + 1}: end date is required`);
      if (!occ.end_time) errors.push(`Occurrence ${i + 1}: end time is required`);
    });
  }

  if (!event.ticket_types?.length) {
    errors.push('At least one ticket type is required');
  } else {
    event.ticket_types.forEach((tt, i) => {
      if (!tt.name?.trim()) errors.push(`Ticket ${i + 1}: name is required`);
      if (tt.price === '' || tt.price === undefined) errors.push(`Ticket ${i + 1}: price is required`);
      if (!tt.quantity || tt.quantity < 1) errors.push(`Ticket ${i + 1}: quantity must be at least 1`);
    });
  }

  return errors;
}

export function validateCsvRow(row, index) {
  const errors = [];
  const r = index + 1;

  if (!row.name?.trim()) errors.push(`Row ${r}: name is required`);
  if (!row.start_date) errors.push(`Row ${r}: start_date is required`);
  if (!row.start_time) errors.push(`Row ${r}: start_time is required`);
  if (!row.end_date) errors.push(`Row ${r}: end_date is required`);
  if (!row.end_time) errors.push(`Row ${r}: end_time is required`);
  if (!row.ticket_name?.trim()) errors.push(`Row ${r}: ticket_name is required`);
  if (row.ticket_price === '' || row.ticket_price === undefined) errors.push(`Row ${r}: ticket_price is required`);
  if (!row.ticket_quantity) errors.push(`Row ${r}: ticket_quantity is required`);

  const isOnline = String(row.online_event).toUpperCase() === 'TRUE';
  if (!isOnline && !row.venue_name?.trim()) {
    errors.push(`Row ${r}: venue_name is required for in-person events`);
  }

  return errors;
}
