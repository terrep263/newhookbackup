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
  DNAGrid
} from '../components/DatingDNAComponents';

function Premium({ subscribed }) {
  if (!subscribed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
        <DNAContainer>
          <DNACard className="text-center max-w-2xl mx-auto">
            <DNAHeroTitle>Premium Access Required</DNAHeroTitle>
            <DNAHeroSubtitle>Please subscribe to access premium content and unlock the full potential of your Dating DNA experience.</DNAHeroSubtitle>
            <DNAButton variant="primary">
              Upgrade to Premium
            </DNAButton>
          </DNACard>
        </DNAContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      <DNAContainer>
        <DNACard className="text-center max-w-4xl mx-auto">
          <DNAHeroTitle>Premium Content</DNAHeroTitle>
          <DNAHeroSubtitle>Welcome to your premium experience! Enjoy exclusive insights, advanced features, and personalized guidance.</DNAHeroSubtitle>
          
          <DNAGrid cols={3}>
            <DNACard className="backdrop-blur-sm bg-white/5 border border-emerald-400/20">
              <div className="text-emerald-400 text-3xl mb-4">✨</div>
              <DNACardTitle>AI Insights</DNACardTitle>
              <DNACardText>Personalized recommendations powered by advanced AI</DNACardText>
            </DNACard>
            
            <DNACard className="backdrop-blur-sm bg-white/5 border border-purple-400/20">
              <div className="text-purple-400 text-3xl mb-4">🎯</div>
              <DNACardTitle>Advanced Analysis</DNACardTitle>
              <DNACardText>Deep compatibility insights and relationship guidance</DNACardText>
            </DNACard>
            
            <DNACard className="backdrop-blur-sm bg-white/5 border border-pink-400/20">
              <div className="text-pink-400 text-3xl mb-4">💎</div>
              <DNACardTitle>Exclusive Features</DNACardTitle>
              <DNACardText>Access to premium tools and personalized coaching</DNACardText>
            </DNACard>
          </DNAGrid>
        </DNACard>
      </DNAContainer>
    </div>
  );
}

export default Premium;
