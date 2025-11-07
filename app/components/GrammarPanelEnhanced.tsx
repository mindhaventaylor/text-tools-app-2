'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info, Loader2, TrendingUp, FileText, BookOpen } from 'lucide-react';
import CircularProgress from './CircularProgress';
import SimplePieChart from './SimplePieChart';
import SimpleBarChart from './SimpleBarChart';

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

const COLORS = {
  spelling: '#EF4444',
  grammar: '#F59E0B',
  punctuation: '#3B82F6',
  style: '#8B5CF6',
  error: '#DC2626',
  warning: '#F59E0B',
  info: '#3B82F6',
};

export default function GrammarPanel() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<GrammarResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    if (!inputText.trim()) {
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
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'error': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'error': return 'bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-700 text-red-800 dark:text-red-200';
      case 'warning': return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700 text-yellow-800 dark:text-yellow-200';
      default: return 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700 text-blue-800 dark:text-blue-200';
    }
  };

  // Prepare chart data
  const issuesByType = result ? {
    spelling: result.issues.filter(i => i.type === 'spelling').length,
    grammar: result.issues.filter(i => i.type === 'grammar').length,
    punctuation: result.issues.filter(i => i.type === 'punctuation').length,
    style: result.issues.filter(i => i.type === 'style').length,
  } : null;

  const pieData = issuesByType ? [
    { name: 'Spelling', value: issuesByType.spelling, color: COLORS.spelling },
    { name: 'Grammar', value: issuesByType.grammar, color: COLORS.grammar },
    { name: 'Punctuation', value: issuesByType.punctuation, color: COLORS.punctuation },
    { name: 'Style', value: issuesByType.style, color: COLORS.style },
  ].filter(item => item.value > 0) : [];

  const scoreData = result ? [
    {
      name: 'Score',
      value: result.score,
      fill: result.score >= 80 ? '#10B981' : result.score >= 60 ? '#F59E0B' : '#EF4444',
    },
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
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
            <CheckCircle2 className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-text">Grammar Check</h2>
        </motion.div>
        <p className="text-text-secondary text-lg">AI-powered grammar and style analysis with detailed insights</p>
      </div>

      {/* Control Panel */}
      <motion.div
        className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border border-border"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <motion.button
          onClick={handleCheck}
          disabled={loading || !inputText.trim()}
          className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center space-x-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />}
          <span>{loading ? 'Analyzing...' : 'Check Grammar'}</span>
        </motion.button>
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
          placeholder="Type or paste your text here for comprehensive grammar and style analysis..."
          className="w-full h-64 p-4 border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-surface text-text shadow-inner transition-all"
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
                  <TrendingUp className="w-5 h-5" />
                  <span>Grammar Score</span>
                </h3>
                <div className="flex items-center justify-center py-4">
                  <CircularProgress value={result.score} size={200} strokeWidth={12} />
                </div>
                <p className="text-center text-sm text-text-secondary mt-4">
                  {result.issues.length === 0 ? 'Excellent! No issues found.' : `${result.issues.length} issue(s) detected`}
                </p>
              </motion.div>

              {/* Statistics Cards */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Words', value: result.stats.totalWords, color: 'from-blue-500 to-cyan-500', Icon: FileText },
                  { label: 'Sentences', value: result.stats.totalSentences, color: 'from-purple-500 to-pink-500', Icon: BookOpen },
                  { label: 'Readability', value: `${result.stats.readabilityScore}%`, color: 'from-green-500 to-emerald-500', Icon: TrendingUp },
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
            {pieData.length > 0 && (
              <div className="grid md:grid-cols-2 gap-6">
                {/* Pie Chart - Error Distribution */}
                <motion.div
                  className="bg-white dark:bg-gray-800 border border-border rounded-xl p-6 shadow-lg"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <h3 className="text-lg font-heading font-semibold text-text mb-4">Error Distribution</h3>
                  <SimplePieChart data={pieData} size={200} />
                </motion.div>

                {/* Bar Chart - Issue Type Counts */}
                <motion.div
                  className="bg-white dark:bg-gray-800 border border-border rounded-xl p-6 shadow-lg"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <h3 className="text-lg font-heading font-semibold text-text mb-4">Issue Analysis</h3>
                  <SimpleBarChart data={pieData} height={250} />
                </motion.div>
              </div>
            )}

            {/* Issues List */}
            {result.issues.length > 0 && (
              <motion.div
                className="bg-white dark:bg-gray-800 border border-border rounded-xl p-6 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3 className="text-lg font-heading font-semibold text-text mb-4">Issues Detected</h3>
                <div className="space-y-3">
                  {result.issues.map((issue, index) => (
                    <motion.div
                      key={index}
                      className={`p-4 border-2 rounded-xl ${getSeverityColor(issue.severity)}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex items-start gap-3">
                        {getSeverityIcon(issue.severity)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold uppercase tracking-wide">{issue.type}</span>
                            <span className="text-xs">•</span>
                            <span className="text-xs capitalize font-medium">{issue.severity}</span>
                          </div>
                          <p className="text-sm font-medium mb-2">{issue.message}</p>
                          {issue.suggestion && (
                            <div className="mt-2 p-2 bg-white/50 dark:bg-gray-900/50 rounded-lg">
                              <p className="text-sm">
                                <span className="font-semibold">Suggestion:</span> {issue.suggestion}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
