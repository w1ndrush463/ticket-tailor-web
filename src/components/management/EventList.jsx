import { Loader2 } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { formatDate } from '../../lib/formatters';

export default function EventList({
  events = [],
  loading = false,
  selectedIds = new Set(),
  onToggleSelect,
  onToggleAll,
}) {
  const allSelected = events.length > 0 && selectedIds.size === events.length;
  const someSelected = selectedIds.size > 0 && !allSelected;

  if (loading) {
    return (
      <div className="flex h-48 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary-600" />
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full min-w-full text-left text-sm">
        <thead className="border-b border-gray-200 bg-gray-50">
          <tr>
            <th className="px-4 py-3">
              <input
                type="checkbox"
                checked={allSelected}
                ref={(el) => {
                  if (el) el.indeterminate = someSelected;
                }}
                onChange={onToggleAll}
                className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
            </th>
            <th className="px-4 py-3 font-semibold text-gray-700">Name</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Status</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Created</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {events.length === 0 ? (
            <tr>
              <td
                colSpan={4}
                className="px-4 py-8 text-center text-gray-500"
              >
                No events found
              </td>
            </tr>
          ) : (
            events.map((event, index) => (
              <tr
                key={event.id}
                className={`${
                  index % 2 === 1 ? 'bg-gray-50/50' : ''
                } transition-colors hover:bg-gray-50`}
              >
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedIds.has(event.id)}
                    onChange={() => onToggleSelect(event.id)}
                    className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                </td>
                <td className="px-4 py-3 font-medium text-gray-900">
                  {event.name || 'Untitled Event'}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={event.status} />
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {formatDate(event.created_at)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
