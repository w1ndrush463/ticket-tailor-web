import { Trash2, FileEdit } from 'lucide-react';
import Button from '../common/Button';

export default function BulkActions({ selectedCount = 0, onDelete, onChangeStatus }) {
  if (selectedCount === 0) return null;

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${selectedCount} event${selectedCount === 1 ? '' : 's'}? This action cannot be undone.`
    );
    if (confirmed) {
      onDelete();
    }
  };

  return (
    <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm">
      <span className="text-sm font-medium text-gray-700">
        {selectedCount} selected
      </span>

      <div className="h-5 w-px bg-gray-300" />

      <Button variant="danger" size="sm" onClick={handleDelete}>
        <Trash2 className="h-4 w-4" />
        Delete Selected
      </Button>

      <Button variant="secondary" size="sm" onClick={() => onChangeStatus('draft')}>
        <FileEdit className="h-4 w-4" />
        Set Draft
      </Button>

      <Button
        variant="secondary"
        size="sm"
        onClick={() => onChangeStatus('published')}
      >
        <FileEdit className="h-4 w-4" />
        Set Published
      </Button>
    </div>
  );
}
