'use client';

import { useState } from 'react';
import SortTextPanel from './SortTextPanel';
import GrammarPanel from './GrammarPanel';
import PlagiarismPanel from './PlagiarismPanel';

type Tab = 'sort' | 'grammar' | 'plagiarism';

export default function TextToolsTabs() {
  const [activeTab, setActiveTab] = useState<Tab>('sort');

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Tabs Header */}
        <div className="flex border-b border-gray-200 bg-gray-50">
          <button
            onClick={() => setActiveTab('sort')}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
              activeTab === 'sort'
                ? 'text-blue-600 border-b-2 border-blue-600 bg-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <span className="text-lg">📝</span>
            <span>Sort Text Lines</span>
            <img 
              src="/imgs/text_tools_icons_0.png" 
              alt="Sort Icon" 
              className="w-5 h-5 opacity-60"
            />
          </button>
          <button
            onClick={() => setActiveTab('grammar')}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
              activeTab === 'grammar'
                ? 'text-green-600 border-b-2 border-green-600 bg-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <span className="text-lg">✅</span>
            <span>Grammar Check</span>
            <img 
              src="/imgs/grammar_check_illustration_7.jpg" 
              alt="Grammar Check" 
              className="w-5 h-5 object-contain rounded opacity-60"
            />
          </button>
          <button
            onClick={() => setActiveTab('plagiarism')}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
              activeTab === 'plagiarism'
                ? 'text-purple-600 border-b-2 border-purple-600 bg-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <span className="text-lg">🔍</span>
            <span>Plagiarism Detector</span>
            <img 
              src="/imgs/plagiarism_detection_visual_9.jpg" 
              alt="Plagiarism Detection" 
              className="w-5 h-5 object-contain rounded opacity-60"
            />
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'sort' && <SortTextPanel />}
          {activeTab === 'grammar' && <GrammarPanel />}
          {activeTab === 'plagiarism' && <PlagiarismPanel />}
        </div>
      </div>
    </div>
  );
}
