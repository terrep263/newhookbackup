import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DATING_DNA_TYPES } from '../../data/datingDNAData';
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
} from '../DatingDNAComponents';

// Removed styled-components - using DNA design system

// More styled-components removed

// All styled-components removed - using DNA design system

// All styled-components removed - using DNA design system

// All styled-components removed - using DNA design system

const getStrandDescription = (strand, dominant) => {
  const strandMap = {
    'SOCIAL_ENERGY': {
      'C': {
        description: 'You naturally connect with many people and enjoy building broad social networks. Your outgoing nature makes you approachable and helps you meet potential partners in various social settings. You thrive in group environments and can easily strike up conversations with strangers.',
        keyStrength: 'Natural networking ability and social confidence',
        keyChallenge: 'May spread yourself too thin across many connections',
        actionStep: 'Focus on deepening 2-3 meaningful connections rather than maintaining many surface-level ones'
      },
      'F': {
        description: 'You prefer deeper connections with fewer people and value meaningful relationships. You take time to truly get to know someone before considering them a potential partner. Quality over quantity defines your approach to relationships.',
        keyStrength: 'Ability to form deep, meaningful connections',
        keyChallenge: 'May miss opportunities by being too selective',
        actionStep: 'Push yourself to attend at least one social event per month to expand your network'
      }
    },
    'ATTRACTION_STYLE': {
      'P': {
        description: 'You are drawn to people who are present-focused and practical in their approach. You appreciate what you can see and experience in the moment, rather than getting lost in future possibilities. This makes you grounded and realistic about relationships.',
        keyStrength: 'Practical and realistic approach to dating',
        keyChallenge: 'May miss potential in people who are still developing',
        actionStep: 'Try to see beyond current circumstances and recognize growth potential in others'
      },
      'T': {
        description: 'You are attracted to people with potential and vision for the future. You can see what someone could become and are inspired by their dreams and aspirations. This makes you optimistic and forward-thinking in relationships.',
        keyStrength: 'Ability to see and inspire potential in others',
        keyChallenge: 'May idealize partners and ignore present reality',
        actionStep: 'Balance future vision with present reality by asking about current goals and plans'
      }
    },
    'DECISION_FILTER': {
      'L': {
        description: 'You make relationship decisions based on logic, compatibility, and practical considerations. You carefully analyze situations and weigh pros and cons before committing. This approach brings stability and thoughtful decision-making to your relationships.',
        keyStrength: 'Logical and analytical approach to relationships',
        keyChallenge: 'May overthink and miss emotional cues',
        actionStep: 'Practice listening to your gut feelings alongside logical analysis'
      },
      'E': {
        description: 'You follow your heart and intuition when making relationship choices. You trust your feelings and emotional responses to guide you. This brings passion and authenticity to your relationships.',
        keyStrength: 'Strong emotional intelligence and intuition',
        keyChallenge: 'May make impulsive decisions without considering consequences',
        actionStep: 'Take 24 hours to reflect before making major relationship decisions'
      }
    },
    'RELATIONSHIP_PACE': {
      'S': {
        description: 'You prefer structured, intentional relationship development with clear milestones. You like to know where things are heading and appreciate partners who share this approach. This brings clarity and direction to your relationships.',
        keyStrength: 'Clear relationship vision and goal-setting ability',
        keyChallenge: 'May rush through important relationship phases',
        actionStep: 'Practice patience and enjoy the journey, not just the destination'
      },
      'O': {
        description: 'You enjoy organic, natural relationship growth that unfolds at its own pace. You prefer to let relationships develop naturally without forcing timelines or milestones. This brings flexibility and authenticity to your approach.',
        keyStrength: 'Natural, authentic relationship development',
        keyChallenge: 'May lack direction and clear relationship goals',
        actionStep: 'Set at least one relationship goal for the next 3 months'
      }
    }
  };
  
  return strandMap[strand]?.[dominant] || {
    description: 'This strand influences how you approach relationships.',
    keyStrength: 'Adaptability in different situations',
    keyChallenge: 'May need to develop consistency',
    actionStep: 'Focus on understanding how this trait affects your dating style'
  };
};

export default function SinglesResultsScreen({ results, email, onEmailChange, onRestart }) {
  const navigate = useNavigate();
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleEmailSubmit = async () => {
    if (!email || emailSubmitted) return;
    
    setIsSubmitting(true);
    
    try {
      // Send email update to Google Sheets
      const scores = results.percentages.reduce((acc, percentage) => {
        acc[percentage.strand] = percentage.percentage;
        return acc;
      }, {});
      
      await sendToSheet({
        email: email,
        userType: results.dnaCode,
        assessmentType: 'Singles',
        scores
      });
      setEmailSubmitted(true);
    } catch (error) {
      console.error('Error submitting email:', error);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  if (!results) {
    return (
      <ResultsContainer>
        <ResultsCard>
          <Title>Results Not Available</Title>
          <Subtitle>Please complete the assessment to view your results.</Subtitle>
          <ActionButtons>
            <Button onClick={() => navigate('/assessment')}>
              Take Assessment
            </Button>
          </ActionButtons>
        </ResultsCard>
      </ResultsContainer>
    );
  }

  const dnaType = DATING_DNA_TYPES[results.dnaCode];
  const strandMap = {
    'SOCIAL_ENERGY': 'Social Energy',
    'ATTRACTION_STYLE': 'Attraction Style',
    'DECISION_FILTER': 'Decision Filter',
    'RELATIONSHIP_PACE': 'Relationship Pace'
  };

  return (
    <DNAContainer className="min-h-screen">
      <DNACard className="max-w-4xl mx-auto">
        <DNASection className="text-center mb-8">
          <DNAHeroTitle>Your Dating DNA™ Results</DNAHeroTitle>
          <DNAHeroSubtitle>Discover your unique approach to love and relationships</DNAHeroSubtitle>
          <div className="text-4xl font-bold text-dna-primary mb-4">{results.dnaCode}</div>
          <DNASectionTitle>{dnaType ? dnaType.name : 'My Dating DNA™ Type'}</DNASectionTitle>
          <DNACardText className="text-lg">
            {dnaType ? dnaType.description : 'Your unique combination of traits creates a distinctive approach to relationships.'}
          </DNACardText>
        </DNASection>

        <DNAGrid className="mb-8">
          {results.percentages.map((percentage, index) => {
            const strandInfo = getStrandDescription(percentage.strand, percentage.dominant);
            return (
              <DNACard key={percentage.strand} className="p-6">
                <DNACardTitle>{strandMap[percentage.strand]}</DNACardTitle>
                <div className="text-2xl font-bold text-dna-primary mb-2">{percentage.dominant}</div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                  <div 
                    className="bg-gradient-to-r from-dna-primary to-dna-secondary h-3 rounded-full transition-all duration-500"
                    style={{ width: `${percentage.percentage}%` }}
                  ></div>
                </div>
                <DNACardText className="mb-4">
                  {strandInfo.description}
                </DNACardText>
                <div className="space-y-2">
                  <DNACardText className="text-sm">
                    <strong>💪 Key Strength:</strong> {strandInfo.keyStrength}
                  </DNACardText>
                  <DNACardText className="text-sm">
                    <strong>🎯 Key Challenge:</strong> {strandInfo.keyChallenge}
                  </DNACardText>
                  <DNACardText className="text-sm">
                    <strong>🚀 Action Step:</strong> {strandInfo.actionStep}
                  </DNACardText>
                </div>
              </DNACard>
            );
          })}
        </DNAGrid>

        {/* Type Snapshot Section */}
        <DNASection className="mb-8">
          <DNASectionTitle>🔍 Your Type Snapshot</DNASectionTitle>
          <DNACard className="p-6">
            <DNACardText className="mb-4">
              As a <strong>{dnaType ? dnaType.name : 'My Dating DNA™ Type'}</strong>, your unique combination of traits creates a distinctive approach to relationships. 
              Your {results.percentages.find(p => p.strand === 'SOCIAL_ENERGY')?.dominant === 'C' ? 'natural social energy' : 'preference for deeper connections'} 
              combines with your {results.percentages.find(p => p.strand === 'ATTRACTION_STYLE')?.dominant === 'P' ? 'present-focused attraction style' : 'future-oriented vision'} 
              to create a dating approach that's uniquely yours.
            </DNACardText>
            <DNACardText>
              Your {results.percentages.find(p => p.strand === 'DECISION_FILTER')?.dominant === 'L' ? 'logical decision-making' : 'emotional intuition'} 
              helps you navigate relationship choices, while your {results.percentages.find(p => p.strand === 'RELATIONSHIP_PACE')?.dominant === 'S' ? 'structured approach' : 'organic pace'} 
              determines how you build connections over time. Understanding these dynamics is key to leveraging your strengths and addressing your growth areas.
            </DNACardText>
          </DNACard>
        </DNASection>

        <DNAGrid className="mb-8">
          <DNACard className="p-6">
            <DNACardTitle>💪 Your Dating Strengths</DNACardTitle>
            <div className="space-y-2">
              {dnaType ? dnaType.strengths.map((strength, index) => (
                <DNACardText key={index} className="text-sm">• {strength}</DNACardText>
              )) : [
                'Natural ability to connect with compatible people',
                'Clear understanding of your relationship needs',
                'Authentic approach to dating and relationships',
                'Strong sense of self in romantic contexts'
              ].map((strength, index) => (
                <DNACardText key={index} className="text-sm">• {strength}</DNACardText>
              ))}
            </div>
          </DNACard>

          <DNACard className="p-6">
            <DNACardTitle>🎯 Growth Opportunities</DNACardTitle>
            <div className="space-y-2">
              {dnaType ? dnaType.challenges.map((challenge, index) => (
                <DNACardText key={index} className="text-sm">• {challenge}</DNACardText>
              )) : [
                'Developing communication strategies for your type',
                'Understanding how to leverage your natural strengths',
                'Building confidence in your unique dating approach',
                'Learning to recognize compatible partners'
              ].map((challenge, index) => (
                <DNACardText key={index} className="text-sm">• {challenge}</DNACardText>
              ))}
            </div>
          </DNACard>
        </DNAGrid>

        <DNASection className="mb-8">
          <DNACard className="p-6 text-center bg-gradient-to-br from-dna-primary/5 to-dna-secondary/5 border border-dna-primary/20">
            <DNACardTitle>📧 Get Your Full Report</DNACardTitle>
            <div className="flex items-center justify-center gap-4 flex-wrap mb-4">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
                disabled={emailSubmitted}
                className="w-full max-w-sm px-4 py-3 border-2 border-gray-300 rounded-full text-base focus:outline-none focus:border-dna-primary transition-colors"
              />
              <DNAButton
                onClick={handleEmailSubmit}
                disabled={!email || emailSubmitted || isSubmitting}
                className="px-6 py-3"
              >
                {emailSubmitted ? '✓ Submitted' : isSubmitting ? 'Submitting...' : 'Submit'}
              </DNAButton>
            </div>
            <DNACardText className="text-sm text-gray-600">
              {emailSubmitted 
                ? 'Thank you! We\'ll send you a detailed report with personalized insights and recommendations.'
                : 'We\'ll send you a detailed report with personalized insights and recommendations.'
              }
            </DNACardText>
          </DNACard>
        </DNASection>

        {/* Premium Upgrade Section */}
        <DNASection className="mb-8">
          <DNACard className="p-8 text-center bg-gradient-to-br from-purple-600 to-blue-600 text-white">
            <div className="text-5xl mb-4">⭐</div>
            <DNACardTitle className="text-white mb-4">Upgrade to Premium Report</DNACardTitle>
            <DNACardText className="text-white/90 mb-6 text-lg">
              Get a comprehensive 16-page personality analysis with detailed insights, personalized strategies, and actionable recommendations.
            </DNACardText>
            <div className="space-y-2 mb-6 max-w-md mx-auto">
              <DNACardText className="text-white/90 text-sm">✓ Complete personality breakdown</DNACardText>
              <DNACardText className="text-white/90 text-sm">✓ Detailed compatibility insights</DNACardText>
              <DNACardText className="text-white/90 text-sm">✓ Personalized dating strategies</DNACardText>
              <DNACardText className="text-white/90 text-sm">✓ Communication tips for your type</DNACardText>
              <DNACardText className="text-white/90 text-sm">✓ Relationship growth roadmap</DNACardText>
            </div>
            <div className="text-4xl font-bold mb-6">$19</div>
            <DNAButton
              onClick={() => navigate('/checkout?type=premium&assessment=single')}
              className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
            >
              Upgrade Now
            </DNAButton>
          </DNACard>
        </DNASection>

        {/* Premium Teaser Section */}
        <DNASection className="mb-8">
          <DNACard className="p-6 bg-gray-50 border border-gray-200">
            <DNASectionTitle className="text-center mb-4">⭐ Want the Full Roadmap?</DNASectionTitle>
            <DNACardText className="text-center mb-6">
              Your core assessment reveals the foundation of your dating personality. 
              Unlock the complete roadmap with our Premium Report to discover:
            </DNACardText>
            <div className="space-y-3 mb-6 max-w-2xl mx-auto">
              <DNACardText className="text-sm">🎯 Your best and worst matches — and how to handle them</DNACardText>
              <DNACardText className="text-sm">📊 Detailed compatibility analysis with specific personality types</DNACardText>
              <DNACardText className="text-sm">💬 Advanced communication strategies tailored to your type</DNACardText>
              <DNACardText className="text-sm">🚀 Your detailed growth roadmap for the next 12 months</DNACardText>
              <DNACardText className="text-sm">💡 Advanced partner communication tips and conflict resolution</DNACardText>
              <DNACardText className="text-sm">🔍 Deep dive analysis of how your strands interact and influence each other</DNACardText>
            </div>
            <div className="text-center">
              <DNAButton
                onClick={() => navigate('/premium-singles')}
                className="px-8 py-3 text-lg font-semibold"
              >
                Unlock Premium Report - $19
              </DNAButton>
            </div>
          </DNACard>
        </DNASection>

        <DNAButtonGroup className="justify-center">
          <DNAButton
            onClick={onRestart}
            variant="outline"
          >
            Retake Assessment
          </DNAButton>
          <DNAButton
            onClick={() => navigate('/')}
          >
            Back to Home
          </DNAButton>
        </DNAButtonGroup>
      </DNACard>
    </DNAContainer>
  );
}