'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, AlertTriangle, Loader2, ExternalLink, TrendingUp, FileText, Target, BarChart3 } from 'lucide-react';
import CircularProgress from './CircularProgress';
import SimplePieChart from './SimplePieChart';
import SimpleBarChart from './SimpleBarChart';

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

const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#3B82F6'];

export default function PlagiarismPanel() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<PlagiarismResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    if (!inputText.trim()) {
      return;
    }

    if (inputText.split(/\s+/).length < 10) {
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
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-500';
    if (score >= 70) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getSimilarityColor = (similarity: number) => {
    if (similarity >= 80) return 'from-red-500 to-red-600';
    if (similarity >= 50) return 'from-yellow-500 to-orange-500';
    return 'from-green-500 to-emerald-500';
  };

  const getSimilarityBadgeColor = (similarity: number) => {
    if (similarity >= 80) return 'bg-red-500';
    if (similarity >= 50) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  // Prepare chart data
  const scoreData = result ? [
    {
      name: 'Uniqueness',
      value: result.uniquePercentage,
      fill: result.uniquePercentage >= 90 ? '#10B981' : result.uniquePercentage >= 70 ? '#F59E0B' : '#EF4444',
    },
  ] : [];

  const matchesData = result?.matches.map((match, index) => ({
    name: match.source.slice(0, 20) + (match.source.length > 20 ? '...' : ''),
    value: match.similarity,
    color: COLORS[index % COLORS.length],
  })) || [];

  const pieData = result ? [
    { name: 'Unique', value: result.uniquePercentage, color: '#10B981' },
    { name: 'Similar', value: 100 - result.uniquePercentage, color: '#EF4444' },
  ] : [];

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
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-text">Plagiarism Detector</h2>
        </motion.div>
        <p className="text-text-secondary text-lg">Advanced plagiarism detection with similarity analysis</p>
      </div>

      {/* Control Panel */}
      <motion.div
        className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-xl border border-border"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <motion.button
          onClick={handleCheck}
          disabled={loading || inputText.split(/\s+/).length < 10}
          className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center space-x-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Shield className="w-5 h-5" />}
          <span>{loading ? 'Checking...' : 'Check Plagiarism'}</span>
        </motion.button>
        <p className="text-xs text-text-secondary mt-3 flex items-center space-x-1">
          <AlertTriangle className="w-4 h-4" />
          <span>Minimum 10 words required for plagiarism detection</span>
        </p>
      </motion.div>

      {/* Text Input */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <label className="block text-sm font-semibold text-text mb-3">
          Enter Text to Check
        </label>
        <motion.textarea
          value={inputText}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setInputText(e.target.value)}
          placeholder="Type or paste your text here for comprehensive plagiarism detection..."
          className="w-full h-64 p-4 border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-surface text-text shadow-inner transition-all"
          whileFocus={{ scale: 1.01 }}
        />
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {/* Score Dashboard */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Score Gauge */}
              <motion.div
                className="bg-white dark:bg-gray-800 border border-border rounded-xl p-6 shadow-lg"
                whileHover={{ y: -5, shadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
              >
                <h3 className="text-lg font-heading font-semibold text-text mb-6 flex items-center space-x-2">
                  <Target className="w-5 h-5" />
                  <span>Uniqueness Score</span>
                </h3>
                <div className="flex items-center justify-center py-4">
                  <CircularProgress value={result.uniquePercentage} size={200} strokeWidth={12} />
                </div>
                <p className="text-center text-sm text-text-secondary mt-4">
                  {result.matches.length === 0 ? 'No plagiarism detected!' : `${result.matches.length} potential match(es) found`}
                </p>
              </motion.div>

              {/* Statistics Cards */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Words', value: result.wordCount, color: 'from-blue-500 to-cyan-500', Icon: FileText },
                  { label: 'Unique', value: `${result.uniquePercentage}%`, color: 'from-green-500 to-emerald-500', Icon: Target },
                  { label: 'Matches', value: result.matches.length, color: 'from-purple-500 to-pink-500', Icon: BarChart3 },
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
                    <div className="text-2xl font-bold">{value}</div>
                    <div className="text-xs opacity-90 font-medium">{label}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Pie Chart - Unique vs Similar */}
              <motion.div
                className="bg-white dark:bg-gray-800 border border-border rounded-xl p-6 shadow-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h3 className="text-lg font-heading font-semibold text-text mb-4">Content Analysis</h3>
                <SimplePieChart data={pieData} size={200} />
              </motion.div>

              {/* Bar Chart - Match Similarities */}
              {matchesData.length > 0 && (
                <motion.div
                  className="bg-white dark:bg-gray-800 border border-border rounded-xl p-6 shadow-lg"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <h3 className="text-lg font-heading font-semibold text-text mb-4">Match Confidence</h3>
                  <SimpleBarChart data={matchesData} height={250} />
                </motion.div>
              )}
            </div>

            {/* Matches List */}
            {result.matches.length > 0 && (
              <motion.div
                className="bg-white dark:bg-gray-800 border border-border rounded-xl p-6 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3 className="text-lg font-heading font-semibold text-text mb-4">Potential Matches</h3>
                <div className="space-y-4">
                  {result.matches.map((match, index) => (
                    <motion.div
                      key={index}
                      className="border-2 border-border rounded-xl p-5 hover:shadow-lg transition-all"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-heading font-semibold text-text text-lg">{match.source}</h4>
                          {match.url && (
                            <a
                              href={match.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-blue-500 hover:text-blue-600 flex items-center space-x-1 mt-1"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span className="hover:underline">{match.url}</span>
                            </a>
                          )}
                        </div>
                        <motion.div
                          className={`w-20 h-20 rounded-xl flex flex-col items-center justify-center ${getSimilarityBadgeColor(match.similarity)} text-white font-bold shadow-lg`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          <span className="text-2xl">{match.similarity}%</span>
                          <span className="text-xs opacity-80">Match</span>
                        </motion.div>
                      </div>
                      <div className="bg-surface p-4 rounded-lg border border-border">
                        <p className="text-sm text-text-secondary italic leading-relaxed">"{match.matchedText}"</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Timestamp */}
            <div className="flex items-center justify-end space-x-2 text-xs text-text-secondary">
              <FileText className="w-4 h-4" />
              <span>Checked at: {new Date(result.checkedAt).toLocaleString()}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
