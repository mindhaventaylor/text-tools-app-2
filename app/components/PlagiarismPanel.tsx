'use client';

import { useState } from 'react';

interface PlagiarismMatch {
  source: string;
  similarity: number;
  matchedText: string;
  url?: string;
}

interface PlagiarismResult {
  overallScore: number;
  uniquePercentage: number;
  matches: PlagiarismMatch[];
  wordCount: number;
  checkedAt: string;
}

export default function PlagiarismPanel() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<PlagiarismResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    if (!inputText.trim()) {
      alert('Please enter some text to check');
      return;
    }

    if (inputText.split(/\s+/).length < 10) {
      alert('Please enter at least 10 words for plagiarism detection');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/plagiarism', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data.result);
      } else {
        alert(data.error || 'Error checking plagiarism');
      }
    } catch (error) {
      alert('Error processing request');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSimilarityColor = (similarity: number) => {
    if (similarity >= 80) return 'bg-red-500';
    if (similarity >= 50) return 'bg-yellow-500';
    return 'bg-green-500';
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
          {loading ? 'Checking...' : 'Check Plagiarism'}
        </button>
        <p className="text-xs text-gray-600 mt-2">
          Minimum 10 words required for plagiarism detection
        </p>
      </div>

      {/* Text Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Enter Text to Check
        </label>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type or paste your text here for plagiarism detection..."
          className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-4">
          {/* Score Card */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Uniqueness Score</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {result.matches.length === 0 ? 'No plagiarism detected!' : `${result.matches.length} potential match(es) found`}
                </p>
              </div>
              <div className={`text-5xl font-bold ${getScoreColor(result.uniquePercentage)}`}>
                {result.uniquePercentage}%
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`absolute top-0 left-0 h-full ${
                  result.uniquePercentage >= 90 ? 'bg-green-500' :
                  result.uniquePercentage >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
                style={{ width: `${result.uniquePercentage}%` }}
              />
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-gray-200">
              <div>
                <p className="text-sm text-gray-600">Word Count</p>
                <p className="text-xl font-semibold text-gray-800">{result.wordCount}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Unique Content</p>
                <p className="text-xl font-semibold text-gray-800">{result.uniquePercentage}%</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Matches Found</p>
                <p className="text-xl font-semibold text-gray-800">{result.matches.length}</p>
              </div>
            </div>
          </div>

          {/* Matches List */}
          {result.matches.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Potential Matches</h3>
              <div className="space-y-4">
                {result.matches.map((match, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium text-gray-800">{match.source}</h4>
                        {match.url && (
                          <a
                            href={match.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-blue-600 hover:underline"
                          >
                            {match.url}
                          </a>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-16 h-16 rounded-full flex items-center justify-center ${getSimilarityColor(match.similarity)} text-white font-bold`}
                        >
                          {match.similarity}%
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded border border-gray-200">
                      <p className="text-sm text-gray-700 italic">"{match.matchedText}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Checked At */}
          <div className="text-xs text-gray-500 text-right">
            Checked at: {new Date(result.checkedAt).toLocaleString()}
          </div>
        </div>
      )}
    </div>
  );
}
