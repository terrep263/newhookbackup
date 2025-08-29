import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { hasPremiumAccess } from '../utils/auth';
import { getPremiumContent } from '../data/premiumData';
import { DATING_DNA_TYPES } from '../data/datingDNAData';
import {
  DNAContainer,
  DNASection,
  DNASectionTitle,
  DNAHeroTitle,
  DNAHeroSubtitle,
  DNACard,
  DNACardTitle,
  DNACardText,
  DNAButton,
  DNAGrid,
  DNAButtonGroup
} from './DatingDNAComponents';

// Removed styled-components - using DNA design system

export default function PremiumSingles() {
  const navigate = useNavigate();

  const [hasAccess, setHasAccess] = useState(false);
  const [dnaCode, setDnaCode] = useState('');
  const [premiumContent, setPremiumContent] = useState(null);

  useEffect(() => {
    // Check if user has premium access
    const access = hasPremiumAccess('single');
    setHasAccess(access);

    if (access) {
      // Get DNA code from localStorage or URL params
      const results = localStorage.getItem('datingDNAResults');
      console.log('PremiumSingles - localStorage results:', results);
      if (results) {
        try {
          const parsedResults = JSON.parse(results);
          console.log('PremiumSingles - parsed results:', parsedResults);
          setDnaCode(parsedResults.dnaCode || parsedResults.dnaType || '');
          setPremiumContent(getPremiumContent(parsedResults.dnaCode || parsedResults.dnaType));
        } catch (error) {
          console.error('Error parsing results:', error);
        }
      }
    }
  }, []);

  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
        <DNAContainer>
          <DNACard className="text-center max-w-2xl mx-auto">
            <DNAHeroTitle className="text-red-600">🔒 Premium Access Required</DNAHeroTitle>
            <DNACardText className="text-lg mb-8">
              You need to purchase the Premium Report to access this content.
            </DNACardText>
            <DNAButtonGroup>
              <DNAButton 
                variant="primary"
                onClick={() => navigate('/checkout?type=premium&assessment=single')}
              >
                Purchase Premium Report - $19
              </DNAButton>
              <DNAButton 
                variant="secondary"
                onClick={() => navigate('/assessment')}
              >
                Take Assessment
              </DNAButton>
            </DNAButtonGroup>
          </DNACard>
        </DNAContainer>
      </div>
    );
  }

  // Show loading state while content is being fetched
  if (!premiumContent && !dnaCode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
        <DNAContainer>
          <DNACard className="text-center max-w-2xl mx-auto">
            <DNAHeroTitle>Loading Your Premium Report...</DNAHeroTitle>
            <DNACardText className="text-lg">
              Please wait while we prepare your personalized analysis.
            </DNACardText>
          </DNACard>
        </DNAContainer>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8">
      <DNAContainer>
        <DNACard className="max-w-6xl mx-auto">
          <DNASection className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-center">
            <DNAHeroTitle>⭐ Premium Singles Report</DNAHeroTitle>
            <DNAHeroSubtitle>
              Your comprehensive 16-page personality analysis with detailed insights, 
              personalized strategies, and actionable recommendations.
            </DNAHeroSubtitle>
            {dnaCode && (
              <div className="mt-8 p-4 bg-white/15 rounded-2xl inline-block">
                <div className="text-4xl font-bold mb-2 font-mono">
                  {dnaCode}
                </div>
                <div className="text-lg opacity-90 font-medium">
                  {DATING_DNA_TYPES[dnaCode]?.name || 'Your DNA Type'}
                </div>
              </div>
            )}
          </DNASection>
          {/* Show DNA type info even if premium content is loading */}
          {dnaCode && (
            <DNASection>
              <DNASectionTitle>Your DNA Profile: {dnaCode}</DNASectionTitle>
              <DNACardText className="text-center text-lg">
                {DATING_DNA_TYPES[dnaCode]?.name || 'Your unique personality type'}
              </DNACardText>
            </DNASection>
          )}

          {/* Compatibility Analysis */}
          {premiumContent?.compatibilityGuide && (
            <DNASection>
              <DNASectionTitle>💕 Detailed Compatibility Analysis</DNASectionTitle>
              <DNAGrid className="grid-cols-1 md:grid-cols-2 gap-6">
                <DNACard>
                  <DNACardTitle>Your Best Matches</DNACardTitle>
                  <div className="space-y-3">
                    {premiumContent.compatibilityGuide.bestMatches?.map((match, index) => (
                      <DNACardText key={index} className="border-l-4 border-green-500 pl-4">
                        <strong>{match.name} ({match.type})</strong> - {match.description}
                      </DNACardText>
                    ))}
                  </div>
                </DNACard>
                
                <DNACard>
                  <DNACardTitle>Challenging Matches</DNACardTitle>
                  <div className="space-y-3">
                    {premiumContent.compatibilityGuide.worstMatches?.map((match, index) => (
                      <DNACardText key={index} className="border-l-4 border-red-500 pl-4">
                        <strong>{match.name} ({match.type})</strong> - {match.description}
                      </DNACardText>
                    ))}
                  </div>
                </DNACard>
              </DNAGrid>
            </DNASection>
          )}

          {/* Show fallback compatibility section if no premium content */}
          {!premiumContent && dnaCode && (
            <DNASection>
              <DNASectionTitle>🧬 Compatibility Analysis</DNASectionTitle>
              <DNAGrid className="grid-cols-1 md:grid-cols-2 gap-6">
                <DNACard>
                  <DNACardTitle>Best Matches</DNACardTitle>
                  <div className="space-y-3">
                    <DNACardText className="border-l-4 border-green-500 pl-4">
                      <strong>ENFP</strong> - Complementary energy and shared values
                    </DNACardText>
                    <DNACardText className="border-l-4 border-green-500 pl-4">
                      <strong>INFJ</strong> - Deep emotional connection potential
                    </DNACardText>
                    <DNACardText className="border-l-4 border-green-500 pl-4">
                      <strong>ENTP</strong> - Intellectual stimulation and growth
                    </DNACardText>
                  </div>
                </DNACard>

                <DNACard>
                  <DNACardTitle>Challenging Matches</DNACardTitle>
                  <div className="space-y-3">
                    <DNACardText className="border-l-4 border-red-500 pl-4">
                      <strong>ESTJ</strong> - Different communication styles
                    </DNACardText>
                    <DNACardText className="border-l-4 border-red-500 pl-4">
                      <strong>ISTP</strong> - Conflicting social needs
                    </DNACardText>
                  </div>
                </DNACard>
              </DNAGrid>
            </DNASection>
          )}

          {/* Development Roadmap */}
          {premiumContent?.developmentRoadmap && (
            <DNASection>
              <DNASectionTitle>🚀 Your 12-Month Growth Roadmap</DNASectionTitle>
              <DNAGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Object.entries(premiumContent.developmentRoadmap).map(([phase, phaseData], index) => (
                  <DNACard key={phase}>
                    <DNACardTitle>{phaseData.title}</DNACardTitle>
                    <DNACardText className="text-gray-600 mb-4">
                      <strong>Focus:</strong> {phaseData.focus}
                    </DNACardText>
                    <DNACardTitle className="text-base mb-2">
                      Key Activities:
                    </DNACardTitle>
                    <div className="space-y-2">
                      {phaseData.activities.map((activity, idx) => (
                        <DNACardText key={idx} className="text-sm border-l-2 border-purple-300 pl-3">{activity}</DNACardText>
                      ))}
                    </div>
                  </DNACard>
                ))}
              </DNAGrid>
            </DNASection>
          )}

          {/* Show fallback roadmap section if no premium content */}
          {!premiumContent && dnaCode && (
            <DNASection>
              <DNASectionTitle>📈 12-Month Growth Roadmap</DNASectionTitle>
              <DNAGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <DNACard>
                  <DNACardTitle>Months 1-3</DNACardTitle>
                  <DNACardText className="font-semibold mb-4 text-purple-600">
                    Self-awareness and confidence building
                  </DNACardText>
                  <div className="space-y-2">
                    <DNACardText className="text-sm border-l-2 border-purple-300 pl-3">Daily reflection practice</DNACardText>
                    <DNACardText className="text-sm border-l-2 border-purple-300 pl-3">Identify core values</DNACardText>
                    <DNACardText className="text-sm border-l-2 border-purple-300 pl-3">Build healthy routines</DNACardText>
                  </div>
                </DNACard>
                <DNACard>
                  <DNACardTitle>Months 4-6</DNACardTitle>
                  <DNACardText className="font-semibold mb-4 text-purple-600">
                    Communication skills development
                  </DNACardText>
                  <div className="space-y-2">
                    <DNACardText className="text-sm border-l-2 border-purple-300 pl-3">Practice active listening</DNACardText>
                    <DNACardText className="text-sm border-l-2 border-purple-300 pl-3">Learn conflict resolution</DNACardText>
                    <DNACardText className="text-sm border-l-2 border-purple-300 pl-3">Express needs clearly</DNACardText>
                  </div>
                </DNACard>
                <DNACard>
                  <DNACardTitle>Months 7-9</DNACardTitle>
                  <DNACardText className="font-semibold mb-4 text-purple-600">
                    Dating strategy refinement
                  </DNACardText>
                  <div className="space-y-2">
                    <DNACardText className="text-sm border-l-2 border-purple-300 pl-3">Optimize dating profiles</DNACardText>
                    <DNACardText className="text-sm border-l-2 border-purple-300 pl-3">Practice conversation skills</DNACardText>
                    <DNACardText className="text-sm border-l-2 border-purple-300 pl-3">Set healthy boundaries</DNACardText>
                  </div>
                </DNACard>
                <DNACard>
                  <DNACardTitle>Months 10-12</DNACardTitle>
                  <DNACardText className="font-semibold mb-4 text-purple-600">
                    Long-term relationship preparation
                  </DNACardText>
                  <div className="space-y-2">
                    <DNACardText className="text-sm border-l-2 border-purple-300 pl-3">Develop emotional intelligence</DNACardText>
                    <DNACardText className="text-sm border-l-2 border-purple-300 pl-3">Plan future goals</DNACardText>
                    <DNACardText className="text-sm border-l-2 border-purple-300 pl-3">Maintain personal growth</DNACardText>
                  </div>
                </DNACard>
              </DNAGrid>
            </DNASection>
          )}

          {/* Communication Strategies */}
          {premiumContent?.communicationStrategies && (
            <DNASection>
              <DNASectionTitle>🗣️ Advanced Communication Strategies</DNASectionTitle>
              <DNAGrid className="grid-cols-1 md:grid-cols-2 gap-6">
                <DNACard>
                  <DNACardTitle>Conflict Resolution</DNACardTitle>
                  <DNACardText className="text-gray-600 mb-4">
                    <strong>Your Approach:</strong> {premiumContent.communicationStrategies.conflictResolution.approach}
                  </DNACardText>
                  <DNACardTitle className="text-base mb-2">
                    Steps to Follow:
                  </DNACardTitle>
                  <div className="space-y-2">
                    {premiumContent.communicationStrategies.conflictResolution.steps.map((step, idx) => (
                      <DNACardText key={idx} className="text-sm border-l-2 border-blue-300 pl-3">{step}</DNACardText>
                    ))}
                  </div>
                </DNACard>
                
                <DNACard>
                  <DNACardTitle>Emotional Support</DNACardTitle>
                  <DNACardText className="text-gray-600 mb-4">
                    <strong>Your Style:</strong> {premiumContent.communicationStrategies.emotionalSupport.yourStyle}
                  </DNACardText>
                  <DNACardTitle className="text-base mb-2">
                    Strategies:
                  </DNACardTitle>
                  <div className="space-y-2">
                    {premiumContent.communicationStrategies.emotionalSupport.strategies.map((strategy, idx) => (
                      <DNACardText key={idx} className="text-sm border-l-2 border-blue-300 pl-3">{strategy}</DNACardText>
                    ))}
                  </div>
                </DNACard>
              </DNAGrid>
            </DNASection>
          )}

          {/* Strand Interactions */}
          {premiumContent?.strandInteractions && (
            <DNASection>
              <DNASectionTitle>🔍 Deep Dive: How Your Strands Interact</DNASectionTitle>
              <DNAGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(premiumContent.strandInteractions).map(([strand, strandData], index) => (
                  <DNACard key={strand}>
                    <DNACardTitle>{strand.replace('_', ' ')}</DNACardTitle>
                    <DNACardText className="text-gray-600 mb-3">
                      <strong>Dominant:</strong> {strandData.dominant}
                    </DNACardText>
                    <DNACardText className="text-gray-600 mb-3">
                      <strong>Influence:</strong> {strandData.influence}
                    </DNACardText>
                    <DNACardText className="text-gray-600 mb-3">
                      <strong>Relationship Impact:</strong> {strandData.relationshipImpact}
                    </DNACardText>
                    <DNACardText className="text-gray-600">
                      <strong>Development Focus:</strong> {strandData.development}
                    </DNACardText>
                  </DNACard>
                ))}
              </DNAGrid>
            </DNASection>
          )}

          {/* Long-term Strategy */}
          {premiumContent?.longTermStrategy && (
            <DNASection>
              <DNASectionTitle>📈 Long-term Dating Strategy</DNASectionTitle>
              <DNAGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(premiumContent.longTermStrategy).map(([year, yearData], index) => (
                  <DNACard key={year}>
                    <DNACardTitle>Year {year.replace('year', '')}: {yearData.focus}</DNACardTitle>
                    <DNACardTitle className="text-base mb-2 mt-4">
                      Goals:
                    </DNACardTitle>
                    <div className="space-y-2 mb-4">
                      {yearData.goals.map((goal, idx) => (
                        <DNACardText key={idx} className="text-sm border-l-2 border-green-300 pl-3">{goal}</DNACardText>
                      ))}
                    </div>
                    <DNACardTitle className="text-base mb-2">
                      Activities:
                    </DNACardTitle>
                    <div className="space-y-2">
                      {yearData.activities.map((activity, idx) => (
                        <DNACardText key={idx} className="text-sm border-l-2 border-orange-300 pl-3">{activity}</DNACardText>
                      ))}
                    </div>
                  </DNACard>
                ))}
              </DNAGrid>
            </DNASection>
          )}

          {/* Show message if premium content is still loading */}
          {!premiumContent && dnaCode && (
            <DNASection>
              <DNASectionTitle>Loading Your Premium Content...</DNASectionTitle>
              <DNACardText className="text-center text-gray-600 text-lg">
                We're preparing your detailed analysis. Please refresh the page in a moment.
              </DNACardText>
            </DNASection>
          )}

          <DNASection>
            <DNAButtonGroup className="mt-8">
              <DNAButton
                variant="secondary"
                onClick={() => navigate('/assessment')}
              >
                Retake Assessment
              </DNAButton>
              <DNAButton
                variant="primary"
                onClick={() => navigate('/')}
              >
                Back to Home
              </DNAButton>
            </DNAButtonGroup>
          </DNASection>
        </DNACard>
      </DNAContainer>
    </div>
  );
}
