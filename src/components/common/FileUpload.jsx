import { useState, useRef } from 'react';
import { Upload, File, X } from 'lucide-react';

export default function FileUpload({ accept, onFile, label }) {
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState(null);
  const inputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    setFileName(file.name);
    if (onFile) onFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    handleFile(file);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    setFileName(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`
        relative flex cursor-pointer flex-col items-center justify-center
        rounded-lg border-2 border-dashed px-6 py-10 transition-colors
        ${
          dragOver
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100'
        }
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />

      {fileName ? (
        <div className="flex items-center gap-3">
          <File className="h-8 w-8 text-primary-600" />
          <div className="text-sm">
            <p className="font-medium text-gray-900">{fileName}</p>
            <p className="text-gray-500">Click or drag to replace</p>
          </div>
          <button
            onClick={handleClear}
            className="rounded-md p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <>
          <Upload className="mb-3 h-10 w-10 text-gray-400" />
          <p className="text-sm font-medium text-gray-700">
            {label || 'Drop a file here, or click to browse'}
          </p>
          {accept && (
            <p className="mt-1 text-xs text-gray-500">
              Accepted formats: {accept}
            </p>
          )}
        </>
      )}
    </div>
  );
}
