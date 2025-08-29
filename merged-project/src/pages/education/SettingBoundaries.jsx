import React from 'react';
import { Link } from 'react-router-dom';

function SettingBoundaries() {
  const relatedArticles = [
    { title: 'Building Self-Confidence', path: '/education/building-confidence', readTime: '8 min', category: 'Personal Growth' },
    { title: 'Emotional Intelligence', path: '/education/emotional-intelligence', readTime: '7 min', category: 'Personal Growth' },
    { title: 'Red Flags vs Green Flags', path: '/education/red-flags-green-flags', readTime: '6 min', category: 'Dating Basics' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Featured Image */}
      <div className="relative bg-gradient-to-br from-violet-900 via-purple-800 to-fuchsia-800 overflow-hidden">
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
              <span className="inline-block bg-violet-500 text-white text-xs font-bold px-3 py-1 rounded-full mr-4">
                PERSONAL GROWTH
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>🛡️ 9 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Setting Healthy Boundaries
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Protect your energy, values, and well-being while building stronger relationships
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-violet-400 to-purple-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">NC</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Dr. Nedra Tawwab</p>
                  <p className="text-white/70 text-sm">Boundaries Expert & Therapist</p>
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
          <div className="bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-200 rounded-2xl p-8 mb-12 shadow-sm">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-violet-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-violet-900 mb-3">🧠 Boundary Truth</h3>
                <p className="text-violet-800 text-lg leading-relaxed">
                  Boundaries aren't walls to keep people out—they're <strong>guidelines that help people know how to love you better</strong>. Healthy boundaries actually create more intimacy, not less.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Boundaries Matter in Dating</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Many people struggle with boundaries in dating because they fear being seen as "difficult" or "high-maintenance." But the opposite is true: people with healthy boundaries are more attractive because they know their worth and communicate their needs clearly.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Boundaries aren't about controlling others—they're about taking responsibility for your own well-being. When you set clear boundaries, you create a framework for healthy relationships where both people can thrive.
            </p>
          </div>

          {/* Types of Boundaries */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🎯 The 6 Types of Boundaries</h2>
            
            <div className="space-y-8">
              {/* Physical Boundaries */}
              <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-red-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">🤚</span>
                  </span>
                  Physical Boundaries
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-3">What They Include</h4>
                    <ul className="space-y-2 text-red-800 text-sm">
                      <li>• Personal space and touch preferences</li>
                      <li>• Sexual boundaries and consent</li>
                      <li>• Physical safety and comfort</li>
                      <li>• Access to your living space</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-3">Examples in Dating</h4>
                    <ul className="space-y-2 text-red-800 text-sm">
                      <li>• "I'm not comfortable with PDA yet"</li>
                      <li>• "I'd prefer to meet in public for our first few dates"</li>
                      <li>• "I need to take physical intimacy slowly"</li>
                      <li>• "Please ask before coming over"</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Emotional Boundaries */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">💙</span>
                  </span>
                  Emotional Boundaries
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">What They Include</h4>
                    <ul className="space-y-2 text-blue-800 text-sm">
                      <li>• Protecting your emotional energy</li>
                      <li>• Not taking responsibility for others' feelings</li>
                      <li>• Maintaining your own emotional identity</li>
                      <li>• Setting limits on emotional labor</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">Examples in Dating</h4>
                    <ul className="space-y-2 text-blue-800 text-sm">
                      <li>• "I can't be your therapist"</li>
                      <li>• "I need space to process my feelings"</li>
                      <li>• "I won't tolerate being yelled at"</li>
                      <li>• "Your mood doesn't determine mine"</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Time Boundaries */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-green-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">⏰</span>
                  </span>
                  Time Boundaries
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">What They Include</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• How you spend your time</li>
                      <li>• Availability for dates and communication</li>
                      <li>• Balancing relationship with other priorities</li>
                      <li>• Response time expectations</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">Examples in Dating</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• "I need advance notice for plans"</li>
                      <li>• "Weeknights are for my personal time"</li>
                      <li>• "I don't text during work hours"</li>
                      <li>• "I need one evening a week with friends"</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Digital Boundaries */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">📱</span>
                  </span>
                  Digital Boundaries
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">What They Include</h4>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• Social media interactions</li>
                      <li>• Phone and texting habits</li>
                      <li>• Privacy and password sharing</li>
                      <li>• Online presence and sharing</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">Examples in Dating</h4>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• "I don't share passwords until we're serious"</li>
                      <li>• "Please don't post photos of me without asking"</li>
                      <li>• "I turn my phone off during dinner"</li>
                      <li>• "I don't discuss our relationship on social media"</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Financial Boundaries */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-yellow-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">💰</span>
                  </span>
                  Financial Boundaries
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-yellow-900 mb-3">What They Include</h4>
                    <ul className="space-y-2 text-yellow-800 text-sm">
                      <li>• How money is spent on dates</li>
                      <li>• Financial independence and responsibility</li>
                      <li>• Gift-giving expectations</li>
                      <li>• Financial information sharing</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-yellow-900 mb-3">Examples in Dating</h4>
                    <ul className="space-y-2 text-yellow-800 text-sm">
                      <li>• "I prefer to split the bill"</li>
                      <li>• "I won't lend money in early dating"</li>
                      <li>• "I have a budget for dating expenses"</li>
                      <li>• "Let's discuss expensive date ideas first"</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Values Boundaries */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-teal-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">⭐</span>
                  </span>
                  Values & Beliefs Boundaries
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-teal-900 mb-3">What They Include</h4>
                    <ul className="space-y-2 text-teal-800 text-sm">
                      <li>• Core values and non-negotiables</li>
                      <li>• Religious or spiritual beliefs</li>
                      <li>• Political views and discussions</li>
                      <li>• Life goals and priorities</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-teal-900 mb-3">Examples in Dating</h4>
                    <ul className="space-y-2 text-teal-800 text-sm">
                      <li>• "I won't compromise on wanting children"</li>
                      <li>• "I don't date people who don't respect my beliefs"</li>
                      <li>• "Honesty is non-negotiable for me"</li>
                      <li>• "I need a partner who values family time"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* The CLEAR Method */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🎯 The CLEAR Method for Setting Boundaries</h2>
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-8">
              <p className="text-indigo-800 text-lg mb-8">A step-by-step approach to communicating boundaries effectively:</p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">C</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-indigo-900 mb-3">CLARIFY Your Needs</h4>
                    <p className="text-indigo-800 mb-4">Get clear on what you need before communicating it:</p>
                    <ul className="space-y-2 text-indigo-700">
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Identify what feels uncomfortable or draining</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Understand why this boundary is important to you</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Consider what you need to feel safe and respected</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Write down your boundary before discussing it</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">L</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-indigo-900 mb-3">LEAD with Kindness</h4>
                    <p className="text-indigo-800 mb-4">Approach the conversation with care and respect:</p>
                    <ul className="space-y-2 text-indigo-700">
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Choose a calm moment when you're both relaxed</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Use "I" statements instead of "you" accusations</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Acknowledge their feelings and perspective</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Express appreciation for their understanding</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">E</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-indigo-900 mb-3">EXPRESS Clearly</h4>
                    <p className="text-indigo-800 mb-4">Communicate your boundary directly and specifically:</p>
                    <ul className="space-y-2 text-indigo-700">
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Be specific about what you need</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Avoid over-explaining or justifying</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Use clear, simple language</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>State the boundary as a fact, not a request</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-indigo-900 mb-3">ADDRESS Consequences</h4>
                    <p className="text-indigo-800 mb-4">Explain what will happen if the boundary is crossed:</p>
                    <ul className="space-y-2 text-indigo-700">
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Be clear about natural consequences</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Don't threaten—state what you will do</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Make sure consequences are realistic and enforceable</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Follow through consistently if boundaries are violated</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">R</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-indigo-900 mb-3">REINFORCE Consistently</h4>
                    <p className="text-indigo-800 mb-4">Maintain your boundaries with consistency:</p>
                    <ul className="space-y-2 text-indigo-700">
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Don't make exceptions "just this once"</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Remind gently when boundaries are tested</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Appreciate when boundaries are respected</li>
                      <li className="flex items-start"><span className="text-indigo-500 mr-2">•</span>Adjust boundaries as relationships evolve</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Common Boundary Challenges */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">⚠️ Common Boundary Challenges</h2>
            
            <div className="space-y-8">
              {/* Fear of Rejection */}
              <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-red-900 mb-6">😰 "They'll Leave Me If I Set Boundaries"</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-3">The Fear</h4>
                    <ul className="space-y-2 text-red-800 text-sm">
                      <li>• Worried about being seen as difficult</li>
                      <li>• Fear of conflict or confrontation</li>
                      <li>• Believing you need to be "easy-going" to be loved</li>
                      <li>• Thinking boundaries will push people away</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">The Reality</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• Healthy people respect boundaries</li>
                      <li>• Boundaries attract the right people</li>
                      <li>• People who leave weren't right for you anyway</li>
                      <li>• Boundaries create deeper, more authentic connections</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Guilt and People-Pleasing */}
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-orange-900 mb-6">😔 Guilt and People-Pleasing</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-orange-900 mb-3">Signs of People-Pleasing</h4>
                    <ul className="space-y-2 text-orange-800 text-sm">
                      <li>• Saying yes when you want to say no</li>
                      <li>• Feeling guilty for having needs</li>
                      <li>• Constantly worrying about others' feelings</li>
                      <li>• Sacrificing your well-being for others</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">Healthy Alternatives</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• Remember: you're responsible for your feelings, not theirs</li>
                      <li>• Practice saying "Let me think about it" before agreeing</li>
                      <li>• Recognize that disappointment is not your fault</li>
                      <li>• Value your own needs as much as others'</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Boundary Pushback */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-6">🚫 When People Push Back</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">Common Pushback</h4>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• "You're being too sensitive"</li>
                      <li>• "That's not how relationships work"</li>
                      <li>• "You never used to mind"</li>
                      <li>• "You're being selfish"</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">How to Respond</h4>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• Stay calm and don't get defensive</li>
                      <li>• Repeat your boundary calmly</li>
                      <li>• Don't over-explain or justify</li>
                      <li>• "I understand you're disappointed, but this is what I need"</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">Red Flags</h4>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• Persistent boundary violations</li>
                      <li>• Anger or punishment for setting boundaries</li>
                      <li>• Gaslighting or manipulation</li>
                      <li>• Refusing to respect your "no"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Boundary Scripts */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">💬 Boundary Scripts for Dating</h2>
            
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h4 className="font-bold text-teal-900 mb-3">🕐 Time & Availability</h4>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">Last-Minute Plans</h5>
                      <p className="text-teal-800 text-sm">"I need at least 24 hours notice for plans. I'd love to see you, but I can't do spontaneous tonight."</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">Constant Texting</h5>
                      <p className="text-teal-800 text-sm">"I enjoy our conversations, but I need some phone-free time each day. I'll respond when I can."</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">Work-Life Balance</h5>
                      <p className="text-teal-800 text-sm">"I don't take personal calls during work hours. Let's talk tonight instead."</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <h4 className="font-bold text-teal-900 mb-3">💕 Physical & Emotional</h4>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">Physical Pace</h5>
                      <p className="text-teal-800 text-sm">"I really like you, and I want to take physical intimacy slowly. I hope you can respect that."</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">Emotional Dumping</h5>
                      <p className="text-teal-800 text-sm">"I care about you, but I'm not equipped to handle all your relationship problems with your ex right now."</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">Personal Space</h5>
                      <p className="text-teal-800 text-sm">"I need some alone time to recharge. It's not about you—it's how I take care of myself."</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Building Boundary Confidence */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">💪 Building Boundary Confidence</h2>
            
            <div className="space-y-8">
              {/* Start Small */}
              <div className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-emerald-900 mb-6">🌱 Start Small and Build Up</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-emerald-900 mb-3">Beginner Boundaries</h4>
                    <ul className="space-y-2 text-emerald-800 text-sm">
                      <li>• "I need to check my calendar first"</li>
                      <li>• "Let me get back to you on that"</li>
                      <li>• "I prefer to meet in public for now"</li>
                      <li>• "I don't discuss politics on dates"</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-emerald-900 mb-3">Intermediate Boundaries</h4>
                    <ul className="space-y-2 text-emerald-800 text-sm">
                      <li>• "I need space to process this"</li>
                      <li>• "That doesn't work for me"</li>
                      <li>• "I'm not comfortable with that"</li>
                      <li>• "I need you to respect my decision"</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-emerald-900 mb-3">Advanced Boundaries</h4>
                    <ul className="space-y-2 text-emerald-800 text-sm">
                      <li>• "This behavior is unacceptable"</li>
                      <li>• "I won't tolerate being spoken to that way"</li>
                      <li>• "If this continues, I'll need to reconsider our relationship"</li>
                      <li>• "I'm ending this conversation"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Assessment CTA */}
          <div className="bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-200 rounded-2xl p-8 mb-16">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-violet-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-violet-900 mb-3">🧬 Discover Your Boundary Style</h3>
                <p className="text-violet-800 text-lg mb-6">
                  Our Dating DNA assessment identifies your boundary patterns and provides personalized strategies for healthy relationship dynamics.
                </p>
                <Link
                  to="/assessment"
                  className="bg-violet-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-violet-700 transition-colors inline-block"
                >
                  Learn Your Boundary Blueprint
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      <div className="bg-gradient-to-br from-gray-50 to-violet-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Strengthen Your Foundation</h2>
            <p className="text-xl text-gray-600">Build healthy relationship skills</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedArticles.map((article, index) => (
              <Link
                key={index}
                to={article.path}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-to-br from-violet-400 to-purple-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 mb-3 text-lg group-hover:text-violet-600 transition-colors">
                    {article.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{article.readTime}</span>
                    <span className="text-violet-600 text-sm font-semibold group-hover:text-violet-700 flex items-center">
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

export default SettingBoundaries;