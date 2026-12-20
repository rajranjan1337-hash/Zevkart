import React, { useRef } from 'react';
import { Upload } from 'lucide-react';

interface ImageUploadPickerProps {
  value: string;
  onChange: (val: string) => void;
  label?: string;
  placeholder?: string;
}

export const ImageUploadPicker: React.FC<ImageUploadPickerProps> = ({
  value,
  onChange,
  label = 'Image',
  placeholder = 'Paste URL or upload image file...'
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      if (typeof uploadEvent.target?.result === 'string') {
        onChange(uploadEvent.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      {label && <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">{label}</label>}
      <div className="flex gap-2 items-center">
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
        />
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="px-3 py-2.5 bg-sky-100 dark:bg-sky-900/30 hover:bg-sky-200 text-sky-700 dark:text-sky-300 font-bold text-xs rounded-xl flex items-center gap-1.5 shrink-0 transition-colors shadow-xs"
          title="Upload image from device file"
        >
          <Upload className="w-4 h-4" />
          <span>Upload File</span>
        </button>
      </div>
      {value && (
        <div className="flex items-center gap-2 pt-1">
          <img
            src={value}
            alt="Preview"
            className="w-10 h-10 object-cover rounded-lg border border-slate-200 dark:border-slate-700 bg-white"
            onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
          />
          <span className="text-[10px] text-slate-400 truncate max-w-[240px]">Preview active</span>
        </div>
      )}
    </div>
  );
};
