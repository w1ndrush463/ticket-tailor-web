import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import DataTable from '../common/DataTable';
import { formatCurrency } from '../../lib/formatters';

function buildEventRevenueMap(events, orders) {
  const eventMap = {};

  for (const event of events) {
    eventMap[event.id] = {
      id: event.id,
      name: event.name || 'Untitled Event',
      revenue: 0,
      ticketsSold: 0,
    };
  }

  for (const order of orders) {
    const eventKey = order.event_series_id || order.event_id;
    if (eventKey && eventMap[eventKey]) {
      eventMap[eventKey].revenue += order.total || 0;
      eventMap[eventKey].ticketsSold += order.quantity || 0;
    }
  }

  return Object.values(eventMap).filter(
    (e) => e.revenue > 0 || e.ticketsSold > 0
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-md">
      <p className="mb-1 font-medium text-gray-900">{label}</p>
      <p className="text-sm text-gray-600">
        Revenue: {formatCurrency(payload[0].value)}
      </p>
    </div>
  );
}

export default function RevenueByEvent({ events = [], orders = [] }) {
  const revenueData = useMemo(
    () => buildEventRevenueMap(events, orders),
    [events, orders]
  );

  const chartData = useMemo(
    () =>
      revenueData
        .sort((a, b) => b.revenue - a.revenue)
        .map((item) => ({
          ...item,
          revenueDisplay: item.revenue / 100,
        })),
    [revenueData]
  );

  const columns = [
    { key: 'name', label: 'Event Name' },
    {
      key: 'revenue',
      label: 'Revenue',
      render: (value) => formatCurrency(value),
    },
    {
      key: 'ticketsSold',
      label: 'Tickets Sold',
    },
  ];

  if (revenueData.length === 0) {
    return (
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Revenue by Event
        </h2>
        <p className="text-center text-gray-500">No sales data available yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Revenue by Event
        </h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 20, left: 10, bottom: 40 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12, fill: '#6b7280' }}
                angle={-30}
                textAnchor="end"
                height={80}
              />
              <YAxis
                tick={{ fontSize: 12, fill: '#6b7280' }}
                tickFormatter={(v) => `£${v}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="revenueDisplay"
                fill="#6366f1"
                radius={[4, 4, 0, 0]}
                name="Revenue"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Sales Breakdown
        </h2>
        <DataTable columns={columns} data={revenueData} sortable />
      </div>
    </div>
  );
}
