import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { calculateDNAType } from '../../data/datingDNAData';
import questions from '../data/questions';
import { checkAssessmentAccess } from '../../utils/auth';
import {
  DNAContainer,
  DNACard,
  DNACardTitle,
  DNACardText,
  DNAButton,
  DNAButtonGroup,
  DNAHeroTitle,
  DNAHeroSubtitle
} from '../DatingDNAComponents';

// Using DNA Design System components instead of styled-components

// All styled-components removed - using DNA design system

// More styled-components removed - using DNA design system

// All styled-components removed - using DNA design system

// All styled-components removed - using DNA design system

export default function AssessmentApp() {
  const [view, setView] = useState('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [accessChecked, setAccessChecked] = useState(false);
  const navigate = useNavigate();

  // Check access on component mount
  useEffect(() => {
    const access = checkAssessmentAccess('single');
    if (!access.canAccess) {
      navigate('/checkout?type=single');
      return;
    }
    setAccessChecked(true);
  }, [navigate]);

  const handleBeginAssessment = () => {
    setView('assessment');
  };

  const handleAnswerSelect = (value) => {
    const questionId = currentQuestion;
    const newAnswers = [...answers];
    const existingAnswerIndex = newAnswers.findIndex(a => a.questionId === questionId);
    
    if (existingAnswerIndex >= 0) {
      newAnswers[existingAnswerIndex] = { questionId, value };
    } else {
      newAnswers.push({ questionId, value });
    }
    
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < 31) { // 32 questions total (0-31)
      setCurrentQuestion(prev => prev + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleComplete = async () => {
    if (answers.length < 32) {
      alert('Please answer all questions before completing the assessment.');
      return;
    }

    setIsLoading(true);
    setView('loading');
    
    // Simulate processing time
    setTimeout(() => {
      const assessmentResults = calculateDNAType(answers);
      setResults(assessmentResults);
      
      // Save to localStorage
      localStorage.setItem('datingDNAResults', JSON.stringify(assessmentResults));
      localStorage.setItem('datingDNAAnswers', JSON.stringify(answers));
      
      setIsLoading(false);
      navigate('/results');
    }, 2000);
  };

  const canProceed = () => {
    return answers.some(a => a.questionId === currentQuestion);
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setResults(null);
    setView('intro');
  };

  const getCurrentAnswer = () => {
    const answer = answers.find(a => a.questionId === currentQuestion);
    return answer ? answer.value : null;
  };

  const getStrandName = (strand) => {
    const strandNames = {
      'SOCIAL_ENERGY': 'Social Energy',
      'ATTRACTION_STYLE': 'Attraction Style',
      'DECISION_FILTER': 'Decision Filter',
      'RELATIONSHIP_PACE': 'Relationship Pace'
    };
    return strandNames[strand] || strand;
  };

  // Show loading while checking access
  if (!accessChecked) {
    return (
      <DNAContainer className="flex items-center justify-center min-h-screen p-8">
        <DNACard
          as={motion.div}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="p-12 text-center max-w-md w-full relative overflow-hidden"
        >
          {/* Progress indicator */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-purple-600 to-pink-600" />
          
          <div className="flex justify-center items-center text-xl text-purple-600 mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="mr-4 text-3xl"
            >
              ⚡
            </motion.div>
          </div>
          <DNACardTitle className="mb-2">Verifying Access</DNACardTitle>
          <DNACardText>
            Checking your purchase status...
          </DNACardText>
        </DNACard>
      </DNAContainer>
    );
  }

  if (view === 'intro') {
    return (
      <DNAContainer className="flex items-center justify-center min-h-screen p-8">
        <DNACard
          as={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-12 text-center max-w-2xl w-full"
        >
          <DNAHeroTitle className="mb-6">My Dating DNA™ Assessment</DNAHeroTitle>
          <DNAHeroSubtitle className="mb-8">
            Discover your unique dating personality through 32 carefully crafted questions. 
            This assessment will reveal insights about your relationship style and preferences.
          </DNAHeroSubtitle>
          <DNAButton
            as={motion.button}
            onClick={handleBeginAssessment}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 text-lg font-semibold"
          >
            Begin Assessment
          </DNAButton>
        </DNACard>
      </DNAContainer>
    );
  }

  if (view === 'loading') {
    return (
      <DNAContainer className="flex items-center justify-center min-h-screen p-8">
        <DNACard
          as={motion.div}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="p-12 text-center max-w-md w-full relative overflow-hidden"
        >
          {/* Progress indicator */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-purple-600 to-pink-600" />
          
          <div className="flex justify-center items-center text-xl text-purple-600 mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="mr-4 text-3xl"
            >
              ⚡
            </motion.div>
          </div>
          <DNACardTitle className="mb-2">Analyzing My Dating DNA™</DNACardTitle>
          <DNACardText>
            We're processing your responses to reveal your unique dating personality...
          </DNACardText>
        </DNACard>
      </DNAContainer>
    );
  }

  if (view === 'assessment') {
    const currentQuestionData = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / 32) * 100;
    const selectedAnswer = getCurrentAnswer();

    return (
      <DNAContainer className="flex items-center justify-center min-h-screen p-8">
        <DNACard
          as={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-12 max-w-4xl w-full relative overflow-hidden"
        >
          {/* Progress indicator */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gray-200">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          
          {/* Strand indicator */}
          <div className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-xl text-xs font-semibold uppercase tracking-wide mb-4">
            {getStrandName(currentQuestionData.strand)}
          </div>
          
          <div className="text-center text-sm text-purple-600 font-semibold mb-4">
            Question {currentQuestion + 1} of 32
          </div>
          
          <DNACardTitle className="text-center mb-8 text-2xl md:text-3xl">
            {currentQuestionData.question}
          </DNACardTitle>
          
          <div className="flex flex-col gap-4 max-w-2xl mx-auto mb-8">
            {currentQuestionData.options.map((option, index) => (
              <motion.button
                key={index}
                className={`p-6 text-left rounded-2xl border-2 transition-all duration-300 ${
                  selectedAnswer === option.value
                    ? 'border-purple-600 bg-purple-50 text-purple-700'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-purple-300 hover:bg-purple-50'
                }`}
                onClick={() => handleAnswerSelect(option.value)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {option.text}
              </motion.button>
            ))}
          </div>
          
          <DNAButtonGroup className="justify-between max-w-md mx-auto">
            <DNAButton
              as={motion.button}
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className={`px-6 py-3 bg-gray-100 text-gray-700 hover:bg-gray-200 ${
                currentQuestion === 0 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              whileHover={currentQuestion > 0 ? { scale: 1.05 } : {}}
              whileTap={currentQuestion > 0 ? { scale: 0.95 } : {}}
            >
              Previous
            </DNAButton>
            
            {currentQuestion === 31 ? (
              <DNAButton
                as={motion.button}
                onClick={handleComplete}
                disabled={!canProceed()}
                className={`px-6 py-3 bg-emerald-600 text-white hover:bg-emerald-700 ${
                  !canProceed() ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                whileHover={canProceed() ? { scale: 1.05 } : {}}
                whileTap={canProceed() ? { scale: 0.95 } : {}}
              >
                Complete Assessment
              </DNAButton>
            ) : (
              <DNAButton
                as={motion.button}
                onClick={handleNext}
                disabled={!canProceed()}
                className={`px-6 py-3 ${
                  !canProceed() ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                whileHover={canProceed() ? { scale: 1.05 } : {}}
                whileTap={canProceed() ? { scale: 0.95 } : {}}
              >
                Next
              </DNAButton>
            )}
          </DNAButtonGroup>
        </DNACard>
      </DNAContainer>
    );
  }

  return null;
}
