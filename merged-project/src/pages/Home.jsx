import React from 'react';
import { Link } from 'react-router-dom';
import {
  DNAHero,
  DNAHeroContent,
  DNAHeroVisual,
  DNAHeroTitle,
  DNAHeroSubtitle,
  DNAButtonGroup,
  DNAButton,
  DNAVisualCircle,
  DNASection,
  DNASectionTitle,
  DNASectionSubtitle,
  DNAGrid,
  DNACard,
  DNACardTitle,
  DNACardText,
  DNAStrandItem,
  DNAPricingCard,
  DNATestimonial
} from '../components/DatingDNAComponents';

function Home() {
  const PageContainer = ({ children }) => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  );

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <DNAHero>
        <DNAHeroContent>
          <DNAHeroTitle>
            Break the Cycle.<br />
            <span className="text-yellow-300">Find Love That Lasts.</span>
          </DNAHeroTitle>
          <DNAHeroSubtitle>
            Your Dating DNA™ reveals the hidden patterns sabotaging your love life — and gives you the plan to finally choose differently.
          </DNAHeroSubtitle>
          <DNAButtonGroup>
            <DNAButton variant="primary" to="/premium-singles">
              Dating DNA™ — $49
            </DNAButton>
            <DNAButton variant="secondary" to="/grace">
              Chat with Grace AI
            </DNAButton>
          </DNAButtonGroup>
        </DNAHeroContent>
        <DNAHeroVisual>
          <DNAVisualCircle />
        </DNAHeroVisual>
      </DNAHero>

      {/* Features Section */}
      <DNASection variant="light">
        <DNASectionTitle>
          Why Choose <span className="dna-text-gradient">Dating DNA™?</span>
        </DNASectionTitle>
        <DNASectionSubtitle>
          Our scientifically-backed approach goes beyond surface-level matching to reveal the deeper patterns that drive lasting relationships.
        </DNASectionSubtitle>
        
        <DNAGrid variant="cards">
          <DNACard>
            <div className="w-16 h-16 bg-dna-gradient rounded-2xl flex items-center justify-center mb-6">
              <span className="text-2xl text-white">🧬</span>
            </div>
            <DNACardTitle>Science-Based</DNACardTitle>
            <DNACardText>
              Built on decades of relationship research and psychological insights to identify what truly matters in compatibility.
            </DNACardText>
          </DNACard>
          
          <DNACard>
            <div className="w-16 h-16 bg-dna-gradient rounded-2xl flex items-center justify-center mb-6">
              <span className="text-2xl text-white">🤖</span>
            </div>
            <DNACardTitle>AI-Powered</DNACardTitle>
            <DNACardText>
              Advanced algorithms analyze your responses to create a personalized compatibility blueprint unique to you.
            </DNACardText>
          </DNACard>
          
          <DNACard>
            <div className="w-16 h-16 bg-dna-gradient rounded-2xl flex items-center justify-center mb-6">
              <span className="text-2xl text-white">💝</span>
            </div>
            <DNACardTitle>Proven Results</DNACardTitle>
            <DNACardText>
              Thousands of successful relationships formed by people who discovered their true compatibility patterns.
            </DNACardText>
          </DNACard>
        </DNAGrid>
      </DNASection>

      {/* Grace AI Section */}
      <DNASection>
        <DNAGrid variant="two-column">
          <div>
            <DNASectionTitle>
              Meet <span className="dna-text-gradient">Grace</span>, Your AI Dating Coach
            </DNASectionTitle>
            <DNASectionSubtitle>
              Grace combines cutting-edge psychology with artificial intelligence to provide personalized dating guidance that actually works. Get 24/7 support for all your relationship questions.
            </DNASectionSubtitle>
            
            <div className="space-y-4 mb-8">
              <DNAStrandItem>
                Personalized dating advice based on your unique profile
              </DNAStrandItem>
              <DNAStrandItem>
                Real-time conversation coaching and date planning
              </DNAStrandItem>
              <DNAStrandItem>
                Relationship guidance for every stage of dating
              </DNAStrandItem>
            </div>
            
            <DNAButton as={Link} to="/grace" variant="primary">
              Chat with Grace Now
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </DNAButton>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-dna-blue-50 to-dna-purple-50 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-4 shadow-dna-card">
                  <p className="text-dna-dark font-medium">"How should I start a conversation on dating apps?"</p>
                </div>
                <div className="bg-dna-gradient text-white rounded-2xl p-4 ml-8">
                  <p className="text-sm opacity-90 mb-2">Grace AI</p>
                  <p>Based on your Dating DNA™, I recommend starting with a question about their interests. Your personality type responds well to genuine curiosity...</p>
                </div>
              </div>
            </div>
          </div>
        </DNAGrid>
      </DNASection>

      {/* How It Works Section */}
      <DNASection variant="light">
        <DNASectionTitle>
          How <span className="dna-text-gradient">Dating DNA™</span> Works
        </DNASectionTitle>
        <DNASectionSubtitle>
          Discover your unique compatibility blueprint in just four simple steps.
        </DNASectionSubtitle>
        
        <DNAGrid variant="four-column">
          <div className="text-center">
            <div className="w-20 h-20 bg-dna-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-white">1</span>
            </div>
            <h3 className="text-xl font-bold mb-4 text-dna-dark">Take Assessment</h3>
            <DNACardText>
              Complete our scientifically-designed questionnaire about your personality, values, and relationship preferences.
            </DNACardText>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-dna-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-white">2</span>
            </div>
            <h3 className="text-xl font-bold mb-4 text-dna-dark">AI Analysis</h3>
            <DNACardText>
              Our advanced algorithms analyze your responses to identify your unique dating patterns and compatibility factors.
            </DNACardText>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-dna-blue-500 to-dna-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-white">3</span>
            </div>
            <h3 className="text-xl font-bold mb-4 text-dna-dark">Get Your DNA</h3>
            <DNACardText>
              Receive your personalized Dating DNA™ profile with detailed insights about your relationship style.
            </DNACardText>
          </div>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-dna-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl font-bold text-white">4</span>
            </div>
            <h3 className="text-xl font-bold mb-4 text-dna-dark">Find Matches</h3>
            <DNACardText>
              Use your insights to find compatible partners and build meaningful, lasting relationships.
            </DNACardText>
          </div>
        </DNAGrid>
      </DNASection>

      {/* Testimonial Section */}
      <DNASection>
        <DNATestimonial
          quote="I thought I was just unlucky in love. Turns out, I had a 'Rescuer' dating pattern – always attracted to people who needed fixing. My Dating DNA results were scary accurate. Within weeks of following my custom plan, I started noticing completely different types of people. I met David 2 months later, and we're engaged!"
          author="Sarah M."
          role="Teacher, Age 32"
          avatar="S"
        />
      </DNASection>

      {/* Assessment Options Section */}
      <DNASection variant="light">
        <DNASectionTitle>
          Choose Your <span className="dna-text-gradient">Dating DNA™</span> Journey
        </DNASectionTitle>
        <DNASectionSubtitle>
          Whether you're single and ready to find love or in a relationship looking to strengthen your bond, we have the perfect assessment for you.
        </DNASectionSubtitle>
        
        <DNAGrid variant="two-column">
          {/* Singles Assessment */}
          <DNAPricingCard
            title="Dating DNA™ Assessment"
            subtitle="Perfect for singles ready to discover their unique dating patterns and find meaningful connections."
            icon="💕"
            features={[
              "Comprehensive personality analysis",
              "Dating pattern identification",
              "Personalized matching insights",
              "Grace AI coaching access"
            ]}
            buttonText="Start Singles Assessment"
            buttonLink="/premium-singles"
            note="Takes 8-10 minutes • Instant results"
          />
          
          {/* Couples Assessment */}
          <DNAPricingCard
            title="Couples DNA™ Assessment"
            subtitle="Ideal for couples wanting to deepen their understanding and strengthen their relationship."
            icon="💑"
            features={[
              "Relationship compatibility analysis",
              "Communication style insights",
              "Growth opportunity identification",
              "Joint Grace AI sessions"
            ]}
            buttonText="Start Couples Assessment"
            buttonLink="/premium-couples"
            note="Takes 12-15 minutes • Both partners participate"
            variant="secondary"
          />
        </DNAGrid>
        
        {/* Grace AI Option */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="bg-dna-gradient rounded-3xl p-8 text-white text-center">
            <h3 className="text-3xl font-bold mb-4">Or Chat with Grace AI Directly</h3>
            <p className="text-xl mb-6 opacity-90">
              Not ready for a full assessment? Start with a conversation with Grace, your AI dating coach.
            </p>
            <DNAButton as={Link} to="/grace" variant="white">
              Chat with Grace Now
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </DNAButton>
          </div>
        </div>
      </DNASection>
    </main>
  );
}

export default Home;
