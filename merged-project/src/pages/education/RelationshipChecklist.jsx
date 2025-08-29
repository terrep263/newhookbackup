import React from 'react';
import { Link } from 'react-router-dom';

function RelationshipChecklist() {
  const relatedArticles = [
    { title: 'What Makes Relationships Thrive', path: '/education/relationships-thrive', readTime: '13 min', category: 'Relationship Science' },
    { title: 'Setting Healthy Boundaries', path: '/education/setting-boundaries', readTime: '11 min', category: 'Personal Growth' },
    { title: 'Red Flags vs Green Flags', path: '/education/red-flags-green-flags', readTime: '10 min', category: 'Dating Basics' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Featured Image */}
      <div className="relative bg-gradient-to-br from-indigo-900 via-blue-800 to-cyan-800 overflow-hidden">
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
              <span className="inline-block bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full mr-4">
                TOOLS & RESOURCES
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>📋 15 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              The Ultimate Relationship Checklist
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              A comprehensive guide to evaluate, strengthen, and maintain healthy relationships at every stage
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-cyan-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">JG</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Dr. John Gottman</p>
                  <p className="text-white/70 text-sm">Relationship Researcher & Author</p>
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
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-2xl p-8 mb-12 shadow-sm">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-indigo-900 mb-3">📊 The Power of Assessment</h3>
                <p className="text-indigo-800 text-lg leading-relaxed">
                  Regular relationship check-ins aren't about finding problems—they're about <strong>celebrating strengths</strong> and identifying opportunities for growth before small issues become big ones.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Your Relationship Health Check</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Just like you schedule regular health checkups, your relationship deserves the same attention. This comprehensive checklist helps you evaluate where you are, celebrate what's working, and identify areas for growth.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Based on decades of relationship research, this tool covers the essential elements that predict long-term relationship success. Use it solo for self-reflection, or better yet, go through it together with your partner.
            </p>
          </div>

          {/* How to Use This Checklist */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">📋 How to Use This Checklist</h2>
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-blue-900 mb-4">✅ For Each Statement</h4>
                  <div className="space-y-3">
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-green-900 text-sm mb-1">✓ Always/Often (3 points)</h6>
                      <p className="text-green-800 text-xs">This is a consistent strength in your relationship</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-yellow-900 text-sm mb-1">~ Sometimes (2 points)</h6>
                      <p className="text-yellow-800 text-xs">This happens but could be more consistent</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-orange-900 text-sm mb-1">? Rarely (1 point)</h6>
                      <p className="text-orange-800 text-xs">This is an area that needs attention</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-red-900 text-sm mb-1">✗ Never (0 points)</h6>
                      <p className="text-red-800 text-xs">This is a priority area for improvement</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 mb-4">💡 Tips for Success</h4>
                  <div className="space-y-3">
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-blue-900 text-sm mb-1">Be Honest</h6>
                      <p className="text-blue-800 text-xs">Answer based on reality, not what you wish were true</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-blue-900 text-sm mb-1">Focus on Recent Patterns</h6>
                      <p className="text-blue-800 text-xs">Consider the last 3-6 months, not isolated incidents</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-blue-900 text-sm mb-1">No Judgment</h6>
                      <p className="text-blue-800 text-xs">This is about growth, not criticism</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-blue-900 text-sm mb-1">Take Action</h6>
                      <p className="text-blue-800 text-xs">Use results to create specific improvement goals</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Communication & Connection */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">💬 Communication & Emotional Connection</h2>
            
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-emerald-900 mb-6">Rate Each Statement (0-3 points)</h3>
              
              <div className="space-y-4">
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-emerald-800 font-medium">We have meaningful conversations beyond daily logistics</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-emerald-800 font-medium">I feel heard and understood when I share my thoughts and feelings</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-emerald-800 font-medium">We express appreciation and gratitude regularly</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-emerald-800 font-medium">We can discuss difficult topics without it becoming a fight</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-emerald-800 font-medium">I feel emotionally safe and secure in this relationship</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-emerald-800 font-medium">We laugh together and enjoy each other's company</p>
                  </div>
                </div>
                
                <div className="bg-emerald-100 rounded-xl p-4 mt-6">
                  <p className="text-emerald-900 font-semibold">Communication & Connection Score: ___/18</p>
                </div>
              </div>
            </div>
          </div>

          {/* Trust & Respect */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🤝 Trust & Mutual Respect</h2>
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Rate Each Statement (0-3 points)</h3>
              
              <div className="space-y-4">
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-blue-800 font-medium">I trust my partner completely and feel trusted in return</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-blue-800 font-medium">We respect each other's boundaries and personal space</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-blue-800 font-medium">We keep our promises and commitments to each other</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-blue-800 font-medium">I feel respected for who I am, including my differences</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-blue-800 font-medium">We support each other's individual goals and dreams</p>
                  </div>
                </div>
                
                <div className="bg-blue-100 rounded-xl p-4 mt-6">
                  <p className="text-blue-900 font-semibold">Trust & Respect Score: ___/15</p>
                </div>
              </div>
            </div>
          </div>

          {/* Conflict Resolution */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">⚖️ Conflict Resolution & Problem Solving</h2>
            
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-purple-900 mb-6">Rate Each Statement (0-3 points)</h3>
              
              <div className="space-y-4">
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-purple-800 font-medium">We address problems directly rather than avoiding them</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-purple-800 font-medium">During disagreements, we focus on the issue, not attacking each other</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-purple-800 font-medium">We can apologize sincerely when we've made mistakes</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-purple-800 font-medium">We work together to find solutions that work for both of us</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-purple-800 font-medium">After conflicts, we repair and reconnect rather than holding grudges</p>
                  </div>
                </div>
                
                <div className="bg-purple-100 rounded-xl p-4 mt-6">
                  <p className="text-purple-900 font-semibold">Conflict Resolution Score: ___/15</p>
                </div>
              </div>
            </div>
          </div>

          {/* Intimacy & Romance */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">💕 Intimacy & Romance</h2>
            
            <div className="bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-rose-900 mb-6">Rate Each Statement (0-3 points)</h3>
              
              <div className="space-y-4">
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-rose-800 font-medium">We maintain physical affection and intimacy</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-rose-800 font-medium">We make effort to keep romance alive in our relationship</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-rose-800 font-medium">I feel desired and attractive to my partner</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-rose-800 font-medium">We prioritize quality time together without distractions</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-rose-800 font-medium">We can communicate openly about our intimate needs</p>
                  </div>
                </div>
                
                <div className="bg-rose-100 rounded-xl p-4 mt-6">
                  <p className="text-rose-900 font-semibold">Intimacy & Romance Score: ___/15</p>
                </div>
              </div>
            </div>
          </div>

          {/* Shared Goals & Future */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🎯 Shared Goals & Future Vision</h2>
            
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-amber-900 mb-6">Rate Each Statement (0-3 points)</h3>
              
              <div className="space-y-4">
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-amber-800 font-medium">We have similar values and life priorities</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-amber-800 font-medium">We discuss and plan for our future together</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-amber-800 font-medium">We support each other's personal growth and development</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-amber-800 font-medium">We make important decisions together as a team</p>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-4 flex items-start">
                  <div className="flex space-x-2 mr-4 mt-1">
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">0</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">1</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">2</span>
                    <span className="w-6 h-6 border-2 border-gray-300 rounded flex items-center justify-center text-xs">3</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-amber-800 font-medium">I'm excited about building a life together</p>
                  </div>
                </div>
                
                <div className="bg-amber-100 rounded-xl p-4 mt-6">
                  <p className="text-amber-900 font-semibold">Shared Goals & Future Score: ___/15</p>
                </div>
              </div>
            </div>
          </div>

          {/* Score Interpretation */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">📊 Understanding Your Results</h2>
            
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 border border-gray-200 rounded-2xl p-8">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Total Score: ___/78</h3>
                <p className="text-gray-700 mb-6">Add up all your section scores to get your overall relationship health score.</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <h4 className="font-bold text-green-900 mb-2">🌟 Thriving (65-78 points)</h4>
                    <p className="text-green-800 text-sm">Your relationship is strong and healthy. Focus on maintaining these positive patterns and continue growing together.</p>
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <h4 className="font-bold text-blue-900 mb-2">💪 Strong (52-64 points)</h4>
                    <p className="text-blue-800 text-sm">You have a solid foundation with room for growth. Identify 1-2 areas to focus on improving.</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                    <h4 className="font-bold text-yellow-900 mb-2">⚠️ Needs Attention (39-51 points)</h4>
                    <p className="text-yellow-800 text-sm">There are several areas that need work. Consider couples counseling or relationship education resources.</p>
                  </div>
                  
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <h4 className="font-bold text-red-900 mb-2">🚨 Crisis (0-38 points)</h4>
                    <p className="text-red-800 text-sm">Your relationship needs immediate attention. Professional help is strongly recommended.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Planning */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🎯 Creating Your Action Plan</h2>
            
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-indigo-900 mb-6">Next Steps Based on Your Results</h3>
              
              <div className="space-y-6">
                <div className="bg-white/60 rounded-xl p-6">
                  <h4 className="font-bold text-indigo-900 mb-3">1. Identify Your Lowest Scoring Areas</h4>
                  <p className="text-indigo-800 mb-4">Look at which sections scored lowest. These are your priority areas for improvement.</p>
                  <div className="bg-indigo-50 rounded-lg p-4">
                    <p className="text-indigo-900 font-medium mb-2">My Priority Areas:</p>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <input type="checkbox" className="mr-3" />
                        <span className="text-indigo-800">Communication & Emotional Connection</span>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" className="mr-3" />
                        <span className="text-indigo-800">Trust & Mutual Respect</span>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" className="mr-3" />
                        <span className="text-indigo-800">Conflict Resolution & Problem Solving</span>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" className="mr-3" />
                        <span className="text-indigo-800">Intimacy & Romance</span>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" className="mr-3" />
                        <span className="text-indigo-800">Shared Goals & Future Vision</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-6">
                  <h4 className="font-bold text-indigo-900 mb-3">2. Set Specific Goals</h4>
                  <p className="text-indigo-800 mb-4">For each priority area, set one specific, actionable goal.</p>
                  <div className="bg-indigo-50 rounded-lg p-4">
                    <p className="text-indigo-900 font-medium mb-2">Example Goals:</p>
                    <ul className="space-y-1 text-indigo-800 text-sm">
                      <li>• Have a 20-minute conversation without phones 3x per week</li>
                      <li>• Practice active listening by reflecting back what I hear</li>
                      <li>• Schedule weekly date nights for the next month</li>
                      <li>• Learn and use "I" statements during disagreements</li>
                      <li>• Discuss our 5-year vision together this month</li>
                    </ul>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-6">
                  <h4 className="font-bold text-indigo-900 mb-3">3. Create Accountability</h4>
                  <p className="text-indigo-800 mb-4">Share your goals with your partner and check in regularly on progress.</p>
                  <div className="bg-indigo-50 rounded-lg p-4">
                    <p className="text-indigo-900 font-medium mb-2">Accountability Ideas:</p>
                    <ul className="space-y-1 text-indigo-800 text-sm">
                      <li>• Weekly relationship check-ins</li>
                      <li>• Monthly progress reviews</li>
                      <li>• Couples counseling or coaching</li>
                      <li>• Relationship education courses</li>
                      <li>• Support from trusted friends or family</li>
                    </ul>
                  </div>
                </div>
                
                <div className="bg-white/60 rounded-xl p-6">
                  <h4 className="font-bold text-indigo-900 mb-3">4. Celebrate Progress</h4>
                  <p className="text-indigo-800 mb-4">Acknowledge improvements, no matter how small. Growth takes time and effort.</p>
                  <div className="bg-indigo-50 rounded-lg p-4">
                    <p className="text-indigo-900 font-medium mb-2">Ways to Celebrate:</p>
                    <ul className="space-y-1 text-indigo-800 text-sm">
                      <li>• Acknowledge each other's efforts</li>
                      <li>• Plan special dates to mark milestones</li>
                      <li>• Share progress with supportive friends</li>
                      <li>• Retake this assessment in 3-6 months</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Assessment CTA */}
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-2xl p-8 mb-16">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-indigo-900 mb-3">🧬 Get Personalized Relationship Insights</h3>
                <p className="text-indigo-800 text-lg mb-6">
                  Our Dating DNA assessment provides deeper insights into your relationship patterns and personalized strategies for building stronger connections.
                </p>
                <Link
                  to="/assessment"
                  className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition-colors inline-block"
                >
                  Discover Your Relationship DNA
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      <div className="bg-gradient-to-br from-gray-50 to-indigo-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Build Stronger Relationships</h2>
            <p className="text-xl text-gray-600">Tools and insights for lasting love</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedArticles.map((article, index) => (
              <Link
                key={index}
                to={article.path}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-to-br from-indigo-400 to-blue-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 mb-3 text-lg group-hover:text-indigo-600 transition-colors">
                    {article.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{article.readTime}</span>
                    <span className="text-indigo-600 text-sm font-semibold group-hover:text-indigo-700 flex items-center">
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

export default RelationshipChecklist;