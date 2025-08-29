import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DATING_DNA_TYPES } from '../data/datingDNAData';
import GraceAICoach from './GraceAICoach';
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

// All styled-components removed - using DNA design system

// All styled-components removed - using DNA design system

function Results() {
  const [results, setResults] = useState(null);
  // const [isUnlocked] = useState(true); // Changed to true - show full results immediately
  const navigate = useNavigate();

  useEffect(() => {
    const savedResults = localStorage.getItem('datingDNAResults');
    if (savedResults) {
      setResults(JSON.parse(savedResults));
    } else {
      navigate('/assessment');
    }
  }, [navigate]);

  const handleDownloadPDF = async () => {
    if (!results) return;

    const dnaType = DATING_DNA_TYPES[results.dnaCode];
    const compatibilityNames = (dnaType?.compatibility || []).map(t => (DATING_DNA_TYPES?.[t]?.name) || t).join(', ');

    const wrapper = document.createElement('div');
    wrapper.style.background = '#fff';
    wrapper.style.padding = '24px';
    wrapper.style.width = '800px';
    wrapper.style.boxSizing = 'border-box';

    const element = document.createElement('div');
    element.innerHTML = `
      <div style="font-family: Arial, sans-serif; color: #333;">
        <h1 style="color: #4f46e5; text-align: center; margin: 0 0 16px 0;">My Dating DNA™ – Assessment Results</h1>
        <div style="text-align: center; margin-bottom: 24px;">
          <div style="font-size: 32px; font-weight: 800; color: #10b981; letter-spacing: 2px;">${results.dnaCode}</div>
          <div style="font-size: 18px; font-weight: 600; color: #8b5cf6;">${dnaType?.name || ''}</div>
          <p style="margin: 12px auto 0; max-width: 650px; line-height: 1.6; color: #555;">${dnaType?.description || ''}</p>
        </div>

        <h2 style="border-bottom: 2px solid #e5e7eb; padding-bottom: 6px;">Executive Summary</h2>
        <p style="line-height: 1.6; color: #555;">${dnaType?.description || ''}</p>

        <h2 style="border-bottom: 2px solid #e5e7eb; padding-bottom: 6px; margin-top: 20px;">Your Superpowers</h2>
        <ul style="margin: 8px 0; padding-left: 18px;">
          ${(dnaType?.strengths || []).map(s => `<li style="margin: 6px 0;">${s}</li>`).join('')}
        </ul>

        <h2 style="border-bottom: 2px solid #e5e7eb; padding-bottom: 6px; margin-top: 20px;">Growth Opportunities</h2>
        <ul style="margin: 8px 0; padding-left: 18px;">
          ${(dnaType?.challenges || []).map(c => `<li style="margin: 6px 0;">${c}</li>`).join('')}
        </ul>

        <h2 style="border-bottom: 2px solid #e5e7eb; padding-bottom: 6px; margin-top: 20px;">Compatibility</h2>
        <p style="margin: 8px 0;">Best Matches: ${compatibilityNames}</p>

        <h2 style="border-bottom: 2px solid #e5e7eb; padding-bottom: 6px; margin-top: 20px;">Strategic Dating Insights</h2>
        <div>
          <h3 style="margin: 10px 0 6px;">Where to Meet Matches</h3>
          <ul style="margin: 8px 0; padding-left: 18px;">${(dnaType?.datingInsights?.whereToMeet || []).map(i => `<li style="margin: 6px 0;">${i}</li>`).join('')}</ul>
          <h3 style="margin: 14px 0 6px;">How to Spot Matches</h3>
          <ul style="margin: 8px 0; padding-left: 18px;">${(dnaType?.datingInsights?.howToSpotMatches || []).map(i => `<li style="margin: 6px 0;">${i}</li>`).join('')}</ul>
          <h3 style="margin: 14px 0 6px;">Conversation Starters</h3>
          <ul style="margin: 8px 0; padding-left: 18px;">${(dnaType?.datingInsights?.conversationStarters || []).map(i => `<li style="margin: 6px 0;">${i}</li>`).join('')}</ul>
        </div>

        <h2 style="border-bottom: 2px solid #e5e7eb; padding-bottom: 6px; margin-top: 20px;">Advanced Strategy</h2>
        <h3 style="margin: 10px 0 6px;">Relationship Timeline</h3>
        <ul style="margin: 8px 0; padding-left: 18px;">${(dnaType?.relationshipStrategy?.timeline || []).map(i => `<li style="margin: 6px 0;">${i}</li>`).join('')}</ul>
        <h3 style="margin: 14px 0 6px;">Red Flags to Watch For</h3>
        <ul style="margin: 8px 0; padding-left: 18px;">${(dnaType?.relationshipStrategy?.redFlags || []).map(i => `<li style="margin: 6px 0;">${i}</li>`).join('')}</ul>

        <h2 style="border-bottom: 2px solid #e5e7eb; padding-bottom: 6px; margin-top: 20px;">Professional Recommendations</h2>
        <h3 style="margin: 10px 0 6px;">Recommended Reading</h3>
        <ul style="margin: 8px 0; padding-left: 18px;">${(dnaType?.recommendations?.readingList || []).map(i => `<li style="margin: 6px 0;">${i}</li>`).join('')}</ul>
        <h3 style="margin: 14px 0 6px;">Development Areas</h3>
        <ul style="margin: 8px 0; padding-left: 18px;">${(dnaType?.recommendations?.developmentAreas || []).map(i => `<li style="margin: 6px 0;">${i}</li>`).join('')}</ul>
        <h3 style="margin: 14px 0 6px;">90-Day Action Plan</h3>
        <ul style="margin: 8px 0; padding-left: 18px;">${(dnaType?.recommendations?.actionPlan || []).map(i => `<li style="margin: 6px 0;">${i}</li>`).join('')}</ul>

        <div style="text-align: center; margin-top: 28px; color: #888; font-size: 12px;">
          Generated by My Dating DNA™ • ${new Date().toLocaleDateString()}
        </div>
      </div>
    `;

    wrapper.appendChild(element);
    document.body.appendChild(wrapper);

    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf')
      ]);

      const canvas = await html2canvas(wrapper, { scale: 2, useCORS: true, allowTaint: true });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`dating-dna-results-${results.dnaCode}.pdf`);
    } catch (err) {
      console.error('PDF generation failed', err);
    } finally {
      document.body.removeChild(wrapper);
    }
  };

  if (!results) {
    return <div>Loading...</div>;
  }

  const dnaType = DATING_DNA_TYPES[results.dnaCode];

  return (
    <DNAContainer>
      <DNACard className="max-w-4xl mx-auto">
        <DNASection className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-center py-12">
          <div className="text-6xl font-bold mb-4 tracking-widest text-shadow-lg md:text-4xl">{results.dnaCode}</div>
          <DNAHeroTitle className="text-white mb-4">Your Dating Personality Type: {dnaType.name}</DNAHeroTitle>
          <DNAHeroSubtitle className="text-white opacity-90 max-w-2xl mx-auto">{dnaType.description}</DNAHeroSubtitle>
        </DNASection>

        <div className="p-8">
          {/* Executive Summary Section */}
          <DNASection className="mb-8">
            <DNASectionTitle className="text-center mb-6">📋 Executive Summary</DNASectionTitle>
            <DNACardText className="text-center text-lg leading-relaxed text-gray-600">
              {dnaType.description}
            </DNACardText>
          </DNASection>

          {/* Detailed Strengths Analysis */}
          <DNASection className="mb-8">
            <DNASectionTitle className="text-center mb-6">💪 Detailed Strengths Analysis</DNASectionTitle>
            <DNAGrid className="grid-cols-1">
              <DNACard className="p-6">
                <DNACardTitle className="mb-4">Your Superpowers</DNACardTitle>
                <div className="space-y-3">
                  {dnaType.strengths.map((strength, index) => (
                    <DNACardText key={index} className="flex items-start">
                      <span className="text-purple-600 font-bold mr-3">•</span>
                      {strength}
                    </DNACardText>
                  ))}
                </div>
              </DNACard>
            </DNAGrid>
          </DNASection>

          {/* Growth Opportunities */}
          <DNASection className="mb-8">
            <DNASectionTitle className="text-center mb-6">🎯 Growth Opportunities</DNASectionTitle>
            <DNAGrid className="grid-cols-1">
              <DNACard className="p-6">
                <DNACardTitle className="mb-4">Areas for Development</DNACardTitle>
                <div className="space-y-3">
                  {dnaType.challenges.map((challenge, index) => (
                    <DNACardText key={index} className="flex items-start">
                      <span className="text-purple-600 font-bold mr-3">•</span>
                      {challenge}
                    </DNACardText>
                  ))}
                </div>
              </DNACard>
            </DNAGrid>
          </DNASection>

          {/* Strategic Dating Insights */}
          <DNASection className="mb-8">
            <DNASectionTitle className="text-center mb-6">🎯 Strategic Dating Insights</DNASectionTitle>
            <DNAGrid>
              <DNACard className="p-6">
                <DNACardTitle className="mb-4">Where to Meet Matches</DNACardTitle>
                <div className="space-y-3">
                  {dnaType.datingInsights?.whereToMeet?.map((place, index) => (
                    <DNACardText key={index} className="flex items-start">
                      <span className="text-purple-600 font-bold mr-3">•</span>
                      {place}
                    </DNACardText>
                  ))}
                </div>
              </DNACard>
              
              <DNACard className="p-6">
                <DNACardTitle className="mb-4">How to Spot Matches</DNACardTitle>
                <div className="space-y-3">
                  {dnaType.datingInsights?.howToSpotMatches?.map((tip, index) => (
                    <DNACardText key={index} className="flex items-start">
                      <span className="text-purple-600 font-bold mr-3">•</span>
                      {tip}
                    </DNACardText>
                  ))}
                </div>
              </DNACard>
              
              <DNACard className="p-6">
                <DNACardTitle className="mb-4">Conversation Starters</DNACardTitle>
                <div className="space-y-3">
                  {dnaType.datingInsights?.conversationStarters?.map((starter, index) => (
                    <DNACardText key={index} className="flex items-start">
                      <span className="text-purple-600 font-bold mr-3">•</span>
                      {starter}
                    </DNACardText>
                  ))}
                </div>
              </DNACard>
            </DNAGrid>
          </DNASection>

          {/* Advanced Dating Strategy */}
          <DNASection className="mb-8">
            <DNASectionTitle className="text-center mb-6">🚀 Advanced Dating Strategy</DNASectionTitle>
            <DNAGrid>
              <DNACard className="p-6">
                <DNACardTitle className="mb-4">Relationship Timeline</DNACardTitle>
                <div className="space-y-3">
                  {dnaType.relationshipStrategy?.timeline?.map((step, index) => (
                    <DNACardText key={index} className="flex items-start">
                      <span className="text-purple-600 font-bold mr-3">•</span>
                      {step}
                    </DNACardText>
                  ))}
                </div>
              </DNACard>
              
              <DNACard className="p-6">
                <DNACardTitle className="mb-4">Red Flags to Watch For</DNACardTitle>
                <div className="space-y-3">
                  {dnaType.relationshipStrategy?.redFlags?.map((flag, index) => (
                    <DNACardText key={index} className="flex items-start">
                      <span className="text-purple-600 font-bold mr-3">•</span>
                      {flag}
                    </DNACardText>
                  ))}
                </div>
              </DNACard>
            </DNAGrid>
          </DNASection>

          {/* Compatibility Analysis */}
          <DNASection className="mb-8">
            <DNASectionTitle className="text-center mb-6">💕 Compatibility Analysis</DNASectionTitle>
            <div className="flex flex-wrap gap-4 justify-center">
              {dnaType.compatibility.map((type, index) => (
                <div
                  key={type}
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-full font-semibold text-sm"
                >
                  {DATING_DNA_TYPES[type].name}
                </div>
              ))}
            </div>
          </DNASection>

          {/* Professional Recommendations */}
          <DNASection className="mb-8">
            <DNASectionTitle className="text-center mb-6">📚 Professional Recommendations</DNASectionTitle>
            <DNAGrid>
              <DNACard className="p-6">
                <DNACardTitle className="mb-4">Recommended Reading</DNACardTitle>
                <div className="space-y-3">
                  {dnaType.recommendations?.readingList?.map((book, index) => (
                    <DNACardText key={index} className="flex items-start">
                      <span className="text-purple-600 font-bold mr-3">•</span>
                      {book}
                    </DNACardText>
                  ))}
                </div>
              </DNACard>
              
              <DNACard className="p-6">
                <DNACardTitle className="mb-4">Development Areas</DNACardTitle>
                <div className="space-y-3">
                  {dnaType.recommendations?.developmentAreas?.map((area, index) => (
                    <DNACardText key={index} className="flex items-start">
                      <span className="text-purple-600 font-bold mr-3">•</span>
                      {area}
                    </DNACardText>
                  ))}
                </div>
              </DNACard>
              
              <DNACard className="p-6">
                <DNACardTitle className="mb-4">90-Day Action Plan</DNACardTitle>
                <div className="space-y-3">
                  {dnaType.recommendations?.actionPlan?.map((step, index) => (
                    <DNACardText key={index} className="flex items-start">
                      <span className="text-purple-600 font-bold mr-3">•</span>
                      {step}
                    </DNACardText>
                  ))}
                </div>
              </DNACard>
            </DNAGrid>
          </DNASection>

          {/* Premium Upgrade Upsell */}
          <DNASection className="mb-8">
            <DNACard className="p-8 bg-gray-50 border border-gray-200 text-center">
              <DNASectionTitle className="mb-4">⭐ Unlock Your Premium Dating DNA Report</DNASectionTitle>
              <DNACardText className="text-lg mb-6 max-w-2xl mx-auto">
                Upgrade now to get your complete roadmap.
              </DNACardText>
              <div className="space-y-2 mb-6 max-w-md mx-auto">
                <DNACardText className="flex items-center justify-center">
                  <span className="text-purple-600 font-bold mr-2">✓</span>
                  Get deeper insights into your results
                </DNACardText>
                <DNACardText className="flex items-center justify-center">
                  <span className="text-purple-600 font-bold mr-2">✓</span>
                  Personalized tips for lasting relationships
                </DNACardText>
                <DNACardText className="flex items-center justify-center">
                  <span className="text-purple-600 font-bold mr-2">✓</span>
                  90-day action plan based on your DNA type
                </DNACardText>
              </div>
              <DNAButton
                onClick={() => {
                  const base = (process.env.REACT_APP_MICROSITE_BASE_URL || window.location.origin)
                  const ref = localStorage.getItem('affiliateReferral') || ''
                  const email = localStorage.getItem('userEmail') || ''
                  const url = `${base}/api/checkout/premium-single` + (ref || email ? `?${new URLSearchParams({ ...(ref && { ref }), ...(email && { email }) }).toString()}` : '')
                  window.location.href = url
                }}
                className="px-8 py-3 text-lg font-semibold"
              >
                Upgrade to Premium Report - $19
              </DNAButton>
            </DNACard>
          </DNASection>

          {/* Grace AI Coach */}
          <DNASection className="mb-8">
            <DNASectionTitle className="text-center mb-6">💬 Chat with Grace, Your AI Relationship Coach</DNASectionTitle>
            <GraceAICoach dnaType={dnaType.code} />
          </DNASection>

          {/* Action Buttons */}
          <DNAButtonGroup className="justify-center gap-4 mb-8">
            <DNAButton
              onClick={handleDownloadPDF}
              className="px-6 py-3"
            >
              📄 Download Report
            </DNAButton>
            <DNAButton
              onClick={() => navigate('/assessment')}
              className="px-6 py-3 bg-gray-600 hover:bg-gray-700"
            >
              Retake Assessment
            </DNAButton>
            <DNAButton
              onClick={() => navigate('/')}
              className="px-6 py-3"
            >
              Back to Home
            </DNAButton>
          </DNAButtonGroup>
        </div>
      </DNACard>
    </DNAContainer>
  );
}

export default Results;