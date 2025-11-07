'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpDown, ArrowDownUp, Shuffle, Ruler, Copy, Download, Upload, Trash2, Loader2, FileText, BarChart3 } from 'lucide-react';
import SimpleBarChart from './SimpleBarChart';

type SortType = 'alphabetical' | 'reverse' | 'random' | 'length' | 'unique';

const sortOptions = [
  { value: 'alphabetical', label: 'Alphabetical (A-Z)', Icon: ArrowUpDown, color: '#3B82F6' },
  { value: 'reverse', label: 'Reverse (Z-A)', Icon: ArrowDownUp, color: '#8B5CF6' },
  { value: 'random', label: 'Random Shuffle', Icon: Shuffle, color: '#06B6D4' },
  { value: 'length', label: 'Line Length', Icon: Ruler, color: '#10B981' },
  { value: 'unique', label: 'Remove Duplicates', Icon: FileText, color: '#F59E0B' },
];

export default function SortTextPanel() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [sortType, setSortType] = useState<SortType>('alphabetical');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ lines: 0, words: 0, chars: 0 });
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const calculateStats = (text: string) => {
    const lines = text.split('\n').filter(line => line.trim()).length;
    const words = text.split(/\s+/).filter(word => word.trim()).length;
    const chars = text.length;
    setStats({ lines, words, chars });
  };

  const handleSort = async () => {
    if (!inputText.trim()) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/sort', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText, sortType, caseSensitive }),
      });

      const data = await response.json();
      if (data.success) {
        setOutputText(data.sortedText);
        calculateStats(data.sortedText);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setStats({ lines: 0, words: 0, chars: 0 });
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([outputText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sorted-text.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setInputText(text);
      };
      reader.readAsText(file);
    }
  };

  const chartData = [
    { name: 'Lines', value: stats.lines, color: '#3B82F6' },
    { name: 'Words', value: stats.words, color: '#8B5CF6' },
    { name: 'Chars', value: stats.chars / 10, color: '#06B6D4' }, // Scaled for visualization
  ];

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          className="flex items-center justify-center space-x-3 mb-3"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-text">Text Sorting Tool</h2>
        </motion.div>
        <p className="text-text-secondary text-lg">Professional text sorting with advanced options and analytics</p>
      </div>

      {/* Sort Type Selection */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-5 gap-3"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {sortOptions.map(({ value, label, Icon, color }) => (
          <motion.button
            key={value}
            onClick={() => setSortType(value as SortType)}
            className={`p-4 rounded-xl border-2 transition-all duration-300 ${
              sortType === value
                ? 'border-primary bg-gradient-premium text-white shadow-lg'
                : 'border-border bg-surface text-text hover:border-primary hover:shadow-md'
            }`}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon className="w-6 h-6 mx-auto mb-2" />
            <span className="text-xs font-medium block">{label}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Control Panel */}
      <motion.div
        className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 p-6 rounded-xl border border-border space-y-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex flex-wrap gap-4 items-center">
          <motion.label
            className="flex items-center gap-3 cursor-pointer px-4 py-2 rounded-lg bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
            whileHover={{ scale: 1.02 }}
          >
            <input
              type="checkbox"
              checked={caseSensitive}
              onChange={(e) => setCaseSensitive(e.target.checked)}
              className="w-5 h-5 text-primary rounded focus:ring-2 focus:ring-primary"
            />
            <span className="text-sm font-medium text-text">Case Sensitive</span>
          </motion.label>
        </div>

        <div className="flex flex-wrap gap-3">
          <motion.button
            onClick={handleSort}
            disabled={loading || !inputText.trim()}
            className="px-6 py-3 bg-gradient-premium text-white rounded-lg font-medium hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowUpDown className="w-5 h-5" />}
            <span>{loading ? 'Processing...' : 'Sort Text'}</span>
          </motion.button>

          <motion.button
            onClick={handleClear}
            className="px-6 py-3 bg-surface border-2 border-border text-text rounded-lg font-medium hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-500 transition-all flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Trash2 className="w-5 h-5" />
            <span>Clear</span>
          </motion.button>

          <motion.button
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-3 bg-surface border-2 border-border text-text rounded-lg font-medium hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-500 transition-all flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Upload className="w-5 h-5" />
            <span>Upload File</span>
          </motion.button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".txt"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      </motion.div>

      {/* Text Areas */}
      <motion.div
        className="grid md:grid-cols-2 gap-6"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div>
          <label className="block text-sm font-semibold text-text mb-3">
            Input Text
          </label>
          <motion.textarea
            value={inputText}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setInputText(e.target.value)}
            placeholder="Enter text here (one line per entry)..."
            className="w-full h-96 p-4 border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-surface text-text font-mono text-sm shadow-inner transition-all"
            whileFocus={{ scale: 1.01 }}
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="block text-sm font-semibold text-text">
              Sorted Output
            </label>
            <AnimatePresence>
              {outputText && (
                <motion.div
                  className="flex gap-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <motion.button
                    onClick={handleCopy}
                    className="text-xs px-4 py-2 bg-surface border border-border text-text rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-500 transition-all flex items-center space-x-1"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </motion.button>
                  <motion.button
                    onClick={handleDownload}
                    className="text-xs px-4 py-2 bg-surface border border-border text-text rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-500 transition-all flex items-center space-x-1"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <motion.textarea
            value={outputText}
            readOnly
            placeholder="Sorted text will appear here..."
            className="w-full h-96 p-4 border-2 border-border rounded-xl bg-surface text-text font-mono text-sm shadow-inner"
          />
        </div>
      </motion.div>

      {/* Statistics with Chart */}
      <AnimatePresence>
        {stats.lines > 0 && (
          <motion.div
            className="grid md:grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Lines', value: stats.lines, color: 'from-blue-500 to-cyan-500', Icon: FileText },
                { label: 'Words', value: stats.words, color: 'from-purple-500 to-pink-500', Icon: BarChart3 },
                { label: 'Chars', value: stats.chars, color: 'from-green-500 to-emerald-500', Icon: Ruler },
              ].map(({ label, value, color, Icon }, index) => (
                <motion.div
                  key={label}
                  className={`p-4 rounded-xl bg-gradient-to-br ${color} text-white shadow-lg`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <Icon className="w-6 h-6 mb-2 opacity-80" />
                  <div className="text-3xl font-bold">{value.toLocaleString()}</div>
                  <div className="text-sm opacity-90 font-medium">{label}</div>
                </motion.div>
              ))}
            </div>

            {/* Chart */}
            <motion.div
              className="p-6 rounded-xl bg-surface border border-border shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <h3 className="text-sm font-semibold text-text mb-4 flex items-center space-x-2">
                <BarChart3 className="w-5 h-5" />
                <span>Text Analytics</span>
              </h3>
              <SimpleBarChart data={chartData} height={200} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
