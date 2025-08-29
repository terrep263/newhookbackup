import { Link } from 'react-router-dom';
import { DNAContainer, DNASection, DNASectionTitle, DNACard, DNACardTitle, DNACardText, DNAButton, DNAGrid } from '../components/DatingDNAComponents';

function Trial({ trialStatus }) {
  const formatTime = (ms) => {
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  return (
    <DNAContainer>
      <DNASection>
        <div className="text-center mb-12">
          <DNASectionTitle>
            🎉 Welcome to Your Dating DNA™ Trial!
          </DNASectionTitle>
          <p className="text-xl text-dna-gray-300 mb-8">
            You're on day {trialStatus.day + 1} of your 7-day trial
          </p>
        
          {/* Trial Status Card */}
          <DNACard className="dna-gradient-bg p-6 mb-8">
            <DNAGrid cols={3}>
              <div className="text-center">
                <div className="text-3xl font-bold text-dna-blue-400">{trialStatus.day + 1}</div>
                <div className="text-dna-gray-300">Current Day</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-dna-purple-400">{formatTime(trialStatus.msRemaining)}</div>
                <div className="text-dna-gray-300">Time Remaining</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">7</div>
                <div className="text-dna-gray-300">Total Days</div>
              </div>
            </DNAGrid>
          </DNACard>

          {/* Progress Bar */}
          <div className="w-full bg-dna-dark-600 rounded-full h-3 mb-8">
            <div 
              className="dna-gradient h-3 rounded-full transition-all duration-500"
              style={{ width: `${((trialStatus.day + 1) / 7) * 100}%` }}
            ></div>
          </div>
        </div>
      </DNASection>

      {/* Daily Content Navigation */}
      <DNASection>
        <DNAGrid cols={2}>
          <DNACard>
            <DNACardTitle>📚 Today's Content</DNACardTitle>
            <DNACardText>
              Access your personalized content for day {trialStatus.day + 1}
            </DNACardText>
            <DNAButton as={Link} to={`/day/${trialStatus.day + 1}`} variant="primary">
              View Today's Content
            </DNAButton>
          </DNACard>

          <DNACard>
            <DNACardTitle>🎓 Education Center</DNACardTitle>
            <DNACardText>
              Learn about attachment theory and relationship psychology
            </DNACardText>
            <DNAButton as={Link} to="/education" variant="secondary">
              Explore Education
            </DNAButton>
          </DNACard>
        </DNAGrid>
      </DNASection>

      {/* Trial Benefits */}
      <DNASection>
        <DNACard className="p-8">
          <DNACardTitle className="text-center mb-6">
            ✨ What You Get During Your Trial
          </DNACardTitle>
          <DNAGrid cols={2}>
            <div>
              <h3 className="font-semibold text-green-400 mb-3">✅ Trial Features:</h3>
              <ul className="space-y-2 text-dna-gray-300">
                <li>• Daily personalized content</li>
                <li>• Educational resources</li>
                <li>• Relationship insights</li>
                <li>• Progress tracking</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-dna-purple-400 mb-3">🚀 After Trial:</h3>
              <ul className="space-y-2 text-dna-gray-300">
                <li>• Full assessment results</li>
                <li>• Premium content access</li>
                <li>• Advanced tools</li>
                <li>• Expert support</li>
              </ul>
            </div>
          </DNAGrid>
        </DNACard>
      </DNASection>

      {/* Call to Action */}
      {trialStatus.day >= 5 && (
        <DNASection>
          <div className="text-center">
            <DNACard className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 p-6">
              <h3 className="text-2xl font-bold text-white mb-3">
                ⏰ Trial Ending Soon!
              </h3>
              <p className="text-dna-gray-300 mb-4">
                Don't lose access to your personalized content. Subscribe now to continue your journey.
              </p>
              <DNAButton as={Link} to="/subscribe" variant="primary" size="large">
                Subscribe Now
              </DNAButton>
            </DNACard>
          </div>
        </DNASection>
      )}
    </DNAContainer>
  );
}

export default Trial;
