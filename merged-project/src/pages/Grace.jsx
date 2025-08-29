import React from 'react';
import GraceAI from '../components/GraceAI/index.jsx';
import { DNAContainer, DNANav, DNALogo, DNAButton } from '../components/DatingDNAComponents';

const Grace = () => {
  // Custom configuration for Grace within Dating DNA
  const graceConfig = {
    theme: {
      primary: 'from-emerald-600 to-teal-600',
      primaryHover: 'from-emerald-700 to-teal-700',
      primaryText: 'text-emerald-600',
      background: 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900',
    },
    texts: {
      brandName: 'Grace AI',
      tagline: 'Your AI Relationship Coach',
      description: 'Get personalized relationship guidance and insights through AI-powered coaching. Discover your patterns, understand your needs, and build healthier relationships.',
      ctaText: 'Start Your Coaching Session',
    },
    features: {
      emergencyExit: true,
      crisisResources: true,
      landingPage: true, // Enable full landing page
      testimonials: true, // Enable testimonials section
    }
  };

  // Callback handlers
  const handleMessage = (message, allMessages) => {
    console.log('Grace message:', message);
    // You can add analytics tracking here
    // analytics.track('grace_message', { role: message.role, type: message.type });
  };

  const handleChatStart = () => {
    console.log('Grace chat started');
    // You can add analytics tracking here
    // analytics.track('grace_chat_started');
  };

  const handleEmergencyExit = () => {
    // Navigate back to Dating DNA home
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen dna-background">
      {/* Header with Dating DNA branding */}
      <DNANav>
        <DNAContainer>
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-white font-serif">Dating DNA™</span>
              <span className="mx-3 text-white/60">•</span>
              <span className="text-xl text-emerald-400 font-semibold">Grace AI Coach</span>
            </div>
            <div className="flex items-center space-x-4">
              <DNAButton 
                as="a"
                href="/"
                variant="secondary"
                size="small"
              >
                ← Back to Dating DNA
              </DNAButton>
            </div>
          </div>
        </DNAContainer>
      </DNANav>

      {/* Grace AI Component */}
      <GraceAI
        config={graceConfig}
        onMessage={handleMessage}
        onChatStart={handleChatStart}
        onEmergencyExit={handleEmergencyExit}
        showLandingPage={true}
        className="min-h-screen"
      />
    </div>
  );
};

export default Grace;
