import React from 'react';
import { Link } from 'react-router-dom';

function FirstDateSuccess() {
  const relatedArticles = [
    { title: 'Red Flags vs Green Flags', path: '/education/red-flags-green-flags', readTime: '6 min', category: 'Dating Basics' },
    { title: 'Communication Skills', path: '/education/communication-skills', readTime: '7 min', category: 'Dating Basics' },
    { title: 'Attachment Theory Explained', path: '/education/attachment-theory', readTime: '5 min', category: 'Dating Basics' }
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
                DATING BASICS
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>✨ 8 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              First Date Success Guide
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Master the art of first dates with confidence and authenticity
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">MJ</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Marcus Johnson</p>
                  <p className="text-white/70 text-sm">Dating Coach & Author</p>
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
                <h3 className="text-xl font-bold text-emerald-900 mb-3">⚡ Success Secret</h3>
                <p className="text-emerald-800 text-lg leading-relaxed">
                  Research shows that <strong>successful first dates</strong> focus 70% on getting to know each other and only 30% on impressing. People who ask thoughtful questions have <strong>85% higher</strong> second date rates.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">The Foundation of Great Connections</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              First dates don't have to be nerve-wracking experiences filled with awkward silences and second-guessing. With the right mindset and preparation, they can become exciting opportunities to discover genuine connections and have meaningful conversations.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              The key to first date success isn't about being perfect—it's about being authentically yourself while creating a comfortable environment for both of you to open up. This guide will walk you through everything from pre-date preparation to post-date follow-up.
            </p>
          </div>

          {/* Pre-Date Preparation */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🎯 Pre-Date Preparation</h2>
            
            <div className="space-y-8">
              {/* Mindset Preparation */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">🧠</span>
                  </span>
                  Mindset & Mental Preparation
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">✨ Positive Mindset</h4>
                    <ul className="space-y-2 text-blue-800">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>View it as meeting a new friend</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Focus on having fun, not outcomes</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Remember: they're nervous too</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">🎯 Set Realistic Expectations</h4>
                    <ul className="space-y-2 text-blue-800">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Goal: Get to know each other</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>No pressure for instant chemistry</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Be open to pleasant surprises</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Practical Preparation */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">📋</span>
                  </span>
                  Practical Preparation Checklist
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">👔 Appearance</h4>
                    <ul className="space-y-2 text-purple-800">
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Dress appropriately for venue</li>
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Feel comfortable in your outfit</li>
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Good hygiene is essential</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">📱 Logistics</h4>
                    <ul className="space-y-2 text-purple-800">
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Confirm time and location</li>
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Plan your route and timing</li>
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Have backup plans ready</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">💰 Financial Planning</h4>
                    <ul className="space-y-2 text-purple-800">
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Discuss payment beforehand</li>
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Bring enough money</li>
                      <li className="flex items-start"><span className="text-purple-500 mr-2">•</span>Be prepared to split or pay</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* During the Date */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">💫 During the Date: Making Magic Happen</h2>
            
            <div className="space-y-8">
              {/* Conversation Mastery */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">💬</span>
                  </span>
                  Conversation Mastery
                </h3>
                <div className="space-y-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-amber-900 mb-4">🗣️ Great Conversation Starters</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="font-semibold text-amber-800 mb-2">Light & Fun:</p>
                        <ul className="space-y-1 text-amber-700 text-sm">
                          <li>"What's been the highlight of your week?"</li>
                          <li>"If you could have dinner with anyone, who?"</li>
                          <li>"What's your go-to comfort food?"</li>
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-amber-800 mb-2">Deeper Connection:</p>
                        <ul className="space-y-1 text-amber-700 text-sm">
                          <li>"What are you passionate about lately?"</li>
                          <li>"What's something you've learned recently?"</li>
                          <li>"What does your ideal weekend look like?"</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-amber-900 mb-3">🚫 Topics to Avoid</h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">Ex-relationships</span>
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">Politics (initially)</span>
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">Money problems</span>
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">Negative complaints</span>
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">Future plans together</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Body Language & Presence */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-green-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">🤝</span>
                  </span>
                  Body Language & Presence
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">✅ Positive Signals</h4>
                    <ul className="space-y-2 text-green-800">
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Maintain good eye contact</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Lean in when they speak</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Smile genuinely and often</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Keep phone away</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Mirror their energy level</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">❌ What to Avoid</h4>
                    <ul className="space-y-2 text-green-800">
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Crossed arms or closed posture</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Constantly checking phone</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Looking around the room</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Fidgeting excessively</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Interrupting frequently</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Date Ideas */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🎨 Perfect First Date Ideas</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl p-6">
                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-white text-2xl">☕</span>
                </div>
                <h4 className="font-bold text-blue-900 mb-3">Coffee & Conversation</h4>
                <p className="text-blue-800 text-sm mb-3">Low pressure, easy to extend or end gracefully</p>
                <div className="text-xs text-blue-600">
                  <span className="bg-blue-100 px-2 py-1 rounded">30-60 min</span>
                  <span className="bg-blue-100 px-2 py-1 rounded ml-1">$10-20</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-white text-2xl">🎨</span>
                </div>
                <h4 className="font-bold text-green-900 mb-3">Museum or Gallery</h4>
                <p className="text-green-800 text-sm mb-3">Built-in conversation starters, shows culture</p>
                <div className="text-xs text-green-600">
                  <span className="bg-green-100 px-2 py-1 rounded">1-2 hours</span>
                  <span className="bg-green-100 px-2 py-1 rounded ml-1">$15-30</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-6">
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-white text-2xl">🚶</span>
                </div>
                <h4 className="font-bold text-purple-900 mb-3">Scenic Walk</h4>
                <p className="text-purple-800 text-sm mb-3">Natural conversation flow, beautiful setting</p>
                <div className="text-xs text-purple-600">
                  <span className="bg-purple-100 px-2 py-1 rounded">1-2 hours</span>
                  <span className="bg-purple-100 px-2 py-1 rounded ml-1">Free</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-6">
                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-white text-2xl">🍽️</span>
                </div>
                <h4 className="font-bold text-orange-900 mb-3">Casual Lunch</h4>
                <p className="text-orange-800 text-sm mb-3">More relaxed than dinner, natural end time</p>
                <div className="text-xs text-orange-600">
                  <span className="bg-orange-100 px-2 py-1 rounded">1-1.5 hours</span>
                  <span className="bg-orange-100 px-2 py-1 rounded ml-1">$25-50</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-200 rounded-2xl p-6">
                <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-white text-2xl">🎯</span>
                </div>
                <h4 className="font-bold text-teal-900 mb-3">Fun Activity</h4>
                <p className="text-teal-800 text-sm mb-3">Mini golf, bowling - breaks tension with play</p>
                <div className="text-xs text-teal-600">
                  <span className="bg-teal-100 px-2 py-1 rounded">1-2 hours</span>
                  <span className="bg-teal-100 px-2 py-1 rounded ml-1">$20-40</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6">
                <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-white text-2xl">🎪</span>
                </div>
                <h4 className="font-bold text-indigo-900 mb-3">Local Event</h4>
                <p className="text-indigo-800 text-sm mb-3">Farmers market, festival - shared experience</p>
                <div className="text-xs text-indigo-600">
                  <span className="bg-indigo-100 px-2 py-1 rounded">2-3 hours</span>
                  <span className="bg-indigo-100 px-2 py-1 rounded ml-1">$10-30</span>
                </div>
              </div>
            </div>
          </div>

          {/* Handling Challenges */}
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-2xl p-8 mb-16">
            <h3 className="text-2xl font-bold text-rose-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-rose-500 rounded-full flex items-center justify-center mr-4">
                <span className="text-white font-bold text-sm">🛠️</span>
              </span>
              Handling Common Challenges
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-white/60 rounded-xl p-4">
                  <h4 className="font-bold text-rose-900 mb-2">😰 Awkward Silences</h4>
                  <p className="text-rose-800 text-sm">Comment on your surroundings, ask about their day, or share a light observation</p>
                </div>
                <div className="bg-white/60 rounded-xl p-4">
                  <h4 className="font-bold text-rose-900 mb-2">🤐 They're Not Talking Much</h4>
                  <p className="text-rose-800 text-sm">Ask open-ended questions, share something about yourself first, be patient</p>
                </div>
                <div className="bg-white/60 rounded-xl p-4">
                  <h4 className="font-bold text-rose-900 mb-2">😬 No Chemistry</h4>
                  <p className="text-rose-800 text-sm">Stay kind and engaged, focus on having a pleasant time, end gracefully</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white/60 rounded-xl p-4">
                  <h4 className="font-bold text-rose-900 mb-2">📱 They're on Their Phone</h4>
                  <p className="text-rose-800 text-sm">Politely mention it once, if it continues, consider ending the date</p>
                </div>
                <div className="bg-white/60 rounded-xl p-4">
                  <h4 className="font-bold text-rose-900 mb-2">💸 Payment Awkwardness</h4>
                  <p className="text-rose-800 text-sm">Offer to split, be gracious either way, discuss beforehand if possible</p>
                </div>
                <div className="bg-white/60 rounded-xl p-4">
                  <h4 className="font-bold text-rose-900 mb-2">⏰ They're Late</h4>
                  <p className="text-rose-800 text-sm">Wait 15-20 minutes, use the time to relax, address it lightly when they arrive</p>
                </div>
              </div>
            </div>
          </div>

          {/* Post-Date Follow-up */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">📱 Post-Date Follow-up</h2>
            <div className="bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-200 rounded-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-violet-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-violet-900 mb-2">Send a Thank You Message</h4>
                    <p className="text-violet-800 mb-2">Within 24 hours, send a brief, genuine message</p>
                    <div className="bg-white/60 rounded-lg p-3 text-sm text-violet-700">
                      "Thanks for a lovely evening! I really enjoyed our conversation about [specific topic]. Hope you have a great rest of your week!"
                    </div>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-violet-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-violet-900 mb-2">Be Clear About Interest</h4>
                    <p className="text-violet-800">If interested, suggest a specific second date. If not, be kind but honest.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-violet-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-violet-900 mb-2">Reflect and Learn</h4>
                    <p className="text-violet-800">What went well? What would you do differently? Use each date as a learning experience.</p>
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
                <h3 className="text-xl font-bold text-cyan-900 mb-3">🧬 Optimize Your Dating Approach</h3>
                <p className="text-cyan-800 text-lg mb-6">
                  Discover your unique dating style and get personalized tips for creating authentic connections that lead to meaningful relationships.
                </p>
                <Link
                  to="/assessment"
                  className="bg-cyan-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-cyan-700 transition-colors inline-block"
                >
                  Take Your Dating DNA Assessment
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
            <p className="text-xl text-gray-600">Master more aspects of successful dating</p>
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

export default FirstDateSuccess;