import React, { useState, useRef } from 'react';
import { Image as ImageIcon, Wand2, Download, RefreshCw, Upload, AlertCircle } from 'lucide-react';
import { editImage } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';

export default function ImageEditor() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setOriginalImage(event.target?.result as string);
        setEditedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!originalImage || !prompt.trim()) return;

    setIsProcessing(true);
    setError(null);
    try {
      const result = await editImage(originalImage, prompt, 'image/png');
      if (result) {
        setEditedImage(result);
      } else {
        setError('無法處理圖片，請稍後再試。');
      }
    } catch (err) {
      console.error(err);
      setError('發生錯誤，請檢查 API 金鑰或網路連線。');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadImage = () => {
    if (!editedImage) return;
    const link = document.createElement('a');
    link.href = editedImage;
    link.download = 'edited-image.png';
    link.click();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Upload/Preview Area */}
          <div className="w-full md:w-1/2 space-y-4">
            <div 
              onClick={() => !originalImage && fileInputRef.current?.click()}
              className={`relative aspect-square rounded-2xl border-2 border-dashed flex flex-col items-center justify-center overflow-hidden transition-all ${
                !originalImage ? 'border-gray-200 hover:border-indigo-400 cursor-pointer bg-gray-50' : 'border-transparent'
              }`}
            >
              {originalImage ? (
                <>
                  <img src={originalImage} alt="Original" className="w-full h-full object-cover" />
                  <button 
                    onClick={(e) => { e.stopPropagation(); setOriginalImage(null); setEditedImage(null); }}
                    className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <div className="text-center p-6">
                  <Upload className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">點擊或拖曳上傳圖片</p>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                className="hidden" 
                accept="image/*" 
              />
            </div>
          </div>

          {/* Controls Area */}
          <div className="w-full md:w-1/2 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Wand2 className="w-4 h-4 text-indigo-600" /> AI 編輯指令
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="例如：'加上復古濾鏡'、'把背景的人移除'、'把天空變成紫色'..."
                className="w-full h-32 p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-sm"
              />
            </div>

            <button
              onClick={handleEdit}
              disabled={isProcessing || !originalImage || !prompt.trim()}
              className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  AI 處理中...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  開始編輯
                </>
              )}
            </button>

            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm flex items-start gap-2 border border-red-100">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                {error}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Result Area */}
      <AnimatePresence>
        {editedImage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-emerald-500" /> 編輯結果
              </h3>
              <button
                onClick={downloadImage}
                className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                <Download className="w-4 h-4" /> 下載圖片
              </button>
            </div>
            <div className="aspect-video rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
              <img src={editedImage} alt="Edited" className="w-full h-full object-contain" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
