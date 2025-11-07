'use client';

import { useState, useRef } from 'react';

type SortType = 'alphabetical' | 'reverse' | 'random' | 'length' | 'unique';

export default function SortTextPanel() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [sortType, setSortType] = useState<SortType>('alphabetical');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ lines: 0, words: 0, chars: 0 });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const calculateStats = (text: string) => {
    const lines = text.split('\n').filter(line => line.trim()).length;
    const words = text.split(/\s+/).filter(word => word.trim()).length;
    const chars = text.length;
    setStats({ lines, words, chars });
  };

  const handleSort = async () => {
    if (!inputText.trim()) {
      alert('Please enter some text to sort');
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
      } else {
        alert(data.error || 'Error sorting text');
      }
    } catch (error) {
      alert('Error processing request');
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

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    alert('Text copied to clipboard!');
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

  return (
    <div className="space-y-6">
      {/* Header with Icon */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center space-x-3 mb-2">
          <img 
            src="/imgs/text_tools_icons_4.jpg" 
            alt="Sort Text Icon" 
            className="w-12 h-12 object-contain"
          />
          <h2 className="text-2xl font-bold text-gray-900">Text Sorting Tool</h2>
        </div>
        <p className="text-gray-600">Sort your text lines alphabetically, randomly, or by custom criteria</p>
      </div>

      {/* Control Panel */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-100 space-y-4">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Sort by:</label>
            <select
              value={sortType}
              onChange={(e) => setSortType(e.target.value as SortType)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="alphabetical">Alphabetical (A-Z)</option>
              <option value="reverse">Reverse (Z-A)</option>
              <option value="random">Random</option>
              <option value="length">Line Length</option>
              <option value="unique">Remove Duplicates</option>
            </select>
          </div>
          
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={caseSensitive}
              onChange={(e) => setCaseSensitive(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm font-medium text-gray-700">Case Sensitive</span>
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleSort}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
          >
            {loading ? 'Processing...' : 'Sort Text'}
          </button>
          <button
            onClick={handleClear}
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
          >
            Clear
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            Upload File
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".txt"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      </div>

      {/* Text Areas */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Input Text
          </label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter text here (one line per entry)..."
            className="w-full h-80 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Sorted Output
            </label>
            {outputText && (
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="text-xs px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                >
                  Copy
                </button>
                <button
                  onClick={handleDownload}
                  className="text-xs px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                >
                  Download
                </button>
              </div>
            )}
          </div>
          <textarea
            value={outputText}
            readOnly
            placeholder="Sorted text will appear here..."
            className="w-full h-80 p-4 border border-gray-300 rounded-lg bg-gray-50 font-mono text-sm"
          />
        </div>
      </div>

      {/* Statistics */}
      {stats.lines > 0 && (
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Statistics</h3>
          <div className="flex gap-6 text-sm">
            <span className="text-gray-600">Lines: <strong>{stats.lines}</strong></span>
            <span className="text-gray-600">Words: <strong>{stats.words}</strong></span>
            <span className="text-gray-600">Characters: <strong>{stats.chars}</strong></span>
          </div>
        </div>
      )}
    </div>
  );
}
