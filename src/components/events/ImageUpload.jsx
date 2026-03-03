import { useRef, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';

export default function ImageUpload({ onFile, preview }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      onFile(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    handleFile(file);
  };

  const clearImage = () => {
    onFile(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  if (preview) {
    return (
      <div className="relative inline-block">
        <img
          src={preview}
          alt="Event image preview"
          className="w-full max-w-sm rounded-lg border border-gray-200 object-cover"
        />
        <button
          type="button"
          onClick={clearImage}
          className="absolute top-2 right-2 bg-white/90 hover:bg-white text-gray-600 hover:text-red-500 rounded-full p-1.5 shadow-sm transition-colors"
          title="Remove image"
        >
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => inputRef.current?.click()}
      className={`flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-8 cursor-pointer transition-colors ${
        isDragging
          ? 'border-primary-400 bg-primary-50'
          : 'border-gray-300 hover:border-gray-400 bg-gray-50'
      }`}
    >
      <ImagePlus size={32} className="text-gray-400" />
      <p className="text-sm text-gray-600">
        Drag and drop an image, or{' '}
        <span className="text-primary-600 font-medium">browse</span>
      </p>
      <p className="text-xs text-gray-400">PNG, JPG, GIF up to 10MB</p>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />
    </div>
  );
}
