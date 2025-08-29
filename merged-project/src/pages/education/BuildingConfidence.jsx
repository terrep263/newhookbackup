import React from 'react';
import { Link } from 'react-router-dom';

function BuildingConfidence() {
  const relatedArticles = [
    { title: 'Setting Boundaries', path: '/education/setting-boundaries', readTime: '8 min', category: 'Personal Growth' },
    { title: 'Emotional Intelligence', path: '/education/emotional-intelligence', readTime: '7 min', category: 'Personal Growth' },
    { title: 'Communication Skills', path: '/education/communication-skills', readTime: '7 min', category: 'Dating Basics' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Featured Image */}
      <div className="relative bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-800 overflow-hidden">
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
                PERSONAL GROWTH
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>💪 8 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Building Unshakeable Self-Confidence
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Transform your inner dialogue and radiate authentic confidence in dating and life
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">KN</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Dr. Kristin Neff</p>
                  <p className="text-white/70 text-sm">Self-Compassion Researcher</p>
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
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-8 mb-12 shadow-sm">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-emerald-900 mb-3">🧠 Psychology Insight</h3>
                <p className="text-emerald-800 text-lg leading-relaxed">
                  True confidence isn't about feeling superior to others—it's about <strong>feeling comfortable with yourself</strong>, including your imperfections. Research shows this authentic confidence is far more attractive than false bravado.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">The Confidence Paradox in Dating</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              We're told to "just be confident" in dating, but what does that actually mean? Many people mistake arrogance for confidence or try to fake it until they make it. The truth is, authentic confidence comes from a deep sense of self-worth that doesn't depend on external validation.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Real confidence in dating means being comfortable with who you are while remaining open to growth. It's about knowing your worth without needing to prove it to everyone you meet. This kind of confidence is magnetic because it's genuine, stable, and doesn't require constant maintenance.
            </p>
          </div>

          {/* Understanding Confidence */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🎯 What Real Confidence Looks Like</h2>
            
            <div className="space-y-8">
              {/* Confident vs Insecure */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">💎 Confident vs. Insecure Behaviors</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3 flex items-center">
                      <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white text-xs">✓</span>
                      </span>
                      Confident Behaviors
                    </h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• Comfortable with silence in conversations</li>
                      <li>• Asks genuine questions about others</li>
                      <li>• Admits when they don't know something</li>
                      <li>• Sets boundaries without over-explaining</li>
                      <li>• Handles rejection gracefully</li>
                      <li>• Celebrates others' successes</li>
                      <li>• Takes responsibility for mistakes</li>
                      <li>• Expresses opinions without being defensive</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-3 flex items-center">
                      <span className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white text-xs">✗</span>
                      </span>
                      Insecure Behaviors
                    </h4>
                    <ul className="space-y-2 text-red-800 text-sm">
                      <li>• Constantly seeks validation and compliments</li>
                      <li>• Dominates conversations or stays silent</li>
                      <li>• Name-drops or brags frequently</li>
                      <li>• Gets defensive when questioned</li>
                      <li>• Takes rejection personally and reacts poorly</li>
                      <li>• Competes with or puts down others</li>
                      <li>• Makes excuses instead of owning mistakes</li>
                      <li>• Changes opinions based on others' reactions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* The SHINE Method */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">✨ The SHINE Method for Building Confidence</h2>
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-8">
              <p className="text-orange-800 text-lg mb-8">A systematic approach to developing authentic self-confidence:</p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">S</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-yellow-900 mb-3">SELF-AWARENESS</h4>
                    <p className="text-yellow-800 mb-4">Understand your strengths, values, and areas for growth:</p>
                    <ul className="space-y-2 text-yellow-700">
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Take personality assessments (Big Five, StrengthsFinder)</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Journal about your values and what matters to you</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Ask trusted friends what they see as your strengths</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Notice your inner critic and challenge negative self-talk</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">H</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-yellow-900 mb-3">HABITS of Self-Care</h4>
                    <p className="text-yellow-800 mb-4">Build daily practices that reinforce your worth:</p>
                    <ul className="space-y-2 text-yellow-700">
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Exercise regularly to feel strong and capable</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Dress in a way that makes you feel good</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Practice good hygiene and grooming</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Set and maintain healthy boundaries</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">I</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-yellow-900 mb-3">INNER DIALOGUE Transformation</h4>
                    <p className="text-yellow-800 mb-4">Change how you talk to yourself:</p>
                    <ul className="space-y-2 text-yellow-700">
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Replace "I can't" with "I'm learning how to"</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Practice self-compassion when you make mistakes</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Use affirmations based on evidence, not wishful thinking</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Celebrate small wins and progress</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">N</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-yellow-900 mb-3">NEW Experiences & Skills</h4>
                    <p className="text-yellow-800 mb-4">Build confidence through competence:</p>
                    <ul className="space-y-2 text-yellow-700">
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Learn new skills that interest you</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Take on challenges slightly outside your comfort zone</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Join groups or activities where you can contribute</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Volunteer for causes you care about</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">E</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-yellow-900 mb-3">ENVIRONMENT & Relationships</h4>
                    <p className="text-yellow-800 mb-4">Surround yourself with positivity:</p>
                    <ul className="space-y-2 text-yellow-700">
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Spend time with people who support and encourage you</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Limit time with people who consistently bring you down</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Create spaces that make you feel good</li>
                      <li className="flex items-start"><span className="text-yellow-500 mr-2">•</span>Consume media that inspires rather than compares</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Confidence in Dating Scenarios */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">💕 Confidence in Dating Scenarios</h2>
            
            <div className="space-y-8">
              {/* First Dates */}
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-pink-900 mb-6">🍽️ First Date Confidence</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-pink-900 mb-3">Before the Date</h4>
                    <ul className="space-y-2 text-pink-800 text-sm">
                      <li>• Choose an outfit that makes you feel comfortable</li>
                      <li>• Prepare a few conversation topics you're genuinely interested in</li>
                      <li>• Remind yourself: you're evaluating them too</li>
                      <li>• Set realistic expectations—it's just getting to know someone</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-pink-900 mb-3">During the Date</h4>
                    <ul className="space-y-2 text-pink-800 text-sm">
                      <li>• Ask questions because you're genuinely curious</li>
                      <li>• Share stories that show your personality</li>
                      <li>• Be present instead of worrying about impressions</li>
                      <li>• Trust that the right person will appreciate the real you</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Online Dating */}
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-6">📱 Online Dating Confidence</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">Profile Creation</h4>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• Use recent, authentic photos</li>
                      <li>• Write about your genuine interests</li>
                      <li>• Be specific about what you're looking for</li>
                      <li>• Show your personality, not just your achievements</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">Messaging</h4>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• Reference something specific from their profile</li>
                      <li>• Ask open-ended questions</li>
                      <li>• Don't take non-responses personally</li>
                      <li>• Move to meeting in person relatively quickly</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">Handling Rejection</h4>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• Remember it's about compatibility, not worth</li>
                      <li>• Don't argue or demand explanations</li>
                      <li>• Take breaks when feeling discouraged</li>
                      <li>• Focus on quality connections over quantity</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Overcoming Common Confidence Killers */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🚫 Overcoming Confidence Killers</h2>
            
            <div className="space-y-8">
              {/* Comparison */}
              <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-red-900 mb-6">📊 The Comparison Trap</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-3">❌ Harmful Comparisons</h4>
                    <ul className="space-y-2 text-red-800 text-sm">
                      <li>• Comparing your behind-the-scenes to others' highlight reels</li>
                      <li>• Focusing on what you lack instead of what you have</li>
                      <li>• Using others' success to diminish your own worth</li>
                      <li>• Constantly measuring yourself against unrealistic standards</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">✅ Healthy Perspective</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• Use others as inspiration, not competition</li>
                      <li>• Focus on your own growth and progress</li>
                      <li>• Remember that everyone has struggles you don't see</li>
                      <li>• Celebrate others' success without diminishing your own</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Perfectionism */}
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-orange-900 mb-6">🎯 Perfectionism vs. Excellence</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-3">Perfectionism (Harmful)</h4>
                    <ul className="space-y-2 text-red-800 text-sm">
                      <li>• All-or-nothing thinking</li>
                      <li>• Fear of making mistakes</li>
                      <li>• Procrastination due to fear of imperfection</li>
                      <li>• Self-worth tied to flawless performance</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">Excellence (Healthy)</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• Striving for improvement, not perfection</li>
                      <li>• Learning from mistakes and setbacks</li>
                      <li>• Taking action despite imperfection</li>
                      <li>• Self-worth independent of performance</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Daily Confidence Practices */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🌅 Daily Confidence-Building Practices</h2>
            
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h4 className="font-bold text-teal-900 mb-3">🌄 Morning Rituals</h4>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">Gratitude Practice</h5>
                      <p className="text-teal-800 text-sm">Write down 3 things you're grateful for, including one about yourself</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">Intention Setting</h5>
                      <p className="text-teal-800 text-sm">Choose one way you want to show up confidently today</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">Power Posing</h5>
                      <p className="text-teal-800 text-sm">Stand in a confident pose for 2 minutes to boost your energy</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <h4 className="font-bold text-teal-900 mb-3">🌙 Evening Reflections</h4>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">Win Documentation</h5>
                      <p className="text-teal-800 text-sm">Record one thing you did well today, no matter how small</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">Growth Mindset</h5>
                      <p className="text-teal-800 text-sm">Identify one lesson learned from challenges or mistakes</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">Self-Compassion</h5>
                      <p className="text-teal-800 text-sm">Speak to yourself as kindly as you would to a good friend</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Assessment CTA */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-8 mb-16">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-emerald-900 mb-3">🧬 Discover Your Confidence Style</h3>
                <p className="text-emerald-800 text-lg mb-6">
                  Our Dating DNA assessment reveals your unique confidence patterns and provides personalized strategies for authentic self-assurance.
                </p>
                <Link
                  to="/assessment"
                  className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-emerald-700 transition-colors inline-block"
                >
                  Build Your Confidence Blueprint
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      <div className="bg-gradient-to-br from-gray-50 to-emerald-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Continue Your Growth Journey</h2>
            <p className="text-xl text-gray-600">Build the foundation for lasting relationships</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedArticles.map((article, index) => (
              <Link
                key={index}
                to={article.path}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-to-br from-emerald-400 to-teal-500 relative overflow-hidden">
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

export default BuildingConfidence;