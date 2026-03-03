import { Plus, Trash2 } from 'lucide-react';

const emptyOccurrence = () => ({
  start_date: '',
  start_time: '',
  end_date: '',
  end_time: '',
  hide_after: '',
  hide_after_time: '',
});

export default function OccurrenceFields({ occurrences, onChange }) {
  const update = (index, field, value) => {
    const updated = occurrences.map((occ, i) =>
      i === index ? { ...occ, [field]: value } : occ
    );
    onChange(updated);
  };

  const add = () => {
    onChange([...occurrences, emptyOccurrence()]);
  };

  const remove = (index) => {
    onChange(occurrences.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      {occurrences.map((occ, index) => (
        <div
          key={index}
          className="border border-gray-200 rounded-lg p-4 bg-white space-y-3"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-700">
              Occurrence {index + 1}
            </h4>
            {occurrences.length > 1 && (
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50 transition-colors"
                title="Remove occurrence"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={occ.start_date}
                onChange={(e) => update(index, 'start_date', e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Start Time
              </label>
              <input
                type="time"
                value={occ.start_time}
                onChange={(e) => update(index, 'start_time', e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={occ.end_date}
                onChange={(e) => update(index, 'end_date', e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                End Time
              </label>
              <input
                type="time"
                value={occ.end_time}
                onChange={(e) => update(index, 'end_time', e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Hide After Date
                <span className="text-gray-400 ml-1">(optional)</span>
              </label>
              <input
                type="date"
                value={occ.hide_after}
                onChange={(e) => update(index, 'hide_after', e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Hide After Time
                <span className="text-gray-400 ml-1">(optional)</span>
              </label>
              <input
                type="time"
                value={occ.hide_after_time}
                onChange={(e) =>
                  update(index, 'hide_after_time', e.target.value)
                }
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={add}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 px-3 py-2 rounded-md hover:bg-primary-50 transition-colors"
      >
        <Plus size={16} />
        Add Occurrence
      </button>
    </div>
  );
}
