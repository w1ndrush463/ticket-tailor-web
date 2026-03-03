import { RefreshCw, Loader2 } from 'lucide-react';
import { useEventData } from '../hooks/useEventData';
import SalesSummaryCards from '../components/dashboard/SalesSummaryCards';
import RevenueByEvent from '../components/dashboard/RevenueByEvent';
import Button from '../components/common/Button';

export default function Dashboard() {
  const { events, orders, loading, error, refresh } = useEventData();

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 p-6 text-center">
        <p className="mb-2 font-medium text-red-800">Failed to load data</p>
        <p className="mb-4 text-sm text-red-600">{error}</p>
        <Button variant="secondary" onClick={refresh}>
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Sales Dashboard</h1>
        <Button variant="ghost" size="sm" onClick={refresh}>
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      <SalesSummaryCards events={events} orders={orders} />
      <RevenueByEvent events={events} orders={orders} />
    </div>
  );
}
