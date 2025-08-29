import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

import SinglesResultsScreen from './SinglesResultsScreen';
import { calculateDNAType } from '../../data/datingDNAData';
import { checkAssessmentAccess } from '../../utils/auth';
import questions from '../data/questions';
import {
  DNAContainer,
  DNACard,
  DNACardTitle,
  DNACardText,
  DNAButton,
  DNAButtonGroup
} from '../DatingDNAComponents';

// Using DNA Design System components instead of styled-components

// Question card and progress components now use DNA design system

// All button and navigation components now use DNA design system

export default function SinglesAssessmentApp() {
  const [view, setView] = useState('assessment');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [results, setResults] = useState(null);
  const [email, setEmail] = useState('');
  const [accessChecked, setAccessChecked] = useState(false);
  
  const navigate = useNavigate();

  const checkAccess = useCallback(() => {
    const access = checkAssessmentAccess('single');
    if (!access.canAccess) {
      navigate('/checkout?type=single');
      return;
    }
    setAccessChecked(true);
  }, [navigate]);

  // Check access on component mount
  useEffect(() => {
    checkAccess();
  }, [checkAccess]);

  const handleAnswerSelect = (answer) => {
    setAnswers(prev => [...prev.slice(0, currentQuestion), answer]);
  };

  const handleNext = () => {
    if (currentQuestion < 31) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    setCurrentQuestion(prev => Math.max(prev - 1, 0));
  };

  const sendToSheet = async (data) => {
    try {
      await fetch('https://script.google.com/macros/s/AKfycbyUUkQ3hRjOqaU_6RFHbzMLvB2KN-BmfMSgUNAnk2QHD0b9LQb7Qh0oXHHSYzLardiJ/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.error('Google Sheet error:', error);
    }
  };

  const handleComplete = () => {
    setIsLoading(true);
    
    setTimeout(() => {
      const assessmentResults = calculateDNAType(answers);
      setResults(assessmentResults);
      setView('results');
      setIsLoading(false);
      
      // Save results to localStorage for the results page
      localStorage.setItem('datingDNAResults', JSON.stringify(assessmentResults));
      
      // Send data to Google Sheets
      const scores = assessmentResults.percentages.reduce((acc, percentage) => {
        acc[percentage.strand] = percentage.percentage;
        return acc;
      }, {});
      
      sendToSheet({
        email: email || 'no-email-provided',
        userType: assessmentResults.dnaCode,
        assessmentType: 'Singles',
        scores
      });
      
      // Redirect to results page
      navigate('/results');
    }, 2000);
  };

  const resetAssessment = () => {
    setView('assessment');
    setCurrentQuestion(0);
    setAnswers([]);
    setResults(null);
    setEmail('');
  };

  const handleDownloadPDF = () => {
    if (!results) return;
    
    // Import Dating DNA types to get proper type names
    import('../../data/datingDNAData').then(({ DATING_DNA_TYPES }) => {
      const dnaType = DATING_DNA_TYPES[results.dnaCode];
      
      const element = document.createElement('div');
      element.innerHTML = `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px;">
          <h1 style="color: #ff6b9d; text-align: center; margin-bottom: 30px;">🧠 My Dating DNA™ – Singles Report</h1>
          
          <div style="margin-bottom: 30px;">
            <h2 style="color: #333; border-bottom: 2px solid #ff6b9d; padding-bottom: 10px;">My Dating DNA™ Profile</h2>
            <div style="text-align: center; margin-top: 20px;">
              <p style="font-size: 32px; font-weight: bold; color: #ff6b9d; margin: 10px 0;">${results.dnaCode}</p>
              <p style="color: #8b5cf6; font-size: 18px; font-weight: 600; margin: 5px 0;">${dnaType ? dnaType.name : 'Dating DNA Type'}</p>
              <p style="color: #666; margin: 15px 0; line-height: 1.6;">${dnaType ? dnaType.description : 'Your unique dating personality profile'}</p>
            </div>
          </div>
          
          <div style="margin-bottom: 30px;">
            <h2 style="color: #333; border-bottom: 2px solid #ff6b9d; padding-bottom: 10px;">Your DNA Strands</h2>
            <div style="margin-top: 20px;">
              ${results.percentages.map(percentage => `
                <div style="margin-bottom: 15px;">
                  <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span style="color: #333; font-weight: 600;">${percentage.strand.replace(/_/g, ' ')}</span>
                    <span style="color: #ff6b9d; font-weight: 600;">${percentage.dominant}</span>
                  </div>
                  <div style="background: #f0f0f0; height: 8px; border-radius: 4px; overflow: hidden;">
                    <div style="background: linear-gradient(135deg, #ff6b9d 0%, #8b5cf6 100%); height: 100%; width: ${percentage.percentage}%;"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
          
          ${email ? `<div style="margin-bottom: 30px;">
            <h2 style="color: #333; border-bottom: 2px solid #ff6b9d; padding-bottom: 10px;">Contact Information</h2>
            <p style="color: #666; margin-top: 10px;">Email: <strong>${email}</strong></p>
          </div>` : ''}
          
          <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee;">
            <p style="color: #999; font-size: 14px;">Generated by My Dating DNA™ Platform</p>
            <p style="color: #999; font-size: 12px;">${new Date().toLocaleDateString()}</p>
          </div>
        </div>
      `;

      // Create a temporary container to hold the content
      const container = document.createElement('div');
      container.appendChild(element);
      document.body.appendChild(container);

      // Use html2canvas to create PDF (if available) or fallback to print
      if (window.html2canvas) {
        import('html2canvas').then(html2canvas => {
          html2canvas.default(container, {
            scale: 2,
            useCORS: true,
            allowTaint: true
          }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new window.jsPDF('p', 'mm', 'a4');
            const imgWidth = 210;
            const pageHeight = 295;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;

            let position = 0;

            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft >= 0) {
              position = heightLeft - imgHeight;
              pdf.addPage();
              pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
              heightLeft -= pageHeight;
            }

            pdf.save('singles-assessment-report.pdf');
            document.body.removeChild(container);
          });
        });
      } else {
        // Fallback to print functionality
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
          <html>
            <head>
              <title>Singles Assessment Report</title>
              <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                @media print { body { margin: 0; } }
              </style>
            </head>
            <body>${element.innerHTML}</body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
        document.body.removeChild(container);
      }
    });
  };

  const handlePremiumUpsell = () => {
    navigate('/checkout?type=premium&assessment=single');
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
          className="p-12 text-center max-w-md w-full"
        >
          <div className="text-5xl mb-4 animate-pulse">⚡</div>
          <DNACardTitle className="mb-2">Verifying Access</DNACardTitle>
          <DNACardText>Checking your purchase status...</DNACardText>
        </DNACard>
      </DNAContainer>
    );
  }

  if (isLoading) {
    return (
      <DNAContainer className="flex items-center justify-center min-h-screen p-8">
        <DNACard
          as={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-12 text-center max-w-md w-full"
        >
          <div className="text-5xl mb-4 animate-pulse">🧠</div>
          <DNACardTitle className="mb-2">Processing Your Results...</DNACardTitle>
          <DNACardText>
            Calculating your unique Dating DNA profile...
          </DNACardText>
        </DNACard>
      </DNAContainer>
    );
  }

  if (view === 'results' && results) {
    return (
      <>
        <SinglesResultsScreen
          results={results}
          email={email}
          onEmailChange={setEmail}
          onRestart={resetAssessment}
        />
        <div className="flex flex-col items-center gap-4 mt-8 p-8">
          <DNAButton
            onClick={handleDownloadPDF}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 min-w-[250px]"
          >
            <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ display: "inline-block" }}>
              📄 Download PDF Report
            </motion.span>
          </DNAButton>
          <DNAButton
            onClick={handlePremiumUpsell}
            className="bg-amber-500 hover:bg-amber-600 px-8 py-3 min-w-[250px]"
          >
            <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ display: "inline-block" }}>
              🔒 Upgrade to Premium Report
            </motion.span>
          </DNAButton>
        </div>
      </>
    );
  }

  const currentQuestionData = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / 32) * 100;
  const selectedAnswer = answers[currentQuestion];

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
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gray-200">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        
        <div className="text-center text-sm text-purple-600 font-semibold mb-4">
          Question {currentQuestion + 1} of 32
        </div>
        
        <DNACardTitle className="text-center mb-8 text-2xl md:text-3xl">
          {currentQuestionData.question}
        </DNACardTitle>
        
        <div className="flex flex-col gap-4 max-w-2xl mx-auto mb-8">
          {currentQuestionData.options.map((option, index) => (
            <button
              key={index}
              className={`p-6 text-left rounded-2xl border-2 transition-all duration-300 ${
                selectedAnswer === option.value
                  ? 'border-purple-600 bg-purple-50 text-purple-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-purple-300 hover:bg-purple-50'
              }`}
              onClick={() => handleAnswerSelect(option.value)}
            >
              <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ display: "inline-block" }}>
                {option.text}
              </motion.span>
            </button>
          ))}
        </div>
        
        <DNAButtonGroup className="justify-between max-w-md mx-auto">
          <DNAButton
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={`px-6 py-3 bg-gray-100 text-gray-700 hover:bg-gray-200 ${
              currentQuestion === 0 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <motion.span whileHover={currentQuestion > 0 ? { scale: 1.05 } : {}} whileTap={currentQuestion > 0 ? { scale: 0.95 } : {}} style={{ display: "inline-block" }}>
              Previous
            </motion.span>
          </DNAButton>
          
          {currentQuestion === 31 ? (
            <DNAButton
              onClick={handleComplete}
              disabled={!selectedAnswer}
              className={`px-6 py-3 ${
                !selectedAnswer ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <motion.span whileHover={selectedAnswer ? { scale: 1.05 } : {}} whileTap={selectedAnswer ? { scale: 0.95 } : {}} style={{ display: "inline-block" }}>
                Complete Assessment
              </motion.span>
            </DNAButton>
          ) : (
            <DNAButton
              onClick={handleNext}
              disabled={!selectedAnswer}
              className={`px-6 py-3 ${
                !selectedAnswer ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <motion.span whileHover={selectedAnswer ? { scale: 1.05 } : {}} whileTap={selectedAnswer ? { scale: 0.95 } : {}} style={{ display: "inline-block" }}>
                Next
              </motion.span>
            </DNAButton>
          )}
        </DNAButtonGroup>
      </DNACard>
    </DNAContainer>
  );
}
