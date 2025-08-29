import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { subscribeToNewsletter, validateEmail } from '../lib/newsletterService';
import {
  DNAContainer,
  DNASection,
  DNASectionTitle,
  DNASectionSubtitle,
  DNAHeroTitle,
  DNAHeroSubtitle,
  DNACard,
  DNACardTitle,
  DNACardText,
  DNAButton,
  DNAGrid,
  DNAButtonGroup
} from '../components/DatingDNAComponents';

// Newsletter Form Component
function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateEmail(email)) {
      setMessage('Please enter a valid email address');
      setIsSuccess(false);
      return;
    }

    setIsSubmitting(true);
    setMessage('');

    try {
      const result = await subscribeToNewsletter(email);
      
      if (result.success) {
        setMessage('Thank you for subscribing! Check your email for confirmation.');
        setIsSuccess(true);
        setEmail('');
      } else {
        setMessage(result.message || 'Failed to subscribe. Please try again.');
        setIsSuccess(false);
      }
    } catch (error) {
      setMessage('Something went wrong. Please try again later.');
      setIsSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
      <div className="flex flex-col sm:flex-row gap-6">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          disabled={isSubmitting}
          className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 backdrop-blur-sm bg-white/90 font-medium text-lg disabled:opacity-50"
        />
        <button 
          type="submit"
          disabled={isSubmitting}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-lg font-bold hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-xl text-lg disabled:opacity-50 disabled:transform-none"
        >
          {isSubmitting ? 'Subscribing...' : 'Subscribe'}
        </button>
      </div>
      {message && (
        <p className={`text-sm mt-4 font-medium ${
          isSuccess ? 'text-green-300' : 'text-red-300'
        }`}>
          {message}
        </p>
      )}
    </form>
  );
}

function Education() {
  const categories = [
    {
      title: 'Dating Basics',
      description: 'Essential knowledge for building healthy relationships',
      icon: '💕',
      color: 'from-pink-500 to-rose-500',
      articles: [
        { title: 'Attachment Theory Explained', path: '/education/attachment-theory', readTime: '5 min' },
        { title: 'Communication Skills for Couples', path: '/education/communication-skills', readTime: '7 min' },
        { title: 'Red Flags vs Green Flags', path: '/education/red-flags-green-flags', readTime: '6 min' },
        { title: 'First Date Success Guide', path: '/education/first-date-success', readTime: '8 min' }
      ]
    },
    {
      title: 'Relationship Science',
      description: 'Evidence-based insights from psychology and neuroscience',
      icon: '🧠',
      color: 'from-purple-500 to-indigo-500',
      articles: [
        { title: 'The Neurochemistry of Love', path: '/education/neurochemistry-of-love', readTime: '10 min' },
        { title: 'What Makes Relationships Thrive', path: '/education/relationships-thrive', readTime: '8 min' },
        { title: 'Conflict Resolution Strategies', path: '/education/conflict-resolution', readTime: '9 min' },
        { title: 'Long-Distance Relationship Tips', path: '/education/long-distance-tips', readTime: '7 min' }
      ]
    },
    {
      title: 'Personal Growth',
      description: 'Develop yourself to attract better relationships',
      icon: '🌱',
      color: 'from-green-500 to-emerald-500',
      articles: [
        { title: 'Building Self-Confidence', path: '/education/building-confidence', readTime: '6 min' },
        { title: 'Setting Healthy Boundaries', path: '/education/setting-boundaries', readTime: '8 min' },
        { title: 'Emotional Intelligence in Dating', path: '/education/emotional-intelligence', readTime: '7 min' },
        { title: 'Healing from Past Relationships', path: '/education/healing-from-past', readTime: '9 min' }
      ]
    },
    {
      title: 'Tools & Resources',
      description: 'Practical guides and actionable resources',
      icon: '🛠️',
      color: 'from-blue-500 to-cyan-500',
      articles: [
        { title: 'Dating App Profile Guide', path: '/education/dating-app-profile', readTime: '5 min' },
        { title: 'Conversation Starters', path: '/education/conversation-starters', readTime: '4 min' },
        { title: 'Creative Date Ideas', path: '/education/creative-date-ideas', readTime: '6 min' },
        { title: 'Relationship Health Checklist', path: '/education/relationship-checklist', readTime: '3 min' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <DNASection variant="hero">
        <DNAContainer>
          <div className="text-center">
            <DNAHeroTitle>
              Dating & Relationship Education
            </DNAHeroTitle>
            <DNAHeroSubtitle>
              Evidence-based insights, practical tips, and expert guidance to transform your dating life and build lasting relationships
            </DNAHeroSubtitle>
            <DNAButtonGroup>
              <DNAButton variant="primary" to="/dating-dna">
                Take Your Assessment
              </DNAButton>
              <DNAButton variant="secondary">
                Get Weekly Tips
              </DNAButton>
            </DNAButtonGroup>
          </div>
        </DNAContainer>
      </DNASection>

      {/* Featured Content */}
      <DNASection>
        <DNAContainer>
          <DNASectionTitle>
            Start Your Journey
          </DNASectionTitle>
          <DNASectionSubtitle>
            Take our comprehensive assessment to get personalized insights
          </DNASectionSubtitle>
          
          <DNAGrid variant="two-column">
            <div className="space-y-8">
              <h3 className="text-4xl font-bold text-white font-serif">
                Discover Your Dating DNA
              </h3>
              <p className="text-xl text-white/80 leading-relaxed">
                Our scientifically-backed assessment analyzes your attachment style, 
                communication patterns, and relationship preferences to create your 
                personalized dating blueprint.
              </p>
              <div className="flex items-center space-x-4 text-lg text-white/70">
                <span>🔬 Research-backed</span>
                <span className="mx-2">•</span>
                <span>⭐ 4.9/5 rating</span>
              </div>
              <DNAButtonGroup>
                <DNAButton variant="primary" to="/dating-dna">
                  Singles Assessment
                </DNAButton>
                <DNAButton variant="gradient" to="/dating-dna">
                  Couples Assessment
                </DNAButton>
              </DNAButtonGroup>
            </div>
            <DNACard className="text-center">
              <div className="w-28 h-28 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <span className="text-5xl text-white">🧬</span>
              </div>
              <DNACardTitle>Free Assessment</DNACardTitle>
              <DNACardText>Get your personalized dating DNA report</DNACardText>
              <div className="flex justify-center">
                <DNAButton variant="primary" to="/dating-dna">
                  Start Now
                </DNAButton>
              </div>
            </DNACard>
          </DNAGrid>
        </DNAContainer>
      </DNASection>

      {/* Categories Grid */}
      <DNASection>
        <DNAContainer>
          <DNASectionTitle>
            Explore Our Educational Content
          </DNASectionTitle>
          
          <DNAGrid variant="two-column">
            {categories.map((category, index) => (
              <DNACard key={index} className="overflow-hidden">
                <div className={`bg-gradient-to-r ${category.color} p-8 text-white backdrop-blur-sm bg-white/20`}>
                  <div className="flex items-center">
                    <span className="text-5xl mr-6">{category.icon}</span>
                    <div>
                      <DNACardTitle className="text-white">{category.title}</DNACardTitle>
                      <p className="text-white/90 text-lg">{category.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="space-y-6">
                    {category.articles.map((article, articleIndex) => (
                      <Link
                        key={articleIndex}
                        to={article.path}
                        className="block p-5 rounded-lg backdrop-blur-sm bg-white/5 border border-white/20 hover:border-emerald-400/50 hover:bg-white/10 transition-all group shadow-lg"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-white group-hover:text-emerald-300 transition-colors text-lg">
                            {article.title}
                          </h4>
                          <span className="text-sm text-white/60 bg-white/10 px-3 py-1 rounded-full font-medium">
                            {article.readTime}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-white/20">
                    <Link
                      to={`/education/${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-emerald-300 hover:text-emerald-200 font-bold flex items-center text-lg"
                    >
                      View all {category.title} articles
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </DNACard>
            ))}
          </DNAGrid>
        </DNAContainer>
      </DNASection>

      {/* Newsletter Signup */}
      <DNASection>
        <DNAContainer>
          <DNACard className="text-center max-w-5xl mx-auto">
            <DNACardTitle>
              Get Weekly Dating & Relationship Tips
            </DNACardTitle>
            <DNACardText>
              Join 10,000+ people receiving expert advice, research insights, and practical strategies every week
            </DNACardText>
            <NewsletterForm />
            <p className="text-sm text-white/60 mt-6 font-medium">
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </DNACard>
        </DNAContainer>
      </DNASection>
    </div>
  );
}

export default Education;
