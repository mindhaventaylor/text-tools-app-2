'use client';

import { motion } from 'framer-motion';
import TextToolsTabs from './TextToolsTabsEnhanced';
import ThemeToggle from './ThemeToggle';
import { Sparkles, FileText, CheckCircle2, Shield, Zap, TrendingUp, Award } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const featureIcons = [
  { Icon: FileText, title: 'Sort Text', color: 'from-blue-500 to-cyan-500' },
  { Icon: CheckCircle2, title: 'Grammar Check', color: 'from-green-500 to-emerald-500' },
  { Icon: Shield, title: 'Plagiarism Check', color: 'from-purple-500 to-pink-500' }
];

export default function PremiumTextTools() {
  return (
    <div className="min-h-screen bg-surface transition-colors duration-300">
      <ThemeToggle />

      {/* Hero Section */}
      <motion.header
        className="relative bg-white dark:bg-gray-800 shadow-xl overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-purple-50 to-cyan-100 dark:from-indigo-900/20 dark:via-purple-900/20 dark:to-cyan-900/20 opacity-70" />
        
        {/* Premium Background Pattern */}
        <div 
          className="absolute inset-0 opacity-5 dark:opacity-10"
          style={{
            backgroundImage: `url('/imgs/premium_dashboard_bg_3.webp')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 py-16 sm:py-20">
          <motion.div className="text-center" variants={staggerContainer} initial="initial" animate="animate">
            {/* Animated Icon */}
            <motion.div
              className="mb-8 flex justify-center"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 bg-gradient-premium rounded-full blur-2xl opacity-50"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <div className="relative w-24 h-24 bg-gradient-premium rounded-full flex items-center justify-center shadow-2xl">
                  <Sparkles className="w-12 h-12 text-white" />
                </div>
              </div>
            </motion.div>

            {/* Title with Gradient */}
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl font-heading font-bold mb-6"
              variants={fadeInUp}
            >
              <span className="text-gradient">Text Tools Suite</span>
            </motion.h1>

            <motion.p
              className="text-xl sm:text-2xl text-text-secondary mb-12 max-w-3xl mx-auto font-medium"
              variants={fadeInUp}
            >
              Transform your text with professional-grade tools powered by AI and advanced algorithms
            </motion.p>

            {/* Feature Cards */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8"
              variants={staggerContainer}
            >
              {featureIcons.map(({ Icon, title, color }, index) => (
                <motion.div
                  key={title}
                  className="group relative p-6 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-300"
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-text">{title}</h3>
                </motion.div>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex justify-center space-x-8 text-sm sm:text-base"
              variants={fadeInUp}
            >
              {[
                { Icon: Zap, label: 'Lightning Fast', value: '< 1s' },
                { Icon: TrendingUp, label: 'Accuracy', value: '99%' },
                { Icon: Award, label: 'Premium Quality', value: 'Pro' }
              ].map(({ Icon, label, value }) => (
                <div key={label} className="flex items-center space-x-2 text-text-secondary">
                  <Icon className="w-5 h-5 text-primary" />
                  <span className="font-medium">{label}: <span className="text-primary font-semibold">{value}</span></span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.header>

      {/* Main Content */}
      <motion.main
        className="max-w-7xl mx-auto px-4 py-12"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <TextToolsTabs />
      </motion.main>

      {/* Footer */}
      <motion.footer
        className="mt-20 py-12 border-t border-border bg-white dark:bg-gray-800 relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        {/* Footer Background */}
        <div 
          className="absolute inset-0 opacity-5 dark:opacity-10"
          style={{
            backgroundImage: `url('/imgs/schema_markup_visual_8.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div className="mb-6">
            <motion.div
              className="w-20 h-20 mx-auto bg-gradient-premium rounded-full flex items-center justify-center shadow-lg"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <Sparkles className="w-10 h-10 text-white" />
            </motion.div>
          </div>

          <h3 className="text-xl font-heading font-semibold text-text mb-4">
            Text Tools Suite - Premium Edition
          </h3>
          <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
            Built with Next.js, TypeScript, Framer Motion, and Recharts. Powered by advanced AI and professional-grade algorithms.
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-sm text-text-secondary">
            {[
              'Real-time Grammar Checking',
              'Advanced Plagiarism Detection',
              'Smart Text Sorting',
              'Professional Analytics',
              'Dark Mode Support',
              'Premium Animations'
            ].map((feature) => (
              <motion.span
                key={feature}
                className="flex items-center space-x-1 px-3 py-1 rounded-full bg-surface"
                whileHover={{ scale: 1.05 }}
              >
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>{feature}</span>
              </motion.span>
            ))}
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
