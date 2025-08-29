import React from 'react';
import { Link } from 'react-router-dom';

function RedFlagsGreenFlags() {
  const relatedArticles = [
    { title: 'Attachment Theory Explained', path: '/education/attachment-theory', readTime: '5 min', category: 'Dating Basics' },
    { title: 'Communication Skills', path: '/education/communication-skills', readTime: '7 min', category: 'Dating Basics' },
    { title: 'First Date Success Guide', path: '/education/first-date-success', readTime: '8 min', category: 'Dating Basics' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Featured Image */}
      <div className="relative bg-gradient-to-br from-red-900 via-pink-800 to-purple-800 overflow-hidden">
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
              <span className="inline-block bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full mr-4">
                DATING BASICS
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>🚩 6 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Red Flags vs Green Flags
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Learn to spot the warning signs and positive indicators in dating
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-pink-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">DR</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Dr. Sarah Chen</p>
                  <p className="text-white/70 text-sm">Relationship Psychologist</p>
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
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-8 mb-12 shadow-sm">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-amber-900 mb-3">⚠️ Critical Insight</h3>
                <p className="text-amber-800 text-lg leading-relaxed">
                  Studies show that <strong>80% of people</strong> who ignore early red flags report relationship dissatisfaction within 6 months, while those who recognize green flags early have <strong>3x higher</strong> relationship success rates.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">The Art of Reading the Signs</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Dating is like learning a new language—one where actions speak louder than words, and the subtle signs often reveal more than grand gestures. Understanding the difference between red flags and green flags can save you from heartbreak and guide you toward healthy, fulfilling relationships.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Red flags are warning signs that indicate potential problems, incompatibilities, or unhealthy behaviors. Green flags, on the other hand, are positive indicators that suggest someone might be a good match for a healthy relationship. Learning to recognize both is crucial for making informed decisions about your romantic life.
            </p>
          </div>

          {/* Red Flags Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🚩 Major Red Flags to Watch For</h2>
            
            <div className="space-y-8">
              {/* Communication Red Flags */}
              <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-red-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">💬</span>
                  </span>
                  Communication Red Flags
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-3">🔇 Poor Communication</h4>
                    <ul className="space-y-2 text-red-800">
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Gives you the silent treatment</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Refuses to discuss problems</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Dismisses your feelings</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-3">🗣️ Disrespectful Language</h4>
                    <ul className="space-y-2 text-red-800">
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Uses insults or name-calling</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Makes degrading jokes about you</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Interrupts or talks over you</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Behavioral Red Flags */}
              <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-orange-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">⚡</span>
                  </span>
                  Behavioral Red Flags
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-orange-900 mb-3">🎭 Controlling Behavior</h4>
                    <ul className="space-y-2 text-orange-800">
                      <li className="flex items-start"><span className="text-orange-500 mr-2">•</span>Monitors your activities</li>
                      <li className="flex items-start"><span className="text-orange-500 mr-2">•</span>Isolates you from friends</li>
                      <li className="flex items-start"><span className="text-orange-500 mr-2">•</span>Makes decisions for you</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-orange-900 mb-3">😠 Anger Issues</h4>
                    <ul className="space-y-2 text-orange-800">
                      <li className="flex items-start"><span className="text-orange-500 mr-2">•</span>Explosive temper</li>
                      <li className="flex items-start"><span className="text-orange-500 mr-2">•</span>Road rage incidents</li>
                      <li className="flex items-start"><span className="text-orange-500 mr-2">•</span>Breaks things when upset</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-orange-900 mb-3">🤥 Dishonesty</h4>
                    <ul className="space-y-2 text-orange-800">
                      <li className="flex items-start"><span className="text-orange-500 mr-2">•</span>Lies about small things</li>
                      <li className="flex items-start"><span className="text-orange-500 mr-2">•</span>Hides their past</li>
                      <li className="flex items-start"><span className="text-orange-500 mr-2">•</span>Stories don't add up</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Green Flags Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">✅ Green Flags That Signal Relationship Potential</h2>
            
            <div className="space-y-8">
              {/* Emotional Green Flags */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-green-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">💚</span>
                  </span>
                  Emotional Intelligence Green Flags
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">🎯 Self-Awareness</h4>
                    <ul className="space-y-2 text-green-800">
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Acknowledges their mistakes</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Works on personal growth</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Knows their triggers</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">🤝 Empathy</h4>
                    <ul className="space-y-2 text-green-800">
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Validates your feelings</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Shows compassion to others</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Considers your perspective</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Communication Green Flags */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">💬</span>
                  </span>
                  Healthy Communication Green Flags
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">👂 Active Listening</h4>
                    <ul className="space-y-2 text-blue-800">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Remembers what you say</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Asks follow-up questions</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Puts phone away during talks</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">🗨️ Open Expression</h4>
                    <ul className="space-y-2 text-blue-800">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Shares thoughts honestly</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Discusses problems calmly</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Expresses appreciation</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">🤔 Conflict Resolution</h4>
                    <ul className="space-y-2 text-blue-800">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Seeks win-win solutions</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Apologizes when wrong</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Compromises fairly</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Your Instincts Section */}
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-2xl p-8 mb-16">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-purple-900 mb-3">💜 Trust Your Instincts</h3>
                <p className="text-purple-800 text-lg leading-relaxed mb-4">
                  Your gut feeling is often your first line of defense. If something feels off, don't ignore it. Healthy relationships should feel safe, supportive, and energizing—not draining or anxiety-provoking.
                </p>
                <div className="bg-white/60 rounded-xl p-4">
                  <p className="text-purple-900 font-semibold mb-2">Remember:</p>
                  <p className="text-purple-800">"When someone shows you who they are, believe them the first time." - Maya Angelou</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Steps */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Your Red Flag/Green Flag Action Plan</h2>
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-200 rounded-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-teal-900 mb-2">Create Your Personal List</h4>
                    <p className="text-teal-800">Write down your non-negotiables and deal-breakers before you start dating</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-teal-900 mb-2">Observe Actions, Not Just Words</h4>
                    <p className="text-teal-800">Pay attention to how they treat others, handle stress, and follow through on commitments</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-teal-900 mb-2">Take Time to Evaluate</h4>
                    <p className="text-teal-800">Don't rush into commitment—allow time for patterns to emerge</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-teal-900 mb-2">Trust Your Support System</h4>
                    <p className="text-teal-800">Listen to feedback from trusted friends and family members</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Assessment CTA */}
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 rounded-2xl p-8 mb-16">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-pink-900 mb-3">🧬 Discover Your Dating Patterns</h3>
                <p className="text-pink-800 text-lg mb-6">
                  Our Dating DNA assessment helps you understand your attraction patterns and provides personalized guidance on recognizing healthy relationship dynamics.
                </p>
                <Link
                  to="/assessment"
                  className="bg-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-pink-700 transition-colors inline-block"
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
  );
}

export default RedFlagsGreenFlags;