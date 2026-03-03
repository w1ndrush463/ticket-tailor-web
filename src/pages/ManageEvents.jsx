import { useState } from 'react';
import { RefreshCw, Loader2 } from 'lucide-react';
import { useEventData } from '../hooks/useEventData';
import { useToast } from '../context/ToastContext';
import { del, patch } from '../lib/api';
import EventList from '../components/management/EventList';
import BulkActions from '../components/management/BulkActions';
import Button from '../components/common/Button';
import ProgressBar from '../components/common/ProgressBar';

export default function ManageEvents() {
  const { events, loading, error, refresh } = useEventData();
  const { addToast } = useToast();
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });

  const handleToggleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleToggleAll = () => {
    if (selectedIds.size === events.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(events.map((e) => e.id)));
    }
  };

  const handleDelete = async () => {
    const ids = Array.from(selectedIds);
    setProcessing(true);
    setProgress({ current: 0, total: ids.length });

    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < ids.length; i++) {
      try {
        await del(`event_series/${ids[i]}`);
        successCount++;
      } catch {
        errorCount++;
      }
      setProgress({ current: i + 1, total: ids.length });
    }

    setProcessing(false);
    setSelectedIds(new Set());
    await refresh();

    if (errorCount === 0) {
      addToast(`Successfully deleted ${successCount} event${successCount === 1 ? '' : 's'}`, 'success');
    } else {
      addToast(`Deleted ${successCount}, failed ${errorCount}`, 'error');
    }
  };

  const handleChangeStatus = async (status) => {
    const ids = Array.from(selectedIds);
    setProcessing(true);
    setProgress({ current: 0, total: ids.length });

    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < ids.length; i++) {
      try {
        await patch(`event_series/${ids[i]}`, { status });
        successCount++;
      } catch {
        errorCount++;
      }
      setProgress({ current: i + 1, total: ids.length });
    }

    setProcessing(false);
    setSelectedIds(new Set());
    await refresh();

    if (errorCount === 0) {
      addToast(
        `Successfully updated ${successCount} event${successCount === 1 ? '' : 's'} to ${status}`,
        'success'
      );
    } else {
      addToast(`Updated ${successCount}, failed ${errorCount}`, 'error');
    }
  };

  if (error) {
    return (
      <div className="rounded-lg bg-red-50 p-6 text-center">
        <p className="mb-2 font-medium text-red-800">Failed to load events</p>
        <p className="mb-4 text-sm text-red-600">{error}</p>
        <Button variant="secondary" onClick={refresh}>
          Try Again
        </Button>
      </div>
    );
  }

  const progressPercent =
    progress.total > 0
      ? Math.round((progress.current / progress.total) * 100)
      : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Manage Events</h1>
        <Button variant="ghost" size="sm" onClick={refresh} disabled={loading}>
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {processing && (
        <ProgressBar
          value={progressPercent}
          label={`Processing ${progress.current} of ${progress.total}`}
          color="primary"
        />
      )}

      <BulkActions
        selectedCount={selectedIds.size}
        onDelete={handleDelete}
        onChangeStatus={handleChangeStatus}
      />

      <EventList
        events={events}
        loading={loading}
        selectedIds={selectedIds}
        onToggleSelect={handleToggleSelect}
        onToggleAll={handleToggleAll}
      />
    </div>
  );
}
