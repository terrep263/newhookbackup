import React from 'react';
import { Link } from 'react-router-dom';

function NeurochemistryOfLove() {
  const relatedArticles = [
    { title: 'What Makes Relationships Thrive', path: '/education/relationships-thrive', readTime: '6 min', category: 'Relationship Science' },
    { title: 'Conflict Resolution', path: '/education/conflict-resolution', readTime: '8 min', category: 'Relationship Science' },
    { title: 'Attachment Theory Explained', path: '/education/attachment-theory', readTime: '5 min', category: 'Dating Basics' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Featured Image */}
      <div className="relative bg-gradient-to-br from-violet-900 via-purple-800 to-indigo-800 overflow-hidden">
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
                RELATIONSHIP SCIENCE
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>🧠 7 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              The Neurochemistry of Love
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Understanding the science behind attraction, attachment, and lasting love
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-violet-400 to-purple-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">DN</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Dr. Nina Rodriguez</p>
                  <p className="text-white/70 text-sm">Neuroscientist & Relationship Researcher</p>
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-violet-900 mb-3">🧠 Scientific Fact</h3>
                <p className="text-violet-800 text-lg leading-relaxed">
                  Love activates the same brain regions as addiction, releasing <strong>dopamine, oxytocin, and norepinephrine</strong>. Understanding these chemicals can help you recognize healthy vs. unhealthy relationship patterns and build stronger connections.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Love is Chemistry—Literally</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              When we say "there's chemistry" between two people, we're more accurate than we might realize. Love, attraction, and attachment are driven by a complex cocktail of neurochemicals that influence our thoughts, feelings, and behaviors in profound ways.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              By understanding the science behind love, we can make more informed decisions about our relationships, recognize the difference between healthy attachment and unhealthy obsession, and learn how to nurture the neurochemical conditions that support lasting, fulfilling partnerships.
            </p>
          </div>

          {/* The Three Stages of Love */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">💫 The Three Stages of Love</h2>
            
            <div className="space-y-8">
              {/* Stage 1: Lust */}
              <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-red-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">🔥</span>
                  </span>
                  Stage 1: Lust (Testosterone & Estrogen)
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-3">🧪 Key Chemicals</h4>
                    <ul className="space-y-2 text-red-800">
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span><strong>Testosterone:</strong> Drives sexual desire in all genders</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span><strong>Estrogen:</strong> Influences attraction and receptivity</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span><strong>Pheromones:</strong> Unconscious chemical signals</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-3">💭 What You Experience</h4>
                    <ul className="space-y-2 text-red-800">
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Physical attraction and sexual desire</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Focus on physical appearance</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Seeking sexual connection</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 bg-red-100/50 rounded-xl p-4">
                  <p className="text-red-900 font-semibold mb-2">Duration:</p>
                  <p className="text-red-800">Can last from minutes to months. This stage gets you interested but doesn't create lasting bonds.</p>
                </div>
              </div>

              {/* Stage 2: Attraction */}
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-orange-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">⚡</span>
                  </span>
                  Stage 2: Attraction (The "High" of New Love)
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-orange-900 mb-3">🎯 Dopamine</h4>
                    <p className="text-orange-800 text-sm mb-3">The "reward" chemical</p>
                    <ul className="space-y-1 text-orange-700 text-sm">
                      <li>• Creates euphoria and energy</li>
                      <li>• Motivates pursuit behavior</li>
                      <li>• Makes you crave more contact</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-orange-900 mb-3">⚡ Norepinephrine</h4>
                    <p className="text-orange-800 text-sm mb-3">The "stress" chemical</p>
                    <ul className="space-y-1 text-orange-700 text-sm">
                      <li>• Increases heart rate and alertness</li>
                      <li>• Creates butterflies and nervousness</li>
                      <li>• Enhances memory formation</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-orange-900 mb-3">🧠 Serotonin</h4>
                    <p className="text-orange-800 text-sm mb-3">Actually decreases!</p>
                    <ul className="space-y-1 text-orange-700 text-sm">
                      <li>• Causes obsessive thoughts</li>
                      <li>• Reduces logical thinking</li>
                      <li>• Similar to OCD patterns</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 bg-orange-100/50 rounded-xl p-4">
                  <p className="text-orange-900 font-semibold mb-2">What This Feels Like:</p>
                  <p className="text-orange-800">Constant thoughts about the person, inability to focus, euphoric highs, and anxious lows. You might lose sleep, forget to eat, and feel like you're "addicted" to them.</p>
                </div>
              </div>

              {/* Stage 3: Attachment */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">💙</span>
                  </span>
                  Stage 3: Attachment (Long-term Bonding)
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">🤗 Oxytocin</h4>
                    <p className="text-blue-800 text-sm mb-3">The "bonding" hormone</p>
                    <ul className="space-y-2 text-blue-700">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Released during physical touch</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Strengthens emotional bonds</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Increases trust and empathy</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Reduces stress and anxiety</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">🛡️ Vasopressin</h4>
                    <p className="text-blue-800 text-sm mb-3">The "commitment" hormone</p>
                    <ul className="space-y-2 text-blue-700">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Promotes long-term pair bonding</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Increases protective instincts</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Supports monogamous behavior</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Enhances memory of partner</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 bg-blue-100/50 rounded-xl p-4">
                  <p className="text-blue-900 font-semibold mb-2">The Goal:</p>
                  <p className="text-blue-800">This stage creates the calm, secure feeling of deep love. You feel comfortable, safe, and committed. The intense highs and lows settle into steady contentment.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Brain Regions Involved */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🧠 Your Love Brain: Key Regions</h2>
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-teal-900 mb-3 flex items-center">
                      <span className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white text-xs">🎯</span>
                      </span>
                      Ventral Tegmental Area (VTA)
                    </h4>
                    <p className="text-teal-800 text-sm">Dopamine production center. Creates the "reward" feeling when you see or think about your partner.</p>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-teal-900 mb-3 flex items-center">
                      <span className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white text-xs">🔥</span>
                      </span>
                      Caudate Nucleus
                    </h4>
                    <p className="text-teal-800 text-sm">Part of the brain's reward system. Highly active in early-stage romantic love.</p>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-teal-900 mb-3 flex items-center">
                      <span className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white text-xs">💭</span>
                      </span>
                      Anterior Cingulate Cortex
                    </h4>
                    <p className="text-teal-800 text-sm">Processes the emotional significance of experiences and physical pain of separation.</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-teal-900 mb-3 flex items-center">
                      <span className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white text-xs">🤔</span>
                      </span>
                      Prefrontal Cortex
                    </h4>
                    <p className="text-teal-800 text-sm">Logical thinking center. Activity decreases in early love, explaining "love is blind" phenomenon.</p>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-teal-900 mb-3 flex items-center">
                      <span className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white text-xs">😨</span>
                      </span>
                      Amygdala
                    </h4>
                    <p className="text-teal-800 text-sm">Fear center. Activity decreases around loved ones, making you feel safe and less judgmental.</p>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-teal-900 mb-3 flex items-center">
                      <span className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white text-xs">🏠</span>
                      </span>
                      Hypothalamus
                    </h4>
                    <p className="text-teal-800 text-sm">Hormone control center. Regulates oxytocin and vasopressin release for bonding.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Practical Applications */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🎯 Using Science to Build Better Relationships</h2>
            
            <div className="space-y-8">
              {/* Boosting Oxytocin */}
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-pink-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">🤗</span>
                  </span>
                  Naturally Boost Oxytocin (The Bonding Hormone)
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-pink-900 mb-3">👋 Physical Touch</h4>
                    <ul className="space-y-2 text-pink-800">
                      <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Hugging for 20+ seconds</li>
                      <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Holding hands</li>
                      <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Cuddling and massage</li>
                      <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Intimate physical connection</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-pink-900 mb-3">👁️ Eye Contact</h4>
                    <ul className="space-y-2 text-pink-800">
                      <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Sustained loving gazes</li>
                      <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Eye contact during conversation</li>
                      <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Looking into each other's eyes</li>
                      <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Mindful presence together</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-pink-900 mb-3">🎁 Acts of Kindness</h4>
                    <ul className="space-y-2 text-pink-800">
                      <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Thoughtful gestures</li>
                      <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Helping with tasks</li>
                      <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Surprise acts of service</li>
                      <li className="flex items-start"><span className="text-pink-500 mr-2">•</span>Expressing gratitude</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Managing the Attraction Stage */}
              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-amber-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">⚖️</span>
                  </span>
                  Managing the Intense Attraction Phase
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-amber-900 mb-3">✅ Healthy Approaches</h4>
                    <ul className="space-y-2 text-amber-800">
                      <li className="flex items-start"><span className="text-amber-500 mr-2">•</span>Maintain your own interests and friendships</li>
                      <li className="flex items-start"><span className="text-amber-500 mr-2">•</span>Take time to really get to know them</li>
                      <li className="flex items-start"><span className="text-amber-500 mr-2">•</span>Don't make major life decisions</li>
                      <li className="flex items-start"><span className="text-amber-500 mr-2">•</span>Practice mindfulness and self-awareness</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-amber-900 mb-3">⚠️ Red Flags to Watch</h4>
                    <ul className="space-y-2 text-amber-800">
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Obsessive thoughts that interfere with life</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Ignoring obvious incompatibilities</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Losing yourself completely in the relationship</li>
                      <li className="flex items-start"><span className="text-red-500 mr-2">•</span>Making excuses for concerning behavior</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* The Science of Lasting Love */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-8 mb-16">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-emerald-900 mb-3">💚 Building Lasting Love</h3>
                <p className="text-emerald-800 text-lg leading-relaxed mb-4">
                  The most successful long-term relationships learn to nurture all three stages: maintaining physical attraction, creating positive shared experiences (dopamine), and building deep emotional bonds (oxytocin/vasopressin).
                </p>
                <div className="bg-white/60 rounded-xl p-4">
                  <p className="text-emerald-900 font-semibold mb-2">Key Insight:</p>
                  <p className="text-emerald-800">Love isn't just a feeling—it's a neurochemical process you can actively support through your choices and behaviors.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Assessment CTA */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-8 mb-16">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-indigo-900 mb-3">🧬 Discover Your Love Chemistry</h3>
                <p className="text-indigo-800 text-lg mb-6">
                  Understanding your unique neurochemical patterns can help you build healthier relationships and recognize when you're experiencing genuine compatibility versus just chemical attraction.
                </p>
                <Link
                  to="/assessment"
                  className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition-colors inline-block"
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
            <p className="text-xl text-gray-600">Explore more relationship science</p>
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

export default NeurochemistryOfLove;