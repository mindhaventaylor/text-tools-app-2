'use client';

import { useState } from 'react';

interface GrammarIssue {
  type: 'spelling' | 'grammar' | 'punctuation' | 'style';
  message: string;
  position: { start: number; end: number };
  suggestion?: string;
  severity: 'error' | 'warning' | 'info';
}

interface GrammarResult {
  score: number;
  issues: GrammarIssue[];
  text: string;
  stats: {
    totalWords: number;
    totalSentences: number;
    readabilityScore: number;
  };
}

export default function GrammarPanel() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<GrammarResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    if (!inputText.trim()) {
      alert('Please enter some text to check');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/grammar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data.result);
      } else {
        alert(data.error || 'Error checking grammar');
      }
    } catch (error) {
      alert('Error processing request');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'error': return 'bg-red-100 border-red-300 text-red-800';
      case 'warning': return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'info': return 'bg-blue-100 border-blue-300 text-blue-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <button
          onClick={handleCheck}
          disabled={loading}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
        >
          {loading ? 'Analyzing...' : 'Check Grammar'}
        </button>
      </div>

      {/* Text Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Enter Text to Check
        </label>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type or paste your text here for grammar checking..."
          className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-4">
          {/* Score Card */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Grammar Score</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {result.issues.length === 0 ? 'Excellent! No issues found.' : `${result.issues.length} issue(s) detected`}
                </p>
              </div>
              <div className={`text-5xl font-bold ${getScoreColor(result.score)}`}>
                {result.score}%
              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-gray-200">
              <div>
                <p className="text-sm text-gray-600">Words</p>
                <p className="text-xl font-semibold text-gray-800">{result.stats.totalWords}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Sentences</p>
                <p className="text-xl font-semibold text-gray-800">{result.stats.totalSentences}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Readability</p>
                <p className="text-xl font-semibold text-gray-800">{result.stats.readabilityScore}%</p>
              </div>
            </div>
          </div>

          {/* Issues List */}
          {result.issues.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Issues Detected</h3>
              <div className="space-y-3">
                {result.issues.map((issue, index) => (
                  <div
                    key={index}
                    className={`p-4 border rounded-lg ${getSeverityColor(issue.severity)}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold uppercase">{issue.type}</span>
                          <span className="text-xs">•</span>
                          <span className="text-xs capitalize">{issue.severity}</span>
                        </div>
                        <p className="text-sm font-medium mb-2">{issue.message}</p>
                        {issue.suggestion && (
                          <p className="text-sm">
                            <span className="font-medium">Suggestion:</span> {issue.suggestion}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
