# API Integration Information

## Grammar Checking - LanguageTool

### Service
- **Provider**: LanguageTool
- **Website**: https://languagetool.org
- **API Endpoint**: https://api.languagetoolplus.com/v2/check
- **Type**: Public API
- **Cost**: Free (with rate limits)

### Rate Limits
- **Free Tier**: 20 requests/minute
- **Daily Limit**: 20,000 requests/day
- **No API Key Required** for basic usage

### Implementation
Location: `app/api/grammar/route.ts`

```typescript
const response = await fetch('https://api.languagetoolplus.com/v2/check', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
  body: new URLSearchParams({
    text: inputText,
    language: 'en-US',
  }),
});
```

### Features Detected
- Spelling errors
- Grammar mistakes
- Punctuation issues
- Style problems
- Provides suggestions for corrections
- Categorizes issues by severity (error/warning/info)

### Fallback Behavior
If the LanguageTool API is unavailable or rate-limited, the system gracefully returns an empty issues array rather than failing completely.

## Plagiarism Detection - Custom Algorithm

### Service
- **Provider**: Custom implementation (no external API)
- **Type**: Self-hosted algorithm
- **Cost**: Free

### Algorithm Details

#### 1. TF-IDF Based Similarity
- Calculates term frequency for each word in both texts
- Uses cosine similarity between document vectors
- Formula: `similarity = (dotProduct / (magnitude1 * magnitude2)) * 100`

#### 2. N-gram Phrase Matching
- Extracts n-grams (4-10 word sequences)
- Finds exact matching phrases between documents
- Identifies copied content blocks

#### 3. Sentence-level Comparison
- Splits texts into sentences
- Compares each sentence independently
- Provides more granular similarity scores

#### 4. Combined Scoring
- Weighted average: `(wordSimilarity * 0.6) + (sentenceSimilarity * 0.4)`
- Uniqueness = 100 - maxSimilarity
- Detection threshold: 25% similarity

### Knowledge Base
Location: `app/api/plagiarism/route.ts`

The system compares against a curated database of known texts including:
- Wikipedia articles (AI, Machine Learning, Climate Change)
- Technical documentation (React, Next.js, TypeScript)
- Common reference materials

### Extending the Knowledge Base
To add more sources for comparison, edit the `knownTexts` array:

```typescript
const knownTexts = [
  {
    source: 'Your Source Name',
    text: 'The full text content...',
    url: 'https://source-url.com',
  },
  // Add more sources
];
```

## Performance Considerations

### Grammar Check
- **Response Time**: 500ms - 2s (depends on LanguageTool API)
- **Max Text Length**: Recommended 10,000 characters
- **Rate Limiting**: Implement client-side throttling for heavy usage

### Plagiarism Detection
- **Response Time**: < 100ms (local processing)
- **Max Text Length**: No hard limit (performance degrades after 5000 words)
- **Scaling**: Add database storage for large knowledge bases

## Future Enhancements

### For Grammar Checking
1. **API Key Support**: Add optional LanguageTool Plus API key for higher limits
2. **Caching**: Cache results for identical texts
3. **Language Support**: Extend to support multiple languages
4. **Custom Rules**: Add domain-specific grammar rules

### For Plagiarism Detection
1. **Web Search Integration**: Add Google Custom Search API for real-time web checking
2. **Database Storage**: Move knowledge base to proper database
3. **Machine Learning**: Train ML model for better similarity detection
4. **Citation Detection**: Parse and recognize proper citations
5. **Batch Processing**: Support checking multiple documents

## API Usage Examples

### Grammar Check (with curl)
```bash
curl -X POST http://localhost:3000/api/grammar \
  -H "Content-Type: application/json" \
  -d '{"text":"I recieve the package yesterday."}'
```

### Plagiarism Check (with curl)
```bash
curl -X POST http://localhost:3000/api/plagiarism \
  -H "Content-Type: application/json" \
  -d '{"text":"Artificial intelligence is intelligence demonstrated by machines."}'
```

### Sort Text (with curl)
```bash
curl -X POST http://localhost:3000/api/sort \
  -H "Content-Type: application/json" \
  -d '{"text":"zebra\napple\nbanana","sortType":"alphabetical","caseSensitive":false}'
```

## Troubleshooting

### LanguageTool API Issues

**Problem**: "Failed to check grammar" error
**Solutions**:
1. Check internet connectivity
2. Verify LanguageTool API is accessible: `curl https://api.languagetoolplus.com/v2/check`
3. Check if rate limit exceeded (wait 1 minute)
4. Review server logs for detailed error messages

**Problem**: Slow response times
**Solutions**:
1. Reduce text length (split into chunks)
2. Implement request queuing
3. Consider upgrading to LanguageTool Plus API

### Plagiarism Detection Issues

**Problem**: Low detection accuracy
**Solutions**:
1. Expand the knowledge base with more sources
2. Adjust similarity threshold (currently 25%)
3. Add more training data
4. Fine-tune the weighted average formula

**Problem**: "Text must contain at least 10 words"
**Solutions**:
1. Ensure input text has minimum 10 words
2. Adjust minimum in `app/api/plagiarism/route.ts` if needed
