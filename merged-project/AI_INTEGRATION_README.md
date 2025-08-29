# AI-Enhanced Results Integration

This document provides configuration notes and usage guidelines for the AI-enhanced results system integrated into the MyDatingDNA application.

## Overview

The AI integration adds enhanced insights to both Singles and Couples assessment results through the `/api/ai-relay` endpoint. Results are lazy-loaded and displayed only to premium users.

## Key Files Created/Modified

### Core AI Service
- `src/lib/aiResults.ts` - Main AI results expansion service
- `src/components/PremiumSection.tsx` - Generic premium content wrapper
- `src/features/assess/components/AIResultsDisplay.tsx` - AI results rendering components

### Updated Pages
- `src/features/assess/pages/ResultsSingle.tsx` - Singles results with AI integration
- `src/features/assess/pages/ResultsCouples.tsx` - Couples results with AI integration
- `src/features/assess/components/index.ts` - Updated exports

## Configuration

### Premium Access Control

**Location**: `src/components/PremiumSection.tsx`

```typescript
// To modify premium check logic:
import { hasAccess } from '../features/assess/lib/access';

// Current check:
const isPremium = hasAccess('premium');
```

**Upgrade Link**: Currently uses `/upgrade` route. To change:

```typescript
// In PremiumSection.tsx, modify the Button component:
<Button onClick={() => navigate('/your-custom-upgrade-route')}>
  Upgrade
</Button>
```

### AI System Prompt Configuration

**Location**: `src/lib/aiResults.ts`

```typescript
// To adjust system prompt/tone, modify the systemPrompt variable:
const systemPrompt = `You are an expert relationship psychologist...`;
```

**Key Guidelines**:
- Keep the JSON schema requirements intact
- Maintain word count specifications (50-150 words per section)
- Preserve the professional, supportive tone
- Ensure output remains actionable and specific

## Schema Extension

### Safe Schema Extension

**Location**: `src/lib/aiResults.ts`

1. **Add new fields to ExpandedResults type**:
```typescript
export interface ExpandedResults {
  // Existing fields...
  newSection?: {
    title: string;
    content: string;
    wordCount: number;
  };
}
```

2. **Update validation function**:
```typescript
function validateExpandedResults(data: any): data is ExpandedResults {
  // Add validation for new fields
  if (data.newSection && !validateWordCounts(data.newSection, 50, 150)) {
    return false;
  }
  // ... existing validation
}
```

3. **Update system prompt** to include instructions for the new section

4. **Update AIResultsDisplay component** to render the new section

### Word Count Enforcement

Word counts are validated both client-side and in the system prompt:
- **Overview/Summary**: 100-200 words
- **Most sections**: 50-150 words
- **Plans (7-Day/30-Day)**: 150-300 words

## Security & Best Practices

### API Key Security

⚠️ **CRITICAL**: The `/api/ai-relay` endpoint is server-only

- **Never expose API keys** in client-side code
- All AI requests go through the server-side relay
- Client never directly contacts AI services
- API keys should be stored in environment variables

### Error Handling

- **Graceful degradation**: If AI fails, users still see SDK results
- **Retry mechanism**: Built-in retry logic with exponential backoff
- **Validation**: JSON responses are validated before display
- **Fallback**: Invalid responses return `null`, showing base results only

### Performance

- **Lazy loading**: AI results load 500ms after base results
- **Non-blocking**: Base results display immediately
- **Skeleton states**: Loading indicators prevent layout shift
- **Premium gating**: AI only loads for premium users

## Testing Checklist

### Functional Tests
- [ ] AI never modifies `typeCode` or base scores
- [ ] `PremiumSection` hides AI content for non-premium users
- [ ] Word count ranges are enforced for each section
- [ ] Error states display properly with retry functionality
- [ ] Skeleton loading states work correctly

### Technical Tests
- [ ] TypeScript compiles without errors
- [ ] No API keys exposed in client bundle
- [ ] Mobile/desktop layouts use Tailwind tokens
- [ ] HMR updates work correctly during development
- [ ] Server-side `/api/ai-relay` endpoint is secure

### User Experience Tests
- [ ] Base results load immediately
- [ ] AI sections appear in correct order
- [ ] Loading states are smooth and non-jarring
- [ ] Error messages are user-friendly
- [ ] Retry functionality works as expected

## AI Section Rendering Order

### Singles Mode
1. Overview/Summary
2. Personality Insights
3. Communication Style
4. Compatibility Factors
5. Growth Areas/Recommendations
6. Strengths Section
7. Expanded Narrative
8. Strand Breakdowns
9. Contextual Examples
10. 7-Day Plan
11. 30-Day Plan
12. Pitfalls To Avoid (if any)
13. Resources (if any)

### Couples Mode
1. Overview/Summary
2. Personality Insights
3. Communication Style
4. Compatibility Factors
5. Growth Areas/Recommendations
6. Strengths Section
7. Compatibility Insights
8. Joint 7-Day and 30-Day Plans
9. Strand Breakdowns (optional)
10. Contextual Examples (if any)

## Troubleshooting

### Common Issues

**AI results not loading**:
- Check premium access status
- Verify `/api/ai-relay` endpoint is running
- Check browser console for network errors
- Ensure API keys are properly configured

**TypeScript errors**:
- Verify all imports are correct
- Check that new components are exported in `index.ts`
- Ensure type definitions match actual data structures

**Layout issues**:
- Confirm Tailwind classes are applied correctly
- Check that Card components use proper variants
- Verify responsive breakpoints work on mobile

## Development Notes

- The system uses a modular architecture for easy maintenance
- Components are designed to be reusable across different contexts
- Error boundaries prevent AI failures from breaking the entire page
- All animations use Framer Motion for consistency

---

**Remember**: Keep API keys private and server-side only. The AI relay endpoint should never expose sensitive credentials to the client.