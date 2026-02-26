import React, { useState } from 'react';
import { Users, Trophy, Image as ImageIcon, Database, Github } from 'lucide-react';
import DataSource from './components/DataSource';
import LuckyDraw from './components/LuckyDraw';
import Grouping from './components/Grouping';
import ImageEditor from './components/ImageEditor';
import { motion, AnimatePresence } from 'motion/react';

type Tab = 'source' | 'draw' | 'group' | 'image';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('source');
  const [names, setNames] = useState<string[]>([]);

  const tabs = [
    { id: 'source', label: '名單來源', icon: Database },
    { id: 'draw', label: '獎品抽籤', icon: Trophy },
    { id: 'group', label: '自動分組', icon: Users },
    { id: 'image', label: 'AI 圖片編輯', icon: ImageIcon },
  ] as const;

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-gray-900 font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                Lucky Studio
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Status</span>
                <span className="text-xs font-medium text-emerald-500 flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Ready to Draw
                </span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm">
        <div className="bg-white/90 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-2xl p-2 flex justify-around items-center">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`p-3 rounded-xl transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                  : 'text-gray-400 hover:bg-gray-100'
              }`}
            >
              <tab.icon className="w-6 h-6" />
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32 md:pb-8">
        <header className="mb-12 text-center md:text-left">
          <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">
            {tabs.find(t => t.id === activeTab)?.label}
          </h1>
          <p className="text-gray-500 max-w-2xl">
            {activeTab === 'source' && '上傳您的名單，開始進行抽籤或分組。支援 CSV 檔案與手動貼上。'}
            {activeTab === 'draw' && '隨機抽取幸運兒，支援動畫效果與重複中獎設定。'}
            {activeTab === 'group' && '自動將名單成員分配至不同小組，支援自定義每組人數。'}
            {activeTab === 'image' && '使用 Gemini 2.5 Flash Image 進行智慧圖片編輯。'}
          </p>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'source' && (
              <DataSource onNamesUpdate={setNames} currentNames={names} />
            )}
            {activeTab === 'draw' && (
              <LuckyDraw names={names} />
            )}
            {activeTab === 'group' && (
              <Grouping names={names} />
            )}
            {activeTab === 'image' && (
              <ImageEditor />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-200 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Trophy className="w-4 h-4" />
            <span>&copy; 2026 Lucky Studio. Designed for Designers.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <div className="h-4 w-px bg-gray-200" />
            <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">Version 1.0.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
