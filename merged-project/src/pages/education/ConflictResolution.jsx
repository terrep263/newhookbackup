import React from 'react';
import { Link } from 'react-router-dom';

function ConflictResolution() {
  const relatedArticles = [
    { title: 'What Makes Relationships Thrive', path: '/education/relationships-thrive', readTime: '6 min', category: 'Relationship Science' },
    { title: 'Communication Skills', path: '/education/communication-skills', readTime: '7 min', category: 'Dating Basics' },
    { title: 'Setting Boundaries', path: '/education/setting-boundaries', readTime: '5 min', category: 'Personal Growth' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Featured Image */}
      <div className="relative bg-gradient-to-br from-orange-900 via-red-800 to-pink-800 overflow-hidden">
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
              <span className="inline-block bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full mr-4">
                RELATIONSHIP SCIENCE
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>⚖️ 8 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Conflict Resolution
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Transform disagreements into opportunities for deeper connection
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">SJ</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Dr. Sue Johnson</p>
                  <p className="text-white/70 text-sm">Emotionally Focused Therapy Expert</p>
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
          <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-8 mb-12 shadow-sm">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-orange-900 mb-3">🔥 Conflict Reality Check</h3>
                <p className="text-orange-800 text-lg leading-relaxed">
                  <strong>69% of relationship problems are perpetual</strong>—they never fully go away. The key isn't avoiding conflict, but learning to navigate it in ways that strengthen rather than damage your bond.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Reframing Conflict as Connection</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Every couple fights. The difference between relationships that thrive and those that fail isn't the absence of conflict—it's how partners navigate disagreements. When handled skillfully, conflicts become opportunities for deeper understanding, intimacy, and growth.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Research shows that couples who learn healthy conflict resolution skills report higher relationship satisfaction, better emotional intimacy, and greater longevity. The goal isn't to eliminate disagreements, but to transform them into productive conversations that bring you closer together.
            </p>
          </div>

          {/* Understanding Conflict Patterns */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🔄 Understanding Your Conflict Patterns</h2>
            
            <div className="space-y-8">
              {/* The Negative Cycle */}
              <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-red-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">🌪️</span>
                  </span>
                  The Negative Cycle
                </h3>
                <p className="text-red-800 mb-6">Most couples get trapped in predictable patterns that escalate conflict:</p>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/60 rounded-xl p-6 text-center">
                    <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold">1</span>
                    </div>
                    <h4 className="font-bold text-red-900 mb-3">Trigger Event</h4>
                    <p className="text-red-800 text-sm">Something happens that activates underlying fears or needs</p>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6 text-center">
                    <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold">2</span>
                    </div>
                    <h4 className="font-bold text-red-900 mb-3">Reactive Response</h4>
                    <p className="text-red-800 text-sm">Each partner responds from their protective strategies</p>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6 text-center">
                    <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold">3</span>
                    </div>
                    <h4 className="font-bold text-red-900 mb-3">Escalation</h4>
                    <p className="text-red-800 text-sm">The cycle intensifies, creating more distance and hurt</p>
                  </div>
                </div>
              </div>

              {/* Common Conflict Styles */}
              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-amber-900 mb-6">🎭 Common Conflict Styles</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-6">
                      <h4 className="font-bold text-amber-900 mb-3 flex items-center">
                        <span className="text-red-500 mr-2">🔥</span> The Pursuer
                      </h4>
                      <ul className="space-y-2 text-amber-800 text-sm">
                        <li>• Seeks connection through talking</li>
                        <li>• Gets louder when not heard</li>
                        <li>• Fears abandonment or disconnection</li>
                        <li>• May criticize or blame to get attention</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-6">
                      <h4 className="font-bold text-amber-900 mb-3 flex items-center">
                        <span className="text-blue-500 mr-2">🧊</span> The Withdrawer
                      </h4>
                      <ul className="space-y-2 text-amber-800 text-sm">
                        <li>• Seeks safety through distance</li>
                        <li>• Shuts down when overwhelmed</li>
                        <li>• Fears being controlled or criticized</li>
                        <li>• May stonewall or become defensive</li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-amber-900 mb-3">💡 Breaking the Pattern</h4>
                    <p className="text-amber-800 mb-4">Recognition is the first step to change:</p>
                    <ul className="space-y-2 text-amber-800 text-sm">
                      <li>• Identify your typical role in conflicts</li>
                      <li>• Notice your partner's underlying fears</li>
                      <li>• Recognize the cycle as the enemy, not each other</li>
                      <li>• Practice stepping out of reactive patterns</li>
                      <li>• Focus on the emotions beneath the behaviors</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* The PEACE Method */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🕊️ The PEACE Method for Conflict Resolution</h2>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
              <p className="text-green-800 text-lg mb-8">A step-by-step approach to transform conflicts into connection:</p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">P</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-green-900 mb-3">PAUSE & Breathe</h4>
                    <p className="text-green-800 mb-4">When you feel triggered, take a moment to regulate your nervous system:</p>
                    <ul className="space-y-2 text-green-700">
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Take 3 deep breaths</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Notice your physical sensations</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Ask: "What am I really feeling beneath the anger?"</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>If needed, take a 20-minute break to cool down</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">E</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-green-900 mb-3">EMPATHIZE & Listen</h4>
                    <p className="text-green-800 mb-4">Seek to understand your partner's perspective:</p>
                    <ul className="space-y-2 text-green-700">
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Listen without planning your rebuttal</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Reflect back what you hear: "It sounds like you feel..."</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Ask curious questions: "Help me understand..."</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Validate their emotions, even if you disagree with their actions</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-green-900 mb-3">ACKNOWLEDGE & Take Responsibility</h4>
                    <p className="text-green-800 mb-4">Own your part in the conflict:</p>
                    <ul className="space-y-2 text-green-700">
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Acknowledge their feelings: "I can see why you'd feel hurt"</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Take responsibility for your actions: "I realize I was defensive"</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Apologize for any harm caused: "I'm sorry I raised my voice"</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Focus on your behavior, not your intentions</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">C</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-green-900 mb-3">COMMUNICATE Your Needs</h4>
                    <p className="text-green-800 mb-4">Express yourself clearly and vulnerably:</p>
                    <ul className="space-y-2 text-green-700">
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Use "I" statements: "I feel..." instead of "You always..."</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Share your underlying needs: "I need to feel heard"</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Be specific about behaviors: "When you interrupt me..."</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Express your fears and vulnerabilities honestly</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">E</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-green-900 mb-3">EXPLORE Solutions Together</h4>
                    <p className="text-green-800 mb-4">Collaborate on moving forward:</p>
                    <ul className="space-y-2 text-green-700">
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Brainstorm solutions that meet both your needs</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Be willing to compromise and find middle ground</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Create specific agreements about future behavior</li>
                      <li className="flex items-start"><span className="text-green-500 mr-2">•</span>Plan how to handle similar situations differently</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Advanced Techniques */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🎯 Advanced Conflict Resolution Techniques</h2>
            
            <div className="space-y-8">
              {/* Emotional Regulation */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">🧘 Emotional Regulation Strategies</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-6">
                      <h4 className="font-bold text-blue-900 mb-3">🌊 The STOP Technique</h4>
                      <ul className="space-y-2 text-blue-800 text-sm">
                        <li><strong>S</strong>top what you're doing</li>
                        <li><strong>T</strong>ake a breath</li>
                        <li><strong>O</strong>bserve your feelings</li>
                        <li><strong>P</strong>roceed mindfully</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-6">
                      <h4 className="font-bold text-blue-900 mb-3">🔥 Managing Flooding</h4>
                      <ul className="space-y-2 text-blue-800 text-sm">
                        <li>• Recognize when you're overwhelmed</li>
                        <li>• Take a 20-minute break minimum</li>
                        <li>• Use grounding techniques</li>
                        <li>• Return when you're calmer</li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">💭 Reframing Thoughts</h4>
                    <div className="space-y-3">
                      <div className="bg-red-100 rounded-lg p-3">
                        <p className="text-red-800 text-sm font-semibold">❌ Unhelpful: "They never listen to me"</p>
                      </div>
                      <div className="bg-green-100 rounded-lg p-3">
                        <p className="text-green-800 text-sm font-semibold">✅ Helpful: "They seem distracted. I wonder what's going on"</p>
                      </div>
                      <div className="bg-red-100 rounded-lg p-3">
                        <p className="text-red-800 text-sm font-semibold">❌ Unhelpful: "They're trying to control me"</p>
                      </div>
                      <div className="bg-green-100 rounded-lg p-3">
                        <p className="text-green-800 text-sm font-semibold">✅ Helpful: "They might be feeling anxious about this"</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Repair Attempts */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-6">🔧 Repair Attempts During Conflict</h3>
                <p className="text-purple-800 mb-6">These phrases can help de-escalate tension in the moment:</p>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">🛑 Taking Breaks</h4>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• "I need a moment to think"</li>
                      <li>• "Let's pause and breathe"</li>
                      <li>• "I'm feeling overwhelmed"</li>
                      <li>• "Can we take a 20-minute break?"</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">💝 Showing Care</h4>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• "I love you and want to work this out"</li>
                      <li>• "You're important to me"</li>
                      <li>• "I can see this matters to you"</li>
                      <li>• "We're on the same team"</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">🤝 Taking Responsibility</h4>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• "I'm sorry, that came out wrong"</li>
                      <li>• "You're right about that"</li>
                      <li>• "I can see my part in this"</li>
                      <li>• "Let me try that again"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* When to Seek Help */}
          <div className="bg-gradient-to-r from-rose-50 to-red-50 border border-rose-200 rounded-2xl p-8 mb-16">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-rose-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-rose-900 mb-3">🆘 When to Seek Professional Help</h3>
                <p className="text-rose-800 text-lg mb-4">
                  Some conflicts require professional support. Consider couples therapy if you experience:
                </p>
                <ul className="space-y-2 text-rose-800">
                  <li className="flex items-start"><span className="text-rose-500 mr-2">•</span>Repeated cycles that you can't break on your own</li>
                  <li className="flex items-start"><span className="text-rose-500 mr-2">•</span>Emotional or physical abuse of any kind</li>
                  <li className="flex items-start"><span className="text-rose-500 mr-2">•</span>Complete communication breakdown</li>
                  <li className="flex items-start"><span className="text-rose-500 mr-2">•</span>Infidelity or major trust violations</li>
                  <li className="flex items-start"><span className="text-rose-500 mr-2">•</span>Substance abuse affecting the relationship</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Practice Exercises */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">💪 Practice Exercises</h2>
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-200 rounded-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-teal-900 mb-2">Conflict Pattern Mapping</h4>
                    <p className="text-teal-800">Together, identify your typical conflict cycle. What triggers it? How do you each respond? Where does it usually lead?</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-teal-900 mb-2">PEACE Method Practice</h4>
                    <p className="text-teal-800">Start with small disagreements to practice the PEACE method before tackling bigger issues</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-teal-900 mb-2">Repair Attempt Toolkit</h4>
                    <p className="text-teal-800">Create a list of repair phrases that work for your relationship and practice using them</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-white font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-teal-900 mb-2">Weekly Relationship Meetings</h4>
                    <p className="text-teal-800">Schedule regular check-ins to address small issues before they become big conflicts</p>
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
                <h3 className="text-xl font-bold text-cyan-900 mb-3">🧬 Understand Your Conflict Style</h3>
                <p className="text-cyan-800 text-lg mb-6">
                  Our Dating DNA assessment reveals your natural conflict resolution tendencies and provides personalized strategies for healthier disagreements.
                </p>
                <Link
                  to="/assessment"
                  className="bg-cyan-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-cyan-700 transition-colors inline-block"
                >
                  Discover Your Conflict Style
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Continue Learning</h2>
            <p className="text-xl text-gray-600">Build stronger relationship skills</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedArticles.map((article, index) => (
              <Link
                key={index}
                to={article.path}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-to-br from-orange-400 to-red-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 mb-3 text-lg group-hover:text-orange-600 transition-colors">
                    {article.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{article.readTime}</span>
                    <span className="text-orange-600 text-sm font-semibold group-hover:text-orange-700 flex items-center">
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

export default ConflictResolution;