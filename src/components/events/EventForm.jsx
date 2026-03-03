import { useState, useMemo } from 'react';
import RichTextEditor from './RichTextEditor';
import OccurrenceFields from './OccurrenceFields';
import TicketTypeFields from './TicketTypeFields';
import ImageUpload from './ImageUpload';
import Button from '../common/Button';
import { validateEvent } from '../../lib/validation';
import { useToast } from '../../context/ToastContext';

const COUNTRY_OPTIONS = [
  { value: 'GB', label: 'United Kingdom' },
  { value: 'IE', label: 'Ireland' },
  { value: 'US', label: 'United States' },
  { value: 'CA', label: 'Canada' },
  { value: 'AU', label: 'Australia' },
  { value: 'NZ', label: 'New Zealand' },
  { value: 'DE', label: 'Germany' },
  { value: 'FR', label: 'France' },
  { value: 'ES', label: 'Spain' },
  { value: 'IT', label: 'Italy' },
  { value: 'NL', label: 'Netherlands' },
  { value: 'PT', label: 'Portugal' },
];

const inputClasses =
  'w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none';

const selectClasses =
  'w-full rounded-md border border-gray-300 px-3 py-2 text-sm bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none';

const labelClasses = 'block text-sm font-medium text-gray-700 mb-1';

export default function EventForm({ onSubmit }) {
  const { addToast } = useToast();

  const [mode, setMode] = useState('single');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [onlineEvent, setOnlineEvent] = useState(false);
  const [isPrivate, setIsPrivate] = useState(false);
  const [status, setStatus] = useState('draft');
  const [currency, setCurrency] = useState('GBP');
  const [venue, setVenue] = useState({
    name: '',
    address: '',
    city: '',
    postal_code: '',
    country: 'GB',
  });
  const [occurrences, setOccurrences] = useState([
    {
      start_date: '',
      start_time: '',
      end_date: '',
      end_time: '',
      hide_after: '',
      hide_after_time: '',
    },
  ]);
  const [ticketTypes, setTicketTypes] = useState([
    { name: '', price: '', quantity: '', description: '' },
  ]);
  const [image, setImage] = useState(null);

  const imagePreview = useMemo(() => {
    if (!image) return null;
    return URL.createObjectURL(image);
  }, [image]);

  const updateVenue = (field, value) => {
    setVenue((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const eventObject = {
      name,
      description,
      online_event: onlineEvent,
      private: isPrivate,
      status,
      currency,
      venue: onlineEvent ? null : venue,
      occurrences,
      ticket_types: ticketTypes,
      image,
    };

    const errors = validateEvent(eventObject);

    if (errors.length > 0) {
      errors.forEach((err) => addToast(err, 'error'));
      return;
    }

    onSubmit([eventObject]);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Section 1: Event Details */}
      <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
        <h3 className="text-lg font-semibold text-gray-900">Event Details</h3>

        <div>
          <label htmlFor="event-name" className={labelClasses}>
            Event Name
          </label>
          <input
            id="event-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter event name"
            className={inputClasses}
          />
        </div>

        <div>
          <label className={labelClasses}>Description</label>
          <RichTextEditor value={description} onChange={setDescription} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="event-status" className={labelClasses}>
              Status
            </label>
            <select
              id="event-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className={selectClasses}
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>

          <div>
            <label htmlFor="event-currency" className={labelClasses}>
              Currency
            </label>
            <select
              id="event-currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className={selectClasses}
            >
              <option value="GBP">GBP</option>
              <option value="EUR">EUR</option>
              <option value="USD">USD</option>
            </select>
          </div>
        </div>
      </div>

      {/* Section 2: Event Type */}
      <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
        <h3 className="text-lg font-semibold text-gray-900">Event Type</h3>

        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={onlineEvent}
              onChange={(e) => setOnlineEvent(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-700">Online Event</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isPrivate}
              onChange={(e) => setIsPrivate(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-700">Private Event</span>
          </label>
        </div>

        <div>
          <span className="text-sm font-medium text-gray-700 mr-4">Mode</span>
          <div className="inline-flex rounded-md border border-gray-300 overflow-hidden mt-1">
            <button
              type="button"
              onClick={() => setMode('single')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                mode === 'single'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              Single Event
            </button>
            <button
              type="button"
              onClick={() => setMode('series')}
              className={`px-4 py-2 text-sm font-medium transition-colors border-l border-gray-300 ${
                mode === 'series'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              Event Series
            </button>
          </div>
        </div>
      </div>

      {/* Section 3: Venue (hidden when online) */}
      {!onlineEvent && (
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          <h3 className="text-lg font-semibold text-gray-900">Venue</h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="venue-name" className={labelClasses}>
                Venue Name
              </label>
              <input
                id="venue-name"
                type="text"
                value={venue.name}
                onChange={(e) => updateVenue('name', e.target.value)}
                placeholder="e.g. Village Hall"
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="venue-address" className={labelClasses}>
                Address
              </label>
              <input
                id="venue-address"
                type="text"
                value={venue.address}
                onChange={(e) => updateVenue('address', e.target.value)}
                placeholder="Street address"
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="venue-city" className={labelClasses}>
                City
              </label>
              <input
                id="venue-city"
                type="text"
                value={venue.city}
                onChange={(e) => updateVenue('city', e.target.value)}
                placeholder="City"
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="venue-postal-code" className={labelClasses}>
                Postal Code
              </label>
              <input
                id="venue-postal-code"
                type="text"
                value={venue.postal_code}
                onChange={(e) => updateVenue('postal_code', e.target.value)}
                placeholder="Postal code"
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="venue-country" className={labelClasses}>
                Country
              </label>
              <select
                id="venue-country"
                value={venue.country}
                onChange={(e) => updateVenue('country', e.target.value)}
                className={selectClasses}
              >
                {COUNTRY_OPTIONS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Section 4: Dates & Times */}
      <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
        <h3 className="text-lg font-semibold text-gray-900">Dates & Times</h3>
        <OccurrenceFields occurrences={occurrences} onChange={setOccurrences} />
      </div>

      {/* Section 5: Ticket Types */}
      <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
        <h3 className="text-lg font-semibold text-gray-900">Ticket Types</h3>
        <TicketTypeFields ticketTypes={ticketTypes} onChange={setTicketTypes} />
      </div>

      {/* Section 6: Event Image */}
      <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
        <h3 className="text-lg font-semibold text-gray-900">Event Image</h3>
        <ImageUpload onFile={setImage} preview={imagePreview} />
      </div>

      {/* Submit */}
      <div className="flex justify-end">
        <Button type="submit" size="lg">
          Create Event
        </Button>
      </div>
    </form>
  );
}
