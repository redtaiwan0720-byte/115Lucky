import React, { useState } from 'react';
import { Users, LayoutGrid, Shuffle, Download } from 'lucide-react';
import { motion } from 'motion/react';

interface GroupingProps {
  names: string[];
}

export default function Grouping({ names }: GroupingProps) {
  const [peoplePerGroup, setPeoplePerGroup] = useState(3);
  const [groups, setGroups] = useState<string[][]>([]);

  const handleGrouping = () => {
    if (names.length === 0) return;
    
    const shuffled = [...names].sort(() => Math.random() - 0.5);
    const result: string[][] = [];
    
    for (let i = 0; i < shuffled.length; i += peoplePerGroup) {
      result.push(shuffled.slice(i, i + peoplePerGroup));
    }
    
    setGroups(result);
  };

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm flex flex-wrap items-end gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <Users className="w-4 h-4" /> 每組人數
          </label>
          <input
            type="number"
            min="1"
            max={names.length || 1}
            value={peoplePerGroup}
            onChange={(e) => setPeoplePerGroup(parseInt(e.target.value) || 1)}
            className="w-32 px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
          />
        </div>
        <button
          onClick={handleGrouping}
          disabled={names.length === 0}
          className="px-8 py-2 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-all flex items-center gap-2 disabled:opacity-50"
        >
          <Shuffle className="w-4 h-4" /> 開始分組
        </button>
        <div className="ml-auto text-sm text-gray-500">
          總人數: <span className="font-bold text-indigo-600">{names.length}</span>
          {groups.length > 0 && (
            <> | 分為 <span className="font-bold text-indigo-600">{groups.length}</span> 組</>
          )}
        </div>
      </div>

      {/* Results Visualization */}
      {groups.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {groups.map((group, groupIdx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: groupIdx * 0.05 }}
              key={groupIdx}
              className="bg-white rounded-2xl border border-black/5 shadow-sm overflow-hidden flex flex-col"
            >
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Group {groupIdx + 1}</span>
                <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                  {group.length} 人
                </span>
              </div>
              <div className="p-4 flex-1 space-y-2">
                {group.map((name, nameIdx) => (
                  <div
                    key={nameIdx}
                    className="px-3 py-2 bg-gray-50 rounded-lg text-sm text-gray-700 border border-gray-100 flex items-center gap-2"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    {name}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="h-64 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-3xl">
          <LayoutGrid className="w-12 h-12 mb-2 opacity-20" />
          <p>尚未進行分組</p>
        </div>
      )}
    </div>
  );
}
