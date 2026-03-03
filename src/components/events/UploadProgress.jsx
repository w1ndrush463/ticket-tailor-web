import { CheckCircle, AlertCircle, Loader2, Clock } from 'lucide-react';

const stepLabels = {
  creating_series: 'Creating event series',
  adding_dates: 'Adding dates',
  adding_tickets: 'Adding tickets',
  uploading_image: 'Uploading image',
  done: 'Complete',
};

function StatusIcon({ status }) {
  switch (status) {
    case 'done':
      return <CheckCircle size={18} className="text-green-500" />;
    case 'error':
      return <AlertCircle size={18} className="text-red-500" />;
    case 'uploading':
      return <Loader2 size={18} className="text-primary-500 animate-spin" />;
    case 'pending':
    default:
      return <Clock size={18} className="text-gray-400" />;
  }
}

export default function UploadProgress({ queue }) {
  const completed = queue.filter((job) => job.status === 'done').length;
  const total = queue.length;
  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Overall progress bar */}
      <div>
        <div className="flex items-center justify-between text-sm text-gray-600 mb-1.5">
          <span className="font-medium">Upload Progress</span>
          <span>
            {completed} / {total} events
          </span>
        </div>
        <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Event list */}
      <div className="space-y-2">
        {queue.map((job) => (
          <div
            key={job.id}
            className={`flex items-center gap-3 rounded-lg border px-4 py-3 ${
              job.status === 'error'
                ? 'border-red-200 bg-red-50'
                : job.status === 'done'
                  ? 'border-green-200 bg-green-50'
                  : job.status === 'uploading'
                    ? 'border-primary-200 bg-primary-50'
                    : 'border-gray-200 bg-white'
            }`}
          >
            <StatusIcon status={job.status} />

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {job.name}
              </p>
              {job.status === 'error' && job.error ? (
                <p className="text-xs text-red-600 mt-0.5">{job.error}</p>
              ) : job.status !== 'pending' ? (
                <p className="text-xs text-gray-500 mt-0.5">
                  {stepLabels[job.step] || job.step}
                </p>
              ) : (
                <p className="text-xs text-gray-400 mt-0.5">Waiting...</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
