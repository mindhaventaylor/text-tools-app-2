import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { text, sortType, caseSensitive } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Invalid text input' },
        { status: 400 }
      );
    }

    let lines = text.split('\n');
    let sortedLines: string[] = [];

    switch (sortType) {
      case 'alphabetical':
        sortedLines = caseSensitive
          ? [...lines].sort()
          : [...lines].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
        break;

      case 'reverse':
        sortedLines = caseSensitive
          ? [...lines].sort().reverse()
          : [...lines].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase())).reverse();
        break;

      case 'random':
        sortedLines = [...lines].sort(() => Math.random() - 0.5);
        break;

      case 'length':
        sortedLines = [...lines].sort((a, b) => a.length - b.length);
        break;

      case 'unique':
        const seen = new Set<string>();
        sortedLines = lines.filter(line => {
          const key = caseSensitive ? line : line.toLowerCase();
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
        break;

      default:
        sortedLines = [...lines];
    }

    return NextResponse.json({
      success: true,
      sortedText: sortedLines.join('\n'),
      originalLineCount: lines.length,
      sortedLineCount: sortedLines.length,
    });
  } catch (error) {
    console.error('Sort API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to sort text' },
      { status: 500 }
    );
  }
}
