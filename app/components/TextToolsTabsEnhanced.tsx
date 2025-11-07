'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, CheckCircle2, Shield } from 'lucide-react';
import SortTextPanel from './SortTextPanelEnhanced';
import GrammarPanel from './GrammarPanelEnhanced';
import PlagiarismPanel from './PlagiarismPanelEnhanced';

type Tab = 'sort' | 'grammar' | 'plagiarism';

const tabs = [
  { id: 'sort' as Tab, label: 'Sort Text Lines', Icon: FileText, color: 'blue' },
  { id: 'grammar' as Tab, label: 'Grammar Check', Icon: CheckCircle2, color: 'green' },
  { id: 'plagiarism' as Tab, label: 'Plagiarism Detector', Icon: Shield, color: 'purple' },
];

export default function TextToolsTabs() {
  const [activeTab, setActiveTab] = useState<Tab>('sort');

  return (
    <div className="w-full max-w-7xl mx-auto">
      <motion.div
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Tabs Header */}
        <div className="flex border-b border-border bg-surface relative">
          {tabs.map(({ id, label, Icon, color }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`relative flex-1 px-6 py-5 text-sm font-medium transition-all duration-300 flex items-center justify-center space-x-3 group ${
                activeTab === id
                  ? `text-${color}-600 dark:text-${color}-400`
                  : 'text-text-secondary hover:text-text'
              }`}
            >
              <motion.div
                className="flex items-center space-x-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className={`w-5 h-5 ${activeTab === id ? `text-${color}-600 dark:text-${color}-400` : ''}`} />
                <span className="font-heading font-semibold">{label}</span>
              </motion.div>
              
              {activeTab === id && (
                <motion.div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-${color}-500 to-${color}-600`}
                  layoutId="activeTab"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'sort' && <SortTextPanel />}
              {activeTab === 'grammar' && <GrammarPanel />}
              {activeTab === 'plagiarism' && <PlagiarismPanel />}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
