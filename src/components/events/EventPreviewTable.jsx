import { X, Globe, MapPin } from 'lucide-react';
import DataTable from '../common/DataTable';
import StatusBadge from '../common/StatusBadge';

export default function EventPreviewTable({ events = [], onRemove }) {
  const columns = [
    {
      key: 'name',
      label: 'Name',
      render: (_, row) => (
        <span className="font-medium text-gray-900">{row.name}</span>
      ),
    },
    {
      key: 'type',
      label: 'Type',
      render: (_, row) =>
        row.online_event ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
            <Globe className="h-3 w-3" />
            Online
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800">
            <MapPin className="h-3 w-3" />
            In-person
          </span>
        ),
    },
    {
      key: 'venue',
      label: 'Venue',
      render: (_, row) =>
        row.online_event ? (
          <span className="text-gray-400">--</span>
        ) : (
          <span className="text-gray-700">{row.venue?.name || '--'}</span>
        ),
    },
    {
      key: 'dates',
      label: 'Dates',
      render: (_, row) => (
        <span className="text-gray-700">
          {row.occurrences?.length || 0} occurrence
          {row.occurrences?.length !== 1 ? 's' : ''}
        </span>
      ),
    },
    {
      key: 'tickets',
      label: 'Tickets',
      render: (_, row) => (
        <span className="text-gray-700">
          {row.ticket_types?.length || 0} type
          {row.ticket_types?.length !== 1 ? 's' : ''}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (_, row) => <StatusBadge status={row.status || 'draft'} />,
    },
    ...(onRemove
      ? [
          {
            key: '_actions',
            label: '',
            render: (_, row) => (
              <button
                type="button"
                onClick={() => onRemove(row._index)}
                className="rounded-md p-1 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors cursor-pointer"
                title="Remove event"
              >
                <X className="h-4 w-4" />
              </button>
            ),
          },
        ]
      : []),
  ];

  // Map events to include an index for the remove callback
  const data = events.map((event, index) => ({
    ...event,
    _index: index,
  }));

  return <DataTable columns={columns} data={data} />;
}
