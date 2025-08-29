import React from 'react';
import { Link } from 'react-router-dom';

function CommunicationSkills() {
  const relatedArticles = [
    { title: 'Attachment Theory Explained', path: '/education/attachment-theory', readTime: '5 min', category: 'Dating Basics' },
    { title: 'Red Flags vs Green Flags', path: '/education/red-flags-green-flags', readTime: '6 min', category: 'Dating Basics' },
    { title: 'Conflict Resolution Strategies', path: '/education/conflict-resolution', readTime: '8 min', category: 'Dating Basics' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Featured Image */}
      <div className="relative bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-800 overflow-hidden">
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
              <span className="inline-block bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full mr-4">
                DATING BASICS
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>💬 7 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Communication Skills
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Master the art of meaningful conversation and build deeper connections
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">MC</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Maria Rodriguez</p>
                  <p className="text-white/70 text-sm">Communication Expert</p>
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

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-12 mb-12">
          <div className="prose prose-xl max-w-none">
            {/* Key Insight Box */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8 mb-12 shadow-sm">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mr-6">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-blue-900 mb-3">💡 Key Insight</h3>
                  <p className="text-blue-800 text-lg leading-relaxed">
                    Research shows that couples who practice active listening are <strong>40% more likely</strong> to report relationship satisfaction and have significantly lower rates of conflict escalation.
                  </p>
                </div>
              </div>
            </div>

            {/* Introduction */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">The Foundation of Connection</h2>
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                Communication isn't just about talking—it's about creating understanding, building trust, and fostering emotional intimacy. Research shows that couples who communicate effectively are 5 times more likely to have lasting, satisfying relationships.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Good communication isn't about being perfect—it's about being authentic, curious, and willing to understand your partner's perspective.
              </p>
            </div>

            {/* Core Communication Skills */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">The 5 Essential Communication Skills</h2>
              
              {/* Skill Cards */}
              <div className="space-y-8">
                {/* Active Listening */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
                  <div className="flex items-start mb-6">
                    <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mr-6">
                      <span className="text-white font-bold text-xl">1</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-green-900 mb-3">👂 Active Listening</h3>
                      <p className="text-green-800 text-lg leading-relaxed">
                        Active listening goes beyond simply hearing words. It involves fully concentrating on your partner, understanding their message, and responding thoughtfully.
                      </p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-green-900 mb-3">✅ Do This:</h4>
                      <ul className="space-y-2 text-green-800">
                        <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Put away distractions (phones, TV, etc.)</li>
                        <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Make eye contact and use open body language</li>
                        <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Ask clarifying questions</li>
                        <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Reflect back: "So what I'm hearing is..."</li>
                        <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Validate feelings: "That sounds really frustrating"</li>
                      </ul>
                    </div>
                    <div className="bg-white/50 rounded-xl p-4">
                      <h4 className="font-semibold text-green-900 mb-2">💬 Example Response:</h4>
                      <p className="text-green-800 italic">"I can see this is really important to you. Help me understand what you need from me right now."</p>
                    </div>
                  </div>
                </div>

                {/* I Statements */}
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl p-8">
                  <div className="flex items-start mb-6">
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mr-6">
                      <span className="text-white font-bold text-xl">2</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-blue-900 mb-3">💭 "I" Statements</h3>
                      <p className="text-blue-800 text-lg leading-relaxed">
                        Express your feelings and needs without blaming or criticizing your partner. This reduces defensiveness and opens up productive dialogue.
                      </p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                      <h4 className="font-semibold text-red-900 mb-3">❌ Instead of:</h4>
                      <ul className="space-y-2 text-red-800">
                        <li>"You never listen to me"</li>
                        <li>"You're always on your phone"</li>
                        <li>"You don't care about my feelings"</li>
                      </ul>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                      <h4 className="font-semibold text-green-900 mb-3">✅ Try This:</h4>
                      <ul className="space-y-2 text-green-800">
                        <li>"I feel unheard when I'm sharing something important"</li>
                        <li>"I'd love to have some uninterrupted time together"</li>
                        <li>"I need to feel like my emotions matter to you"</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Emotional Regulation */}
                <div className="bg-gradient-to-r from-purple-50 to-violet-50 border border-purple-200 rounded-2xl p-8">
                  <div className="flex items-start mb-4">
                    <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mr-6">
                      <span className="text-white font-bold text-xl">3</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-purple-900 mb-3">🧘 Emotional Regulation</h3>
                      <p className="text-purple-800 text-lg leading-relaxed">
                        Learn to manage your emotions during difficult conversations. Take breaks when needed and return when you can communicate calmly.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Empathy */}
                <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-2xl p-8">
                  <div className="flex items-start mb-4">
                    <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mr-6">
                      <span className="text-white font-bold text-xl">4</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-orange-900 mb-3">❤️ Empathy and Validation</h3>
                      <p className="text-orange-800 text-lg leading-relaxed">
                        Try to understand your partner's perspective, even if you disagree. Validation doesn't mean agreement—it means acknowledging their experience.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Clear Expression */}
                <div className="bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-2xl p-8">
                  <div className="flex items-start mb-4">
                    <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center mr-6">
                      <span className="text-white font-bold text-xl">5</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-pink-900 mb-3">🎯 Clear and Direct Expression</h3>
                      <p className="text-pink-800 text-lg leading-relaxed">
                        Be specific about your needs, feelings, and boundaries. Avoid expecting your partner to read your mind.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border-l-4 border-green-400 p-6 my-6">
              <h3 className="text-green-900 font-semibold mb-2">🌱 Practice Exercise</h3>
              <p className="text-green-800">
                Try the "Daily Appreciation" practice: Each day, share one specific thing you appreciated about your partner. This builds positive communication habits.
              </p>
            </div>

            {/* Common Communication Pitfalls */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Common Communication Pitfalls to Avoid</h2>
              
              <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-red-900 mb-6">The Four Horsemen (According to Dr. John Gottman)</h3>
                <p className="text-red-800 text-lg mb-6">
                  Research identifies four communication patterns that predict relationship failure:
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/50 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-2">🗡️ Criticism</h4>
                    <p className="text-red-800">Attacking character instead of addressing behavior</p>
                  </div>
                  <div className="bg-white/50 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-2">😤 Contempt</h4>
                    <p className="text-red-800">Showing superiority through sarcasm or eye-rolling</p>
                  </div>
                  <div className="bg-white/50 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-2">🛡️ Defensiveness</h4>
                    <p className="text-red-800">Playing victim instead of taking responsibility</p>
                  </div>
                  <div className="bg-white/50 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-2">🧱 Stonewalling</h4>
                    <p className="text-red-800">Shutting down and withdrawing from conversation</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Communication Techniques */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Advanced Communication Techniques</h2>
              
              <div className="space-y-8">
                <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-teal-900 mb-4">🌅 The Soft Start-Up</h3>
                  <p className="text-teal-800 text-lg mb-6">
                    Begin difficult conversations gently to prevent your partner from becoming defensive:
                  </p>
                  <div className="bg-white/60 rounded-xl p-6">
                    <p className="text-teal-900 font-semibold mb-2">Formula:</p>
                    <p className="text-teal-800 mb-4">"I feel [emotion] about [situation]. I need [specific request]."</p>
                    <p className="text-teal-900 font-semibold mb-2">Example:</p>
                    <p className="text-teal-800 italic">"I feel disconnected when we don't talk during dinner. I need us to put our phones away so we can connect."</p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-amber-900 mb-4">🔧 The Repair Attempt</h3>
                  <p className="text-amber-800 text-lg mb-6">
                    When conversations get heated, use repair attempts to de-escalate:
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white/60 rounded-lg p-4">
                      <p className="text-amber-800">"Can we take a break and come back to this?"</p>
                    </div>
                    <div className="bg-white/60 rounded-lg p-4">
                      <p className="text-amber-800">"I'm feeling overwhelmed. Can we slow down?"</p>
                    </div>
                    <div className="bg-white/60 rounded-lg p-4">
                      <p className="text-amber-800">"I love you and want to work this out"</p>
                    </div>
                    <div className="bg-white/60 rounded-lg p-4">
                      <p className="text-amber-800">"Let me try that again in a different way"</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Communication Styles for Different Situations */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Communication Styles for Different Situations</h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-blue-900 mb-4">☀️ Daily Check-ins</h3>
                  <ul className="space-y-3 text-blue-800">
                    <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>"How was your day? What was the best part?"</li>
                    <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>"Is there anything you need support with?"</li>
                    <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>"What are you looking forward to tomorrow?"</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-orange-900 mb-4">🤝 Conflict Resolution</h3>
                  <ul className="space-y-3 text-orange-800">
                    <li className="flex items-start"><span className="text-orange-500 mr-2">•</span>Focus on the specific issue, not past grievances</li>
                    <li className="flex items-start"><span className="text-orange-500 mr-2">•</span>Look for win-win solutions</li>
                    <li className="flex items-start"><span className="text-orange-500 mr-2">•</span>Take breaks if emotions get too high</li>
                    <li className="flex items-start"><span className="text-orange-500 mr-2">•</span>End with affirmation of your commitment</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-200 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-pink-900 mb-4">💕 Intimate Conversations</h3>
                  <ul className="space-y-3 text-pink-800">
                    <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Share vulnerabilities gradually</li>
                    <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Express appreciation and gratitude</li>
                    <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Discuss hopes and dreams together</li>
                    <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Create rituals for deeper connection</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Assessment CTA */}
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-2xl p-8 mb-16">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mr-6">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-purple-900 mb-3">🧬 Discover Your Communication Style</h3>
                  <p className="text-purple-800 text-lg mb-6">
                    Our Dating DNA assessment reveals your unique communication patterns and provides personalized strategies for better connection.
                  </p>
                  <Link
                    to="/assessment"
                    className="bg-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-purple-700 transition-colors inline-block"
                  >
                    Take Your Assessment Now
                  </Link>
                </div>
              </div>
            </div>

            {/* Building Your Communication Toolkit */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Building Your Communication Toolkit</h2>
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-8">
                <p className="text-lg text-emerald-800 mb-6">
                  Great communication is a skill that improves with practice. Start with these daily habits:
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center mr-3 mt-1">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <p className="text-emerald-800">Practice active listening in all your relationships</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center mr-3 mt-1">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <p className="text-emerald-800">Use "I" statements when expressing needs</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center mr-3 mt-1">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <p className="text-emerald-800">Validate emotions before problem-solving</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center mr-3 mt-1">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <p className="text-emerald-800">Schedule regular relationship check-ins</p>
                    </div>
                    <div className="flex items-start">
                      <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center mr-3 mt-1">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <p className="text-emerald-800">Celebrate small communication victories</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Final Tip */}
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200 rounded-2xl p-8 mb-16">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center mr-6">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-yellow-900 mb-3">⚡ Quick Tip</h3>
                  <p className="text-yellow-800 text-lg">
                    The <strong>24-hour rule</strong>: If something bothers you, address it within 24 hours. This prevents resentment from building up.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 py-16 -mx-4 sm:-mx-6 lg:-mx-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Continue Your Journey</h2>
              <p className="text-xl text-gray-600">Explore more articles to deepen your understanding</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedArticles.map((article, index) => (
                <Link
                  key={index}
                  to={article.path}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
                >
                  <div className="h-48 bg-gradient-to-br from-purple-400 to-pink-500 relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-gray-900 mb-3 text-lg group-hover:text-purple-600 transition-colors">
                      {article.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{article.readTime}</span>
                      <span className="text-purple-600 text-sm font-semibold group-hover:text-purple-700 flex items-center">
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
    </div>
  );
}

export default CommunicationSkills;