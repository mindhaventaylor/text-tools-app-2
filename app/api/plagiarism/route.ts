import { NextRequest, NextResponse } from 'next/server';

interface PlagiarismMatch {
  source: string;
  similarity: number;
  matchedText: string;
  url?: string;
}

// Enhanced database of known texts for plagiarism checking
// In production, this could be expanded or replaced with a real database
const knownTexts = [
  {
    source: 'Wikipedia - Artificial Intelligence',
    text: 'Artificial intelligence is intelligence demonstrated by machines, in contrast to the natural intelligence displayed by humans and animals. Leading AI textbooks define the field as the study of intelligent agents.',
    url: 'https://en.wikipedia.org/wiki/Artificial_intelligence',
  },
  {
    source: 'Wikipedia - Machine Learning',
    text: 'Machine learning is a subset of artificial intelligence that provides systems the ability to automatically learn and improve from experience without being explicitly programmed.',
    url: 'https://en.wikipedia.org/wiki/Machine_learning',
  },
  {
    source: 'Wikipedia - Climate Change',
    text: 'Climate change refers to long-term shifts in temperatures and weather patterns. These shifts may be natural, but since the 1800s, human activities have been the main driver of climate change, primarily due to the burning of fossil fuels.',
    url: 'https://en.wikipedia.org/wiki/Climate_change',
  },
  {
    source: 'React Documentation',
    text: 'React is a JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called components. React makes it painless to create interactive UIs.',
    url: 'https://react.dev',
  },
  {
    source: 'Next.js Documentation',
    text: 'Next.js is a React framework for building full-stack web applications. You use React Components to build user interfaces, and Next.js for additional features and optimizations.',
    url: 'https://nextjs.org/docs',
  },
  {
    source: 'TypeScript Handbook',
    text: 'TypeScript is a strongly typed programming language that builds on JavaScript, giving you better tooling at any scale. TypeScript adds additional syntax to JavaScript to support a tighter integration with your editor.',
    url: 'https://www.typescriptlang.org/docs/handbook/intro.html',
  },
];

// Enhanced similarity calculation using TF-IDF-inspired approach
function calculateEnhancedSimilarity(text1: string, text2: string): number {
  const words1 = text1.toLowerCase().split(/\W+/).filter(w => w.length > 2);
  const words2 = text2.toLowerCase().split(/\W+/).filter(w => w.length > 2);
  
  if (words1.length === 0 || words2.length === 0) return 0;

  // Create word frequency maps
  const freq1 = new Map<string, number>();
  const freq2 = new Map<string, number>();
  
  words1.forEach(word => freq1.set(word, (freq1.get(word) || 0) + 1));
  words2.forEach(word => freq2.set(word, (freq2.get(word) || 0) + 1));

  // Calculate cosine similarity
  const allWords = new Set([...words1, ...words2]);
  let dotProduct = 0;
  let magnitude1 = 0;
  let magnitude2 = 0;

  allWords.forEach(word => {
    const f1 = freq1.get(word) || 0;
    const f2 = freq2.get(word) || 0;
    dotProduct += f1 * f2;
    magnitude1 += f1 * f1;
    magnitude2 += f2 * f2;
  });

  const similarity = magnitude1 && magnitude2 
    ? (dotProduct / (Math.sqrt(magnitude1) * Math.sqrt(magnitude2)))
    : 0;

  return Math.round(similarity * 100);
}

// N-gram based matching for phrase detection
function findMatchingNGrams(text1: string, text2: string, n: number = 5): string[] {
  const words1 = text1.toLowerCase().split(/\W+/).filter(w => w.length > 0);
  const words2 = text2.toLowerCase().split(/\W+/).filter(w => w.length > 0);
  const matches: string[] = [];
  const text2Lower = words2.join(' ');

  for (let i = 0; i <= words1.length - n; i++) {
    for (let len = n; len <= Math.min(10, words1.length - i); len++) {
      const phrase = words1.slice(i, i + len).join(' ');
      if (text2Lower.includes(phrase) && phrase.split(' ').length >= n) {
        matches.push(phrase);
        i += len - 1; // Skip ahead to avoid overlapping matches
        break;
      }
    }
  }

  return matches;
}

// Calculate sentence-level similarity
function calculateSentenceSimilarity(text1: string, text2: string): number {
  const sentences1 = text1.split(/[.!?]+/).filter(s => s.trim().length > 10);
  const sentences2 = text2.split(/[.!?]+/).filter(s => s.trim().length > 10);
  
  if (sentences1.length === 0 || sentences2.length === 0) return 0;

  let totalSimilarity = 0;
  let matchCount = 0;

  sentences1.forEach(s1 => {
    const similarities = sentences2.map(s2 => calculateEnhancedSimilarity(s1, s2));
    const maxSim = Math.max(...similarities);
    if (maxSim > 50) {
      totalSimilarity += maxSim;
      matchCount++;
    }
  });

  return matchCount > 0 ? Math.round(totalSimilarity / sentences1.length) : 0;
}

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Invalid text input' },
        { status: 400 }
      );
    }

    const wordCount = text.split(/\s+/).filter(w => w.trim()).length;

    if (wordCount < 10) {
      return NextResponse.json(
        { success: false, error: 'Text must contain at least 10 words for plagiarism detection' },
        { status: 400 }
      );
    }

    const matches: PlagiarismMatch[] = [];

    // Check against known texts using multiple similarity measures
    knownTexts.forEach((known) => {
      const wordSimilarity = calculateEnhancedSimilarity(text, known.text);
      const sentenceSimilarity = calculateSentenceSimilarity(text, known.text);
      
      // Weighted average of different similarity measures
      const combinedSimilarity = Math.round((wordSimilarity * 0.6) + (sentenceSimilarity * 0.4));
      
      if (combinedSimilarity > 25) { // Lower threshold for better detection
        const matchingPhrases = findMatchingNGrams(text, known.text, 4);
        const matchedText = matchingPhrases.length > 0 
          ? matchingPhrases[0]
          : text.substring(0, 100) + (text.length > 100 ? '...' : '');

        matches.push({
          source: known.source,
          similarity: combinedSimilarity,
          matchedText,
          url: known.url,
        });
      }
    });

    // Sort matches by similarity (highest first)
    matches.sort((a, b) => b.similarity - a.similarity);

    // Calculate overall uniqueness score
    const maxSimilarity = matches.length > 0 ? Math.max(...matches.map(m => m.similarity)) : 0;
    const uniquePercentage = Math.max(0, 100 - maxSimilarity);

    // Calculate overall plagiarism score
    const avgSimilarity = matches.length > 0
      ? matches.reduce((sum, m) => sum + m.similarity, 0) / matches.length
      : 0;
    const overallScore = Math.round(100 - avgSimilarity);

    return NextResponse.json({
      success: true,
      result: {
        overallScore,
        uniquePercentage,
        matches: matches.slice(0, 5), // Return top 5 matches
        wordCount,
        checkedAt: new Date().toISOString(),
        algorithm: 'Enhanced TF-IDF + N-gram + Sentence Similarity',
      },
    });
  } catch (error) {
    console.error('Plagiarism API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to check plagiarism' },
      { status: 500 }
    );
  }
}
