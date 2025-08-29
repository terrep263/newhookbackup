import React from 'react';
import { Link } from 'react-router-dom';

function AttachmentTheory() {
  const relatedArticles = [
    { title: 'Communication Skills for Couples', path: '/education/communication-skills', readTime: '7 min', category: 'Dating Basics' },
    { title: 'Building Trust in Relationships', path: '/education/building-trust', readTime: '6 min', category: 'Personal Growth' },
    { title: 'Healing from Past Relationships', path: '/education/healing-from-past', readTime: '9 min', category: 'Personal Growth' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Featured Image */}
      <div className="relative bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800 overflow-hidden">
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
              <span className="inline-block bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full mr-4">
                DATING BASICS
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>📚 5 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Attachment Theory Explained
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              How your childhood shapes your relationships and what you can do about it
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">DR</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Dr. Sarah Chen</p>
                  <p className="text-white/70 text-sm">Relationship Psychology Expert</p>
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
        {/* Article Introduction */}
        <div className="mb-12">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 mb-8 border border-purple-100">
            <div className="flex items-start">
              <div className="flex-shrink-0 mr-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-2">💡 Key Insight</h3>
                <p className="text-gray-700 leading-relaxed">
                  Your attachment style isn't permanent. With awareness and effort, you can develop more secure attachment patterns that lead to healthier, more fulfilling relationships.
                </p>
              </div>
            </div>
          </div>
          
          <div className="prose prose-xl max-w-none">
            <p className="text-xl leading-relaxed text-gray-700 font-light mb-8">
              Understanding attachment theory can revolutionize how you approach dating and relationships. Learn how your early experiences influence your romantic patterns and discover practical strategies to build healthier connections.
            </p>
          </div>
        </div>

        {/* Main Article Content */}
        <div className="space-y-16">
          {/* What is Attachment Theory Section */}
          <section>
            <div className="flex items-center mb-8">
              <div className="w-1 h-12 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-6"></div>
              <h2 className="text-3xl font-bold text-gray-900">What is Attachment Theory?</h2>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                Attachment theory, developed by psychologist John Bowlby in the 1950s, explains how the bonds we form with our primary caregivers in early childhood shape our relationships throughout life. These early experiences create internal working models that influence how we approach intimacy, trust, and emotional connection.
              </p>
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-3">🧠</span>
                  <h4 className="font-semibold text-gray-900">The Science Behind It</h4>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Research shows that attachment patterns formed in early childhood activate the same neural pathways in adult romantic relationships, influencing everything from trust levels to communication styles.
                </p>
              </div>
            </div>
          </section>

          {/* Four Attachment Styles Section */}
          <section>
            <div className="flex items-center mb-8">
              <div className="w-1 h-12 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-6"></div>
              <h2 className="text-3xl font-bold text-gray-900">The Four Attachment Styles</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">🔒</span>
                  <div>
                    <h3 className="text-xl font-bold text-green-800">Secure Attachment</h3>
                    <span className="text-sm text-green-600 font-medium">~50-60% of population</span>
                  </div>
                </div>
                <p className="text-green-700 mb-6 leading-relaxed">
                  People with secure attachment feel comfortable with intimacy and independence. They trust easily, communicate openly, and handle conflict constructively.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-green-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Comfortable with emotional closeness
                  </div>
                  <div className="flex items-center text-green-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Trust others and themselves
                  </div>
                  <div className="flex items-center text-green-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Handle rejection and conflict well
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 border border-yellow-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">😰</span>
                  <div>
                    <h3 className="text-xl font-bold text-yellow-800">Anxious-Preoccupied</h3>
                    <span className="text-sm text-yellow-600 font-medium">The Worrier</span>
                  </div>
                </div>
                <p className="text-yellow-700 mb-6 leading-relaxed">
                  Anxious individuals crave intimacy but fear abandonment. They often worry about their partner's feelings and may become clingy or demanding in relationships.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-yellow-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    Intense fear of abandonment
                  </div>
                  <div className="flex items-center text-yellow-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    Need constant reassurance
                  </div>
                  <div className="flex items-center text-yellow-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    Overthink relationship dynamics
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-sky-50 border border-blue-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">🚪</span>
                  <div>
                    <h3 className="text-xl font-bold text-blue-800">Avoidant-Dismissive</h3>
                    <span className="text-sm text-blue-600 font-medium">The Independent</span>
                  </div>
                </div>
                <p className="text-blue-700 mb-6 leading-relaxed">
                  Avoidant people value independence over intimacy. They may seem emotionally distant and struggle to open up or commit to relationships.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-blue-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    Value independence over closeness
                  </div>
                  <div className="flex items-center text-blue-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    Difficulty expressing emotions
                  </div>
                  <div className="flex items-center text-blue-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    Struggle with commitment
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-rose-50 border border-red-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-3">🌪️</span>
                  <div>
                    <h3 className="text-xl font-bold text-red-800">Fearful-Avoidant</h3>
                    <span className="text-sm text-red-600 font-medium">The Conflicted</span>
                  </div>
                </div>
                <p className="text-red-700 mb-6 leading-relaxed">
                  Fearful individuals want close relationships but fear getting hurt. They may push people away while simultaneously craving connection.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-red-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    Desire intimacy but fear rejection
                  </div>
                  <div className="flex items-center text-red-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    Push-pull behavior in relationships
                  </div>
                  <div className="flex items-center text-red-700 text-sm">
                    <svg className="w-4 h-4 mr-2 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    May sabotage good relationships
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* How This Affects Dating Section */}
          <section>
            <div className="flex items-center mb-8">
              <div className="w-1 h-12 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-6"></div>
              <h2 className="text-3xl font-bold text-gray-900">How This Affects Your Dating Life</h2>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <p className="text-lg leading-relaxed text-gray-700 mb-8">
                Your attachment style influences everything from who you're attracted to, how you communicate, to how you handle breakups. Understanding your patterns can help you:
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Recognize unhealthy relationship dynamics</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Choose partners who complement your style</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Communicate more effectively</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Build healthier relationship habits</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                      <span className="text-white text-lg">🌱</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-green-900 font-bold mb-2">Growth Opportunity</h3>
                    <p className="text-green-800 leading-relaxed">
                      If you identify with anxious or avoidant patterns, remember that change is possible. Many people successfully develop more secure attachment through self-work and healthy relationships.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Practical Steps Section */}
          <section>
            <div className="flex items-center mb-8">
              <div className="w-1 h-12 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-6"></div>
              <h2 className="text-3xl font-bold text-gray-900">Practical Steps to Improve Your Attachment Style</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl p-8 border border-yellow-200">
                <div className="flex items-center mb-6">
                  <span className="text-3xl mr-3">😰</span>
                  <h3 className="text-xl font-bold text-yellow-800">For Anxious Attachment</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-yellow-200 rounded-full flex items-center justify-center mr-3 mt-1">
                      <span className="text-yellow-700 text-xs font-bold">1</span>
                    </div>
                    <p className="text-yellow-700">Practice self-soothing techniques like deep breathing and meditation</p>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-yellow-200 rounded-full flex items-center justify-center mr-3 mt-1">
                      <span className="text-yellow-700 text-xs font-bold">2</span>
                    </div>
                    <p className="text-yellow-700">Develop hobbies and interests outside relationships</p>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-yellow-200 rounded-full flex items-center justify-center mr-3 mt-1">
                      <span className="text-yellow-700 text-xs font-bold">3</span>
                    </div>
                    <p className="text-yellow-700">Learn to communicate needs without being demanding</p>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-yellow-200 rounded-full flex items-center justify-center mr-3 mt-1">
                      <span className="text-yellow-700 text-xs font-bold">4</span>
                    </div>
                    <p className="text-yellow-700">Build self-confidence through personal achievements</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-2xl p-8 border border-blue-200">
                <div className="flex items-center mb-6">
                  <span className="text-3xl mr-3">🚪</span>
                  <h3 className="text-xl font-bold text-blue-800">For Avoidant Attachment</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center mr-3 mt-1">
                      <span className="text-blue-700 text-xs font-bold">1</span>
                    </div>
                    <p className="text-blue-700">Practice emotional expression in safe environments</p>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center mr-3 mt-1">
                      <span className="text-blue-700 text-xs font-bold">2</span>
                    </div>
                    <p className="text-blue-700">Gradually increase intimacy in relationships</p>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center mr-3 mt-1">
                      <span className="text-blue-700 text-xs font-bold">3</span>
                    </div>
                    <p className="text-blue-700">Challenge negative beliefs about relationships</p>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center mr-3 mt-1">
                      <span className="text-blue-700 text-xs font-bold">4</span>
                    </div>
                    <p className="text-blue-700">Seek therapy to work through past trauma</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* MyDatingDNA Section */}
          <section>
            <div className="flex items-center mb-8">
              <div className="w-1 h-12 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-6"></div>
              <h2 className="text-3xl font-bold text-gray-900">How MyDatingDNA Can Help</h2>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100">
              <p className="text-lg leading-relaxed text-gray-700 mb-8">
                Our comprehensive assessment identifies your attachment patterns and provides personalized strategies for growth. You'll receive:
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Detailed Analysis</h4>
                    <p className="text-gray-600 text-sm">Comprehensive breakdown of your attachment style and relationship patterns</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Personalized Strategies</h4>
                    <p className="text-gray-600 text-sm">Specific action plans tailored to your unique attachment patterns</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Compatibility Insights</h4>
                    <p className="text-gray-600 text-sm">Learn which attachment styles complement yours for better partner selection</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">AI Coach Support</h4>
                    <p className="text-gray-600 text-sm">Ongoing guidance from Grace, your personal AI relationship coach</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl p-6 border border-purple-200 shadow-sm">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <span className="text-white text-xl">🧬</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-purple-900 font-bold text-lg mb-2">Ready to Discover Your Patterns?</h3>
                    <p className="text-purple-800 mb-4 leading-relaxed">
                      Take our Dating DNA assessment to get personalized insights about your attachment style and relationship patterns.
                    </p>
                    <Link
                      to="/assessment"
                      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 inline-flex items-center shadow-lg"
                    >
                      Take Your Assessment Now
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Related Articles */}
        <div className="mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center mb-8">
              <div className="w-1 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-4"></div>
              <h3 className="text-2xl font-bold text-gray-900">Continue Your Journey</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedArticles.map((article, index) => (
                <Link
                  key={index}
                  to={article.path}
                  className="group bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all transform hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {article.readTime}
                    </span>
                  </div>
                  <h4 className="font-bold text-gray-900 group-hover:text-purple-700 transition-colors mb-2 leading-tight">
                    {article.title}
                  </h4>
                  <div className="flex items-center text-purple-600 text-sm font-medium">
                    <span>Read more</span>
                    <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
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

export default AttachmentTheory;
