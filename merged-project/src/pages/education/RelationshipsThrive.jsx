import React from 'react';
import { Link } from 'react-router-dom';

function RelationshipsThrive() {
  const relatedArticles = [
    { title: 'The Neurochemistry of Love', path: '/education/neurochemistry-love', readTime: '7 min', category: 'Relationship Science' },
    { title: 'Conflict Resolution', path: '/education/conflict-resolution', readTime: '8 min', category: 'Relationship Science' },
    { title: 'Communication Skills', path: '/education/communication-skills', readTime: '7 min', category: 'Dating Basics' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Featured Image */}
      <div className="relative bg-gradient-to-br from-emerald-900 via-green-800 to-teal-800 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <nav className="mb-8">
            <Link to="/education" className="text-white/80 hover:text-white flex items-center text-sm font-medium">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Education Hub
            </Link>
          </nav>
          
          <div className="max-w-4xl">
            <div className="flex items-center mb-6">
              <span className="inline-block bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full mr-4">
                RELATIONSHIP SCIENCE
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>🌱 6 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              What Makes Relationships Thrive
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              The research-backed ingredients for lasting, fulfilling partnerships
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">JG</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Dr. John Gottman</p>
                  <p className="text-white/70 text-sm">Relationship Researcher & Therapist</p>
                </div>
              </div>
              <div className="flex space-x-3">
                <button className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </button>
                <button className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </button>
                <button className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-xl max-w-none">
          {/* Key Insight Box */}
          <div className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-2xl p-8 mb-12 shadow-sm">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-emerald-900 mb-3">🌟 Research Insight</h3>
                <p className="text-emerald-800 text-lg leading-relaxed">
                  After studying over <strong>3,000 couples</strong> for 40+ years, researchers have identified specific behaviors that predict relationship success with <strong>94% accuracy</strong>. The good news? These skills can be learned.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">The Science of Relationship Success</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              What separates couples who thrive from those who merely survive? Decades of research have revealed that successful relationships aren't built on luck, perfect compatibility, or even intense passion—they're built on specific, learnable skills and behaviors.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              The most comprehensive relationship research comes from Dr. John Gottman's "Love Lab," where thousands of couples have been observed and followed for decades. This research has identified clear patterns that distinguish thriving relationships from struggling ones.
            </p>
          </div>

          {/* The Four Pillars */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🏛️ The Four Pillars of Thriving Relationships</h2>
            
            <div className="space-y-8">
              {/* Pillar 1: Emotional Connection */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">💙</span>
                  </span>
                  1. Deep Emotional Connection
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">🗺️ Love Maps</h4>
                    <p className="text-blue-800 text-sm mb-3">Knowing your partner's inner world</p>
                    <ul className="space-y-2 text-blue-700">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Their dreams and aspirations</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Current stresses and worries</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Childhood experiences that shaped them</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>What makes them feel loved</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">💕 Fondness & Admiration</h4>
                    <p className="text-blue-800 text-sm mb-3">Maintaining positive feelings</p>
                    <ul className="space-y-2 text-blue-700">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Regularly expressing appreciation</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Focusing on their positive qualities</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Remembering why you fell in love</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Giving them the benefit of the doubt</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Pillar 2: Positive Communication */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-green-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">💬</span>
                  </span>
                  2. Positive Communication Patterns
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">🎯 Turning Toward</h4>
                    <p className="text-green-800 text-sm mb-3">Responding to connection attempts</p>
                    <ul className="space-y-1 text-green-700 text-sm">
                      <li>• Acknowledging their comments</li>
                      <li>• Showing interest in their day</li>
                      <li>• Responding to emotional bids</li>
                      <li>• Being present and engaged</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">🤝 Accepting Influence</h4>
                    <p className="text-green-800 text-sm mb-3">Being open to your partner's input</p>
                    <ul className="space-y-1 text-green-700 text-sm">
                      <li>• Considering their perspective</li>
                      <li>• Compromising when appropriate</li>
                      <li>• Sharing decision-making power</li>
                      <li>• Valuing their opinions</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">🌟 Positive Sentiment</h4>
                    <p className="text-green-800 text-sm mb-3">Maintaining overall positivity</p>
                    <ul className="space-y-1 text-green-700 text-sm">
                      <li>• 5:1 positive to negative ratio</li>
                      <li>• Expressing gratitude regularly</li>
                      <li>• Using humor appropriately</li>
                      <li>• Celebrating successes together</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Pillar 3: Conflict Management */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">⚖️</span>
                  </span>
                  3. Healthy Conflict Management
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-amber-900 mb-3">✅ What Thriving Couples Do</h4>
                    <ul className="space-y-2 text-amber-800">
                      <li className="flex items-start"><span className="text-amber-500 mr-2">•</span>Start conversations gently</li>
                      <li className="flex items-start"><span className="text-amber-500 mr-2">•</span>Take breaks when emotions run high</li>
                      <li className="flex items-start"><span className="text-amber-500 mr-2">•</span>Focus on specific behaviors, not character</li>
                      <li className="flex items-start"><span className="text-amber-500 mr-2">•</span>Accept that some problems are perpetual</li>
                      <li className="flex items-start"><span className="text-amber-500 mr-2">•</span>Repair attempts during arguments</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-amber-900 mb-3">❌ The Four Horsemen to Avoid</h4>
                    <ul className="space-y-2 text-amber-800">
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span><strong>Criticism:</strong> Attacking character vs. behavior</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span><strong>Contempt:</strong> Superiority, sarcasm, eye-rolling</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span><strong>Defensiveness:</strong> Playing victim, counter-attacking</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span><strong>Stonewalling:</strong> Shutting down, withdrawing</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Pillar 4: Shared Meaning */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">🎯</span>
                  </span>
                  4. Creating Shared Meaning
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">🏠 Building Your Culture</h4>
                    <ul className="space-y-2 text-purple-800">
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Creating rituals and traditions</li>
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Establishing shared goals and dreams</li>
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Defining your relationship values</li>
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Supporting each other's life purposes</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">🌟 Shared Vision</h4>
                    <ul className="space-y-2 text-purple-800">
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Discussing your hopes for the future</li>
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Creating a family mission statement</li>
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Honoring each other's spiritual beliefs</li>
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Building legacy together</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Daily Habits */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🌱 Daily Habits of Thriving Couples</h2>
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-white font-bold text-sm">🌅</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-teal-900 mb-2">Morning Connection</h4>
                      <p className="text-teal-800 text-sm">Start each day with a meaningful interaction—even just 2 minutes of focused attention</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-white font-bold text-sm">💬</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-teal-900 mb-2">Daily Check-ins</h4>
                      <p className="text-teal-800 text-sm">Ask about their day, share your own experiences, and really listen to the answers</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-white font-bold text-sm">🙏</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-teal-900 mb-2">Express Gratitude</h4>
                      <p className="text-teal-800 text-sm">Notice and acknowledge the small things they do—appreciation is relationship fuel</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-white font-bold text-sm">🤗</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-teal-900 mb-2">Physical Affection</h4>
                      <p className="text-teal-800 text-sm">Hugs, kisses, holding hands—physical touch releases bonding hormones</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-white font-bold text-sm">📱</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-teal-900 mb-2">Device-Free Time</h4>
                      <p className="text-teal-800 text-sm">Create sacred spaces for connection without digital distractions</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-white font-bold text-sm">🌙</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-teal-900 mb-2">Bedtime Ritual</h4>
                      <p className="text-teal-800 text-sm">End the day together—share highlights, express love, or simply be present</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* The 5:1 Ratio */}
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-2xl p-8 mb-16">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-rose-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-rose-900 mb-3">📊 The Magic 5:1 Ratio</h3>
                <p className="text-rose-800 text-lg leading-relaxed mb-4">
                  Thriving couples maintain at least <strong>5 positive interactions for every 1 negative interaction</strong>. This doesn't mean avoiding conflict—it means building a strong foundation of positivity that can weather inevitable storms.
                </p>
                <div className="bg-white/60 rounded-xl p-4">
                  <p className="text-rose-900 font-semibold mb-2">Positive Interactions Include:</p>
                  <p className="text-rose-800">Compliments, expressions of interest, affection, humor, empathy, active listening, and acts of kindness.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Building Your Thriving Relationship */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🚀 Your Action Plan for a Thriving Relationship</h2>
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-indigo-900 mb-2">Assess Your Current State</h4>
                    <p className="text-indigo-800">Honestly evaluate which of the four pillars need the most attention in your relationship</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-indigo-900 mb-2">Start Small</h4>
                    <p className="text-indigo-800">Choose one daily habit to implement this week—consistency matters more than perfection</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-indigo-900 mb-2">Practice Together</h4>
                    <p className="text-indigo-800">Share this information with your partner and commit to growing together</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-indigo-900 mb-2">Be Patient</h4>
                    <p className="text-indigo-800">Relationship skills take time to develop—celebrate small improvements along the way</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Assessment CTA */}
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-2xl p-8 mb-16">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-cyan-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-cyan-900 mb-3">🧬 Discover Your Relationship Strengths</h3>
                <p className="text-cyan-800 text-lg mb-6">
                  Our Dating DNA assessment helps you identify your natural relationship strengths and areas for growth, providing personalized strategies for building a thriving partnership.
                </p>
                <Link
                  to="/assessment"
                  className="bg-cyan-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-cyan-700 transition-colors inline-block"
                >
                  Take Your Assessment Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      <div className="bg-gradient-to-br from-gray-50 to-blue-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Continue Your Journey</h2>
            <p className="text-xl text-gray-600">Deepen your relationship knowledge</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedArticles.map((article, index) => (
              <Link
                key={index}
                to={article.path}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-to-br from-emerald-400 to-green-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 mb-3 text-lg group-hover:text-emerald-600 transition-colors">
                    {article.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{article.readTime}</span>
                    <span className="text-emerald-600 text-sm font-semibold group-hover:text-emerald-700 flex items-center">
                      Read Article
                      <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RelationshipsThrive;