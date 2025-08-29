// TypeScript usage example for Dating DNA Assessment SDK
import { 
  DatingDNAWidget, 
  Assessment, 
  Results, 
  ProgressBar,
  calculateScore,
  getDnaType,
  type AssessmentResponse,
  type AssessmentType,
  type DNAType
} from '@terrep263/assessment-sdk';

// Example 1: Using the main widget with full type safety
const DatingDNAExample: React.FC = () => {
  const handleComplete = (results: any) => {
    console.log('Assessment completed:', results);
  };

  const handleProgress = (data: any) => {
    console.log('Progress update:', data);
  };

  return (
    <DatingDNAWidget
      assessmentType="singles"
      theme="default"
      onComplete={handleComplete}
      onProgress={handleProgress}
      showProgress={true}
      allowSkip={true}
      allowBack={true}
      autoSave={false}
      width="100%"
      maxWidth="600px"
    />
  );
};

// Example 2: Using utility functions with type safety
function analyzeResponses(responses: AssessmentResponse, type: AssessmentType): DNAType {
  // TypeScript will ensure responses and type are correct
  const scores = calculateScore(responses, type);
  const dnaType = getDnaType(scores, type);
  
  return dnaType;
}

// Example 3: Type-safe response handling
function processAssessmentData(responses: AssessmentResponse): void {
  // TypeScript knows the structure of responses
  Object.entries(responses).forEach(([questionId, response]) => {
    if (typeof response === 'string') {
      console.log(`Question ${questionId}: ${response}`);
    } else if (typeof response === 'number') {
      console.log(`Question ${questionId}: Rating ${response}/5`);
    }
  });
}

// Example 4: Custom assessment component with proper typing
interface CustomAssessmentProps {
  onComplete: (data: any) => void;
  theme?: 'default' | 'dark' | 'light';
}

const CustomAssessment: React.FC<CustomAssessmentProps> = ({ onComplete, theme = 'default' }) => {
  return (
    <Assessment
      type="singles"
      onComplete={onComplete}
      theme={theme}
      allowSkip={true}
      allowBack={true}
      showProgress={true}
    />
  );
};

// Example 5: Type-safe results display
interface ResultsDisplayProps {
  results: any;
  onRestart: () => void;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, onRestart }) => {
  return (
    <Results
      results={results}
      onClose={() => console.log('Results closed')}
      onRestart={onRestart}
      theme="default"
    />
  );
};

// Example 6: Progress tracking with types
const ProgressTracker: React.FC = () => {
  const [progress, setProgress] = React.useState<number>(0);

  return (
    <ProgressBar 
      progress={progress} 
      theme="default" 
    />
  );
};

export {
  DatingDNAExample,
  analyzeResponses,
  processAssessmentData,
  CustomAssessment,
  ResultsDisplay,
  ProgressTracker
};
