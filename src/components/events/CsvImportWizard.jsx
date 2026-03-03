import { useState } from 'react';
import { Download, ArrowLeft, Upload } from 'lucide-react';
import FileUpload from '../common/FileUpload';
import EventPreviewTable from './EventPreviewTable';
import Button from '../common/Button';
import { parseCsvFile, validateCsvData, csvRowToEvent } from '../../lib/csvParser';

const TEMPLATES = [
  {
    label: 'Individual Events Template',
    href: '/templates/events_template.csv',
  },
  {
    label: 'Event Series Template',
    href: '/templates/event_series_template.csv',
  },
];

export default function CsvImportWizard({ onImport }) {
  const [step, setStep] = useState(1);
  const [rawRows, setRawRows] = useState([]);
  const [events, setEvents] = useState([]);
  const [errors, setErrors] = useState([]);
  const [parseError, setParseError] = useState(null);

  const handleFile = async (file) => {
    setParseError(null);
    setErrors([]);

    try {
      const rows = await parseCsvFile(file);
      const validationErrors = validateCsvData(rows);
      const parsed = rows.map((row) => csvRowToEvent(row));

      setRawRows(rows);
      setEvents(parsed);
      setErrors(validationErrors);
      setStep(2);
    } catch (err) {
      setParseError(err.message || 'Failed to parse CSV file');
    }
  };

  const handleRemove = (index) => {
    setRawRows((prev) => prev.filter((_, i) => i !== index));
    setEvents((prev) => prev.filter((_, i) => i !== index));
    // Re-validate after removal
    const remaining = rawRows.filter((_, i) => i !== index);
    setErrors(validateCsvData(remaining));
  };

  const handleUpload = () => {
    if (errors.length === 0 && events.length > 0) {
      onImport(events);
    }
  };

  const handleBack = () => {
    setStep(1);
    setRawRows([]);
    setEvents([]);
    setErrors([]);
    setParseError(null);
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <>
          {/* File upload */}
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Upload CSV File
            </h3>

            <FileUpload accept=".csv" onFile={handleFile} label="Drop a CSV file here, or click to browse" />

            {parseError && (
              <div className="rounded-md bg-red-50 border border-red-200 p-4">
                <p className="text-sm text-red-700">{parseError}</p>
              </div>
            )}
          </div>

          {/* Template downloads */}
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Download Templates
            </h3>
            <p className="text-sm text-gray-600">
              Use one of these CSV templates to get started. Fill in your event
              details and upload the completed file above.
            </p>
            <div className="flex flex-wrap gap-3">
              {TEMPLATES.map((tpl) => (
                <a
                  key={tpl.href}
                  href={tpl.href}
                  download
                  className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50"
                >
                  <Download className="h-4 w-4" />
                  {tpl.label}
                </a>
              ))}
            </div>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          {/* Validation errors */}
          {errors.length > 0 && (
            <div className="rounded-md bg-red-50 border border-red-200 p-4">
              <h4 className="text-sm font-semibold text-red-800 mb-2">
                Validation Errors ({errors.length})
              </h4>
              <ul className="list-disc list-inside space-y-1">
                {errors.map((err, i) => (
                  <li key={i} className="text-sm text-red-700">
                    {err}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Preview table */}
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Preview Events ({events.length})
            </h3>
            <EventPreviewTable events={events} onRemove={handleRemove} />
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between">
            <Button variant="secondary" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <Button
              onClick={handleUpload}
              disabled={errors.length > 0 || events.length === 0}
            >
              <Upload className="h-4 w-4" />
              Upload {events.length} Event{events.length !== 1 ? 's' : ''}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
