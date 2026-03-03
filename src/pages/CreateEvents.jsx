import { useState } from 'react';
import { FileSpreadsheet, PenLine } from 'lucide-react';
import CsvImportWizard from '../components/events/CsvImportWizard';
import EventForm from '../components/events/EventForm';
import UploadProgress from '../components/events/UploadProgress';
import { useUploadQueue } from '../hooks/useUploadQueue';
import { useToast } from '../context/ToastContext';

const TABS = [
  { id: 'csv', label: 'CSV Bulk Upload', icon: FileSpreadsheet },
  { id: 'manual', label: 'Manual Form', icon: PenLine },
];

export default function CreateEvents() {
  const [activeTab, setActiveTab] = useState('csv');
  const { queue, uploading, startUpload, reset } = useUploadQueue();
  const { addToast } = useToast();

  const handleUpload = (events) => {
    if (!events || events.length === 0) {
      addToast('No events to upload', 'error');
      return;
    }
    startUpload(events);
    addToast(`Uploading ${events.length} event${events.length !== 1 ? 's' : ''}...`, 'info');
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Create Events</h1>
        <p className="mt-1 text-sm text-gray-500">
          Upload events via CSV or create them manually using the form below.
        </p>
      </div>

      {/* Tab buttons */}
      <div className="flex gap-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`
                inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium
                transition-colors cursor-pointer
                ${
                  isActive
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      {activeTab === 'csv' && <CsvImportWizard onImport={handleUpload} />}
      {activeTab === 'manual' && <EventForm onSubmit={handleUpload} />}

      {/* Upload progress */}
      {queue.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              Upload Progress
            </h3>
            {!uploading && (
              <button
                type="button"
                onClick={reset}
                className="text-sm text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
          <UploadProgress queue={queue} />
        </div>
      )}
    </div>
  );
}
