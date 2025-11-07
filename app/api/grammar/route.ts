import { NextRequest, NextResponse } from 'next/server';

interface GrammarIssue {
  type: 'spelling' | 'grammar' | 'punctuation' | 'style';
  message: string;
  position: { start: number; end: number };
  suggestion?: string;
  severity: 'error' | 'warning' | 'info';
}

interface LanguageToolMatch {
  message: string;
  shortMessage: string;
  offset: number;
  length: number;
  replacements: Array<{ value: string }>;
  context: {
    text: string;
    offset: number;
    length: number;
  };
  rule: {
    id: string;
    category: {
      id: string;
      name: string;
    };
    issueType: string;
  };
}

interface LanguageToolResponse {
  matches: LanguageToolMatch[];
  language: {
    name: string;
    code: string;
  };
}

async function checkWithLanguageTool(text: string): Promise<GrammarIssue[]> {
  try {
    const response = await fetch('https://api.languagetoolplus.com/v2/check', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json',
      },
      body: new URLSearchParams({
        text: text,
        language: 'en-US',
        enabledOnly: 'false',
      }),
    });

    if (!response.ok) {
      throw new Error(`LanguageTool API error: ${response.status}`);
    }

    const data: LanguageToolResponse = await response.json();
    
    return data.matches.map((match): GrammarIssue => {
      // Determine issue type based on category
      let type: GrammarIssue['type'] = 'grammar';
      let severity: GrammarIssue['severity'] = 'warning';
      
      const categoryId = match.rule.category.id.toLowerCase();
      const issueType = match.rule.issueType.toLowerCase();
      
      if (categoryId.includes('typo') || issueType.includes('misspelling')) {
        type = 'spelling';
        severity = 'error';
      } else if (categoryId.includes('punctuation')) {
        type = 'punctuation';
        severity = 'warning';
      } else if (categoryId.includes('style') || issueType.includes('style')) {
        type = 'style';
        severity = 'info';
      } else if (issueType.includes('grammar')) {
        type = 'grammar';
        severity = 'error';
      }

      return {
        type,
        message: match.message,
        position: {
          start: match.offset,
          end: match.offset + match.length,
        },
        suggestion: match.replacements.length > 0 ? match.replacements[0].value : undefined,
        severity,
      };
    });
  } catch (error) {
    console.error('LanguageTool API error:', error);
    // Return empty array if API fails (graceful degradation)
    return [];
  }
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

    // Check with LanguageTool API
    const issues = await checkWithLanguageTool(text);

    // Calculate statistics
    const words = text.split(/\s+/).filter(w => w.trim());
    const words_count = words.length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim());
    const sentences_count = sentences.length;
    
    // Simple readability score (Flesch Reading Ease approximation)
    const avgWordsPerSentence = sentences_count > 0 ? words_count / sentences_count : 0;
    const avgSyllablesPerWord = words.reduce((sum, word) => {
      // Rough syllable count
      const syllables = word.toLowerCase().replace(/[^a-z]/g, '').match(/[aeiouy]+/g)?.length || 1;
      return sum + syllables;
    }, 0) / (words_count || 1);
    
    const fleschScore = 206.835 - 1.015 * avgWordsPerSentence - 84.6 * avgSyllablesPerWord;
    let readabilityScore = Math.round(Math.max(0, Math.min(100, fleschScore)));

    // Calculate overall score
    const errorWeight = 10;
    const warningWeight = 5;
    const infoWeight = 2;
    
    const totalDeductions = issues.reduce((sum, issue) => {
      if (issue.severity === 'error') return sum + errorWeight;
      if (issue.severity === 'warning') return sum + warningWeight;
      return sum + infoWeight;
    }, 0);

    const score = Math.max(0, Math.min(100, 100 - totalDeductions));

    return NextResponse.json({
      success: true,
      result: {
        score,
        issues,
        text,
        stats: {
          totalWords: words_count,
          totalSentences: sentences_count,
          readabilityScore,
        },
        poweredBy: 'LanguageTool API',
      },
    });
  } catch (error) {
    console.error('Grammar API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to check grammar' },
      { status: 500 }
    );
  }
}
