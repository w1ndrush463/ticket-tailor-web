import { PoundSterling, Ticket, Calendar, TrendingUp } from 'lucide-react';
import { formatCurrency } from '../../lib/formatters';

function KpiCard({ icon: Icon, iconBg, value, label }) {
  return (
    <div className="rounded-lg bg-white p-6 shadow-sm">
      <div className="flex items-center gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${iconBg}`}
        >
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{label}</p>
        </div>
      </div>
    </div>
  );
}

export default function SalesSummaryCards({ events = [], orders = [] }) {
  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);

  const totalTicketsSold = orders.reduce(
    (sum, order) => sum + (order.quantity || 0),
    0
  );

  const activeEvents = events.filter((e) => e.status === 'published').length;

  const avgTicketsPerEvent =
    activeEvents > 0 ? Math.round(totalTicketsSold / activeEvents) : 0;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <KpiCard
        icon={PoundSterling}
        iconBg="bg-green-500"
        value={formatCurrency(totalRevenue)}
        label="Total Revenue"
      />
      <KpiCard
        icon={Ticket}
        iconBg="bg-blue-500"
        value={totalTicketsSold.toLocaleString()}
        label="Total Tickets Sold"
      />
      <KpiCard
        icon={Calendar}
        iconBg="bg-purple-500"
        value={activeEvents}
        label="Active Events"
      />
      <KpiCard
        icon={TrendingUp}
        iconBg="bg-amber-500"
        value={avgTicketsPerEvent}
        label="Avg Tickets / Event"
      />
    </div>
  );
}
