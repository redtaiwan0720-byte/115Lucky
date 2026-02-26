import React, { useState, useRef } from 'react';
import Papa from 'papaparse';
import { Upload, ClipboardList, X, CheckCircle2 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DataSourceProps {
  onNamesUpdate: (names: string[]) => void;
  currentNames: string[];
}

export default function DataSource({ onNamesUpdate, currentNames }: DataSourceProps) {
  const [inputText, setInputText] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processNames = (rawNames: string[]) => {
    const cleaned = rawNames
      .map(n => n.trim())
      .filter(n => n.length > 0);
    onNamesUpdate(cleaned);
  };

  const handlePaste = () => {
    const names = inputText.split(/[\n,]+/).map(n => n.trim()).filter(n => n !== '');
    processNames([...currentNames, ...names]);
    setInputText('');
  };

  const handleFileUpload = (file: File) => {
    if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
      Papa.parse(file, {
        complete: (results) => {
          const names = results.data.flat().map(n => String(n).trim()).filter(n => n !== '');
          processNames([...currentNames, ...names]);
        },
        header: false,
      });
    } else {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        const names = text.split(/[\n,]+/).map(n => n.trim()).filter(n => n !== '');
        processNames([...currentNames, ...names]);
      };
      reader.readAsText(file);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  const clearNames = () => onNamesUpdate([]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Paste Section */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <ClipboardList className="w-5 h-5 text-indigo-600" />
            <h3 className="font-semibold text-gray-900">貼上姓名名單</h3>
          </div>
          <textarea
            className="w-full h-40 p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none text-sm"
            placeholder="請輸入姓名，可用換行或逗號分隔..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button
            onClick={handlePaste}
            disabled={!inputText.trim()}
            className="w-full py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            加入名單
          </button>
        </div>

        {/* Upload Section */}
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          className={cn(
            "bg-white p-6 rounded-2xl shadow-sm border-2 border-dashed transition-all flex flex-col items-center justify-center text-center space-y-4",
            isDragging ? "border-indigo-500 bg-indigo-50/50" : "border-gray-200 hover:border-indigo-400"
          )}
        >
          <div className="p-4 bg-indigo-50 rounded-full">
            <Upload className="w-8 h-8 text-indigo-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">上傳 CSV / 文字檔</h3>
            <p className="text-sm text-gray-500 mt-1">拖曳檔案至此，或點擊上傳</p>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
            className="hidden"
            accept=".csv,.txt"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-2 border border-indigo-600 text-indigo-600 rounded-xl font-medium hover:bg-indigo-50 transition-colors"
          >
            選擇檔案
          </button>
        </div>
      </div>

      {/* List Preview */}
      {currentNames.length > 0 && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-black/5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <h3 className="font-semibold text-gray-900">目前名單 ({currentNames.length} 人)</h3>
            </div>
            <button
              onClick={clearNames}
              className="text-sm text-red-500 hover:text-red-600 flex items-center gap-1"
            >
              <X className="w-4 h-4" /> 清空名單
            </button>
          </div>
          <div className="flex flex-wrap gap-2 max-h-60 overflow-y-auto p-2">
            {currentNames.map((name, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm border border-gray-200"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
