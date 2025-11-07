# Text Tools Suite

A comprehensive Next.js application that clones CodeBeautify.org's sort-text-lines functionality with enhanced grammar and plagiarism detection features.

## Features

### 1. Sort Text Lines
- Alphabetical sorting (A-Z)
- Reverse sorting (Z-A)
- Random shuffle
- Sort by line length
- Remove duplicate lines
- Case-sensitive sorting option
- File upload/download support
- Real-time text statistics

### 2. Grammar Check (Powered by LanguageTool API)
- Real-time spelling error detection
- Advanced grammar pattern checking
- Punctuation validation
- Style suggestions
- Readability score (Flesch Reading Ease)
- Comprehensive issue reporting with severity levels
- **API**: Uses LanguageTool's free public API (20 requests/minute limit)

### 3. Plagiarism Detection (Enhanced Algorithm)
- Advanced text similarity analysis using TF-IDF and cosine similarity
- N-gram phrase matching for precise detection
- Sentence-level similarity scoring
- Match detection against curated knowledge base
- Uniqueness percentage calculation
- Source attribution with URLs
- Visual similarity indicators
- **Algorithm**: TF-IDF + N-gram + Sentence Similarity

## Technology Stack

- **Framework**: Next.js 13.5.6
- **Language**: TypeScript
- **Styling**: TailwindCSS 3
- **Runtime**: Node.js
- **Grammar API**: LanguageTool (https://languagetool.org)
- **Plagiarism Algorithm**: Custom TF-IDF + N-gram implementation

## Installation

```bash
cd text-tools-app
npm install
```

## Development

```bash
npm run dev
```

Visit http://localhost:3000

## Build & Production

```bash
npm run build
npm start
```

## Project Structure

```
text-tools-app/
├── app/
│   ├── api/
│   │   ├── sort/route.ts           # Sort API endpoint
│   │   ├── grammar/route.ts        # Grammar check endpoint
│   │   └── plagiarism/route.ts     # Plagiarism detection endpoint
│   ├── components/
│   │   ├── TextToolsTabs.tsx       # Main tabbed interface
│   │   ├── SortTextPanel.tsx       # Sort functionality UI
│   │   ├── GrammarPanel.tsx        # Grammar check UI
│   │   └── PlagiarismPanel.tsx     # Plagiarism detection UI
│   ├── layout.tsx                  # Root layout
│   ├── page.tsx                    # Home page
│   └── globals.css                 # Global styles
├── public/                         # Static assets
├── next.config.js                  # Next.js configuration
├── tailwind.config.js              # TailwindCSS configuration
└── package.json                    # Dependencies
```

## API Endpoints

### POST /api/sort
Sorts text lines based on specified criteria.

**Request Body:**
```json
{
  "text": "line1\nline2\nline3",
  "sortType": "alphabetical|reverse|random|length|unique",
  "caseSensitive": false
}
```

### POST /api/grammar
Analyzes text for grammar, spelling, and style issues using LanguageTool API.

**Request Body:**
```json
{
  "text": "Your text here"
}
```

**Response:**
```json
{
  "success": true,
  "result": {
    "score": 85,
    "issues": [/* array of detected issues */],
    "stats": {
      "totalWords": 50,
      "totalSentences": 3,
      "readabilityScore": 75
    },
    "poweredBy": "LanguageTool API"
  }
}
```

**Note**: Uses LanguageTool's free public API with rate limits (20 requests/minute). No API key required for basic usage.

### POST /api/plagiarism
Checks text for plagiarism using advanced similarity algorithms.

**Request Body:**
```json
{
  "text": "Your text here (minimum 10 words)"
}
```

**Response:**
```json
{
  "success": true,
  "result": {
    "overallScore": 70,
    "uniquePercentage": 75,
    "matches": [/* array of potential matches */],
    "wordCount": 25,
    "algorithm": "Enhanced TF-IDF + N-gram + Sentence Similarity"
  }
}
```

**Algorithm Details**:
- **TF-IDF**: Term frequency-inverse document frequency for word importance
- **Cosine Similarity**: Measures document vector similarity
- **N-gram Matching**: Detects copied phrases (4+ word sequences)
- **Sentence-level Analysis**: Compares individual sentences for precision

## Deployment

This application can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- Any Node.js hosting platform

For Vercel deployment:
```bash
vercel deploy
```

## License

MIT

