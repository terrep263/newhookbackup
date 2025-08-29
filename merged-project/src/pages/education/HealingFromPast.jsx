import React from 'react';
import { Link } from 'react-router-dom';

function HealingFromPast() {
  const relatedArticles = [
    { title: 'Building Self-Confidence', path: '/education/building-confidence', readTime: '8 min', category: 'Personal Growth' },
    { title: 'Attachment Theory', path: '/education/attachment-theory', readTime: '10 min', category: 'Dating Basics' },
    { title: 'Setting Healthy Boundaries', path: '/education/setting-boundaries', readTime: '9 min', category: 'Personal Growth' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Featured Image */}
      <div className="relative bg-gradient-to-br from-rose-900 via-pink-800 to-purple-800 overflow-hidden">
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
              <span className="inline-block bg-rose-500 text-white text-xs font-bold px-3 py-1 rounded-full mr-4">
                PERSONAL GROWTH
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>🌱 12 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Healing from Past Relationships
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Transform your relationship wounds into wisdom for deeper, healthier love
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">EG</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Dr. Esther Perel</p>
                  <p className="text-white/70 text-sm">Relationship Therapist & Author</p>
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
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-2xl p-8 mb-12 shadow-sm">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-rose-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-rose-900 mb-3">💝 Healing Truth</h3>
                <p className="text-rose-800 text-lg leading-relaxed">
                  Your past relationships aren't failures—they're <strong>data points</strong> that reveal your patterns, needs, and growth edges. Healing isn't about forgetting; it's about integrating wisdom.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Healing Matters for Future Love</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Unhealed relationship wounds don't disappear—they show up as patterns. You might find yourself attracted to the same type of person, repeating the same conflicts, or sabotaging good relationships because they feel unfamiliar.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Healing from past relationships isn't about becoming "perfect" or erasing your history. It's about developing the self-awareness and emotional skills to choose differently, love more consciously, and create the relationship you truly want.
            </p>
          </div>

          {/* Signs You Need Healing */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🚨 Signs You Need Relationship Healing</h2>
            
            <div className="space-y-8">
              {/* Emotional Signs */}
              <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-red-900 mb-6">💔 Emotional Signs</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <span className="text-red-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-red-900">Persistent Anger or Resentment</h5>
                        <p className="text-red-800 text-sm">Still feeling bitter about past relationships</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-red-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-red-900">Fear of Vulnerability</h5>
                        <p className="text-red-800 text-sm">Difficulty opening up or trusting new partners</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-red-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-red-900">Emotional Numbness</h5>
                        <p className="text-red-800 text-sm">Feeling disconnected from your emotions</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <span className="text-red-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-red-900">Anxiety About Love</h5>
                        <p className="text-red-800 text-sm">Constant worry about being hurt again</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-red-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-red-900">Self-Blame or Shame</h5>
                        <p className="text-red-800 text-sm">Believing you're "damaged" or unlovable</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-red-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-red-900">Comparison Trap</h5>
                        <p className="text-red-800 text-sm">Constantly comparing new partners to exes</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Behavioral Signs */}
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-orange-900 mb-6">🔄 Behavioral Patterns</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <span className="text-orange-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-orange-900">Repeating Relationship Patterns</h5>
                        <p className="text-orange-800 text-sm">Dating the same "type" with similar issues</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-orange-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-orange-900">Sabotaging Good Relationships</h5>
                        <p className="text-orange-800 text-sm">Pushing away healthy partners unconsciously</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-orange-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-orange-900">Avoiding Commitment</h5>
                        <p className="text-orange-800 text-sm">Fear of getting too close or making it "official"</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <span className="text-orange-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-orange-900">Overcompensating</h5>
                        <p className="text-orange-800 text-sm">Being overly accommodating or people-pleasing</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-orange-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-orange-900">Hypervigilance</h5>
                        <p className="text-orange-800 text-sm">Constantly looking for signs of betrayal or rejection</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-orange-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-orange-900">Isolation</h5>
                        <p className="text-orange-800 text-sm">Withdrawing from dating or relationships entirely</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* The HEAL Framework */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🌱 The HEAL Framework for Relationship Recovery</h2>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
              <p className="text-green-800 text-lg mb-8">A comprehensive approach to healing from past relationship wounds:</p>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">H</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-green-900 mb-3">HONOR Your Experience</h4>
                    <p className="text-green-800 mb-4">Acknowledge the full reality of what happened without minimizing or dramatizing:</p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-green-900 mb-2">Validate Your Feelings</h5>
                        <ul className="space-y-1 text-green-800 text-sm">
                          <li>• Your pain is real and valid</li>
                          <li>• It's okay to grieve what you lost</li>
                          <li>• Anger and sadness are normal responses</li>
                          <li>• You don't have to "get over it" quickly</li>
                        </ul>
                      </div>
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-green-900 mb-2">Face the Truth</h5>
                        <ul className="space-y-1 text-green-800 text-sm">
                          <li>• Acknowledge what really happened</li>
                          <li>• Stop making excuses for harmful behavior</li>
                          <li>• Recognize your role without self-blame</li>
                          <li>• Accept that some relationships weren't meant to last</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">E</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-green-900 mb-3">EXPLORE Your Patterns</h4>
                    <p className="text-green-800 mb-4">Identify recurring themes and unconscious choices:</p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-green-900 mb-2">Relationship Patterns</h5>
                        <ul className="space-y-1 text-green-800 text-sm">
                          <li>• What type of people do you attract?</li>
                          <li>• How do your relationships typically end?</li>
                          <li>• What conflicts keep repeating?</li>
                          <li>• Where do you compromise your values?</li>
                        </ul>
                      </div>
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-green-900 mb-2">Core Wounds</h5>
                        <ul className="space-y-1 text-green-800 text-sm">
                          <li>• Fear of abandonment or engulfment?</li>
                          <li>• Need for control or approval?</li>
                          <li>• Difficulty with boundaries?</li>
                          <li>• Childhood attachment patterns?</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-green-900 mb-3">ACCEPT and Release</h4>
                    <p className="text-green-800 mb-4">Let go of what you cannot change and focus on what you can:</p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-green-900 mb-2">What to Release</h5>
                        <ul className="space-y-1 text-green-800 text-sm">
                          <li>• The need for closure from your ex</li>
                          <li>• Fantasies about "what could have been"</li>
                          <li>• Blame and resentment (for your own peace)</li>
                          <li>• The story that you're "damaged goods"</li>
                        </ul>
                      </div>
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-green-900 mb-2">What to Accept</h5>
                        <ul className="space-y-1 text-green-800 text-sm">
                          <li>• You cannot change the past</li>
                          <li>• Some people aren't capable of healthy love</li>
                          <li>• You played a role in the relationship dynamics</li>
                          <li>• Growth comes from pain when processed consciously</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">L</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-green-900 mb-3">LEARN and Grow</h4>
                    <p className="text-green-800 mb-4">Transform your wounds into wisdom for future relationships:</p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-green-900 mb-2">New Skills to Develop</h5>
                        <ul className="space-y-1 text-green-800 text-sm">
                          <li>• Healthy communication patterns</li>
                          <li>• Boundary setting and maintenance</li>
                          <li>• Emotional regulation techniques</li>
                          <li>• Self-soothing and self-care practices</li>
                        </ul>
                      </div>
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-green-900 mb-2">New Awareness to Cultivate</h5>
                        <ul className="space-y-1 text-green-800 text-sm">
                          <li>• Your non-negotiable values and needs</li>
                          <li>• Red flags and green flags in partners</li>
                          <li>• Your attachment style and triggers</li>
                          <li>• What healthy love actually looks like</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Healing Practices */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🛠️ Daily Healing Practices</h2>
            
            <div className="space-y-8">
              {/* Emotional Practices */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">💙 Emotional Healing</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">Journaling Prompts</h5>
                      <ul className="space-y-1 text-blue-800 text-sm">
                        <li>• What did this relationship teach me about myself?</li>
                        <li>• What patterns am I ready to change?</li>
                        <li>• What do I need to forgive myself for?</li>
                        <li>• How do I want to love differently next time?</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">Emotional Release</h5>
                      <ul className="space-y-1 text-blue-800 text-sm">
                        <li>• Cry when you need to—tears are healing</li>
                        <li>• Physical exercise to move stuck energy</li>
                        <li>• Creative expression (art, music, writing)</li>
                        <li>• Breathwork or meditation practices</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">Self-Compassion Practice</h5>
                      <ul className="space-y-1 text-blue-800 text-sm">
                        <li>• Speak to yourself like a loving friend</li>
                        <li>• Practice the "loving-kindness" meditation</li>
                        <li>• Challenge your inner critic's harsh voice</li>
                        <li>• Celebrate small steps in your healing journey</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">Mindfulness Techniques</h5>
                      <ul className="space-y-1 text-blue-800 text-sm">
                        <li>• Notice emotions without judgment</li>
                        <li>• Practice grounding when overwhelmed</li>
                        <li>• Use the 5-4-3-2-1 sensory technique</li>
                        <li>• Regular meditation or prayer practice</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Practical Practices */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-6">🎯 Practical Healing</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">Boundary Work</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• Practice saying "no" to small requests</li>
                        <li>• Identify your non-negotiable values</li>
                        <li>• Set limits with friends and family</li>
                        <li>• Block or limit contact with toxic exes</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">Self-Care Rituals</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• Create a morning routine that nurtures you</li>
                        <li>• Prioritize sleep and nutrition</li>
                        <li>• Schedule regular "dates" with yourself</li>
                        <li>• Engage in activities that bring you joy</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">Social Support</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• Lean on trusted friends and family</li>
                        <li>• Consider therapy or counseling</li>
                        <li>• Join support groups or healing communities</li>
                        <li>• Limit time with people who drain your energy</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">Future Visioning</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• Write a letter to your future self</li>
                        <li>• Create a vision board for your ideal relationship</li>
                        <li>• Set intentions for how you want to love</li>
                        <li>• Practice gratitude for lessons learned</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* When to Seek Professional Help */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🆘 When to Seek Professional Help</h2>
            
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-amber-900 mb-4">⚠️ Signs You Need Support</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-3 mt-1">•</span>
                      <span className="text-amber-800 text-sm">Persistent depression or anxiety that interferes with daily life</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-3 mt-1">•</span>
                      <span className="text-amber-800 text-sm">Thoughts of self-harm or feeling hopeless</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-3 mt-1">•</span>
                      <span className="text-amber-800 text-sm">Substance abuse as a coping mechanism</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-3 mt-1">•</span>
                      <span className="text-amber-800 text-sm">Inability to function at work or in relationships</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-3 mt-1">•</span>
                      <span className="text-amber-800 text-sm">Trauma symptoms (flashbacks, nightmares, hypervigilance)</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-green-900 mb-4">💚 Types of Professional Help</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-3 mt-1">•</span>
                      <div>
                        <span className="font-semibold text-green-900">Individual Therapy:</span>
                        <span className="text-green-800 text-sm ml-1">Process trauma and develop coping skills</span>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-3 mt-1">•</span>
                      <div>
                        <span className="font-semibold text-green-900">EMDR Therapy:</span>
                        <span className="text-green-800 text-sm ml-1">Specifically for trauma processing</span>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-3 mt-1">•</span>
                      <div>
                        <span className="font-semibold text-green-900">Support Groups:</span>
                        <span className="text-green-800 text-sm ml-1">Connect with others on similar journeys</span>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-3 mt-1">•</span>
                      <div>
                        <span className="font-semibold text-green-900">Relationship Coaching:</span>
                        <span className="text-green-800 text-sm ml-1">Learn healthy relationship skills</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Signs You're Ready to Date Again */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">✨ Signs You're Ready to Date Again</h2>
            
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-bold text-emerald-900 mb-3">🌱 Emotional Readiness</h4>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <span className="text-emerald-500 mr-3 mt-1">✓</span>
                      <span className="text-emerald-800 text-sm">You can think about your ex without intense emotional charge</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-emerald-500 mr-3 mt-1">✓</span>
                      <span className="text-emerald-800 text-sm">You've processed the major lessons from past relationships</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-emerald-500 mr-3 mt-1">✓</span>
                      <span className="text-emerald-800 text-sm">You feel genuinely excited about meeting someone new</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-emerald-500 mr-3 mt-1">✓</span>
                      <span className="text-emerald-800 text-sm">You're not looking for someone to "fix" or "complete" you</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-emerald-500 mr-3 mt-1">✓</span>
                      <span className="text-emerald-800 text-sm">You can be vulnerable without fear overwhelming you</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-emerald-900 mb-3">🎯 Practical Readiness</h4>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <span className="text-emerald-500 mr-3 mt-1">✓</span>
                      <span className="text-emerald-800 text-sm">You have clear boundaries and can communicate them</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-emerald-500 mr-3 mt-1">✓</span>
                      <span className="text-emerald-800 text-sm">You know your values and what you're looking for</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-emerald-500 mr-3 mt-1">✓</span>
                      <span className="text-emerald-800 text-sm">You have a support system and healthy coping strategies</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-emerald-500 mr-3 mt-1">✓</span>
                      <span className="text-emerald-800 text-sm">You're dating from choice, not desperation or loneliness</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-emerald-500 mr-3 mt-1">✓</span>
                      <span className="text-emerald-800 text-sm">You can recognize red flags and trust your instincts</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Assessment CTA */}
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-2xl p-8 mb-16">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-rose-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-rose-900 mb-3">🧬 Understand Your Healing Journey</h3>
                <p className="text-rose-800 text-lg mb-6">
                  Our Dating DNA assessment identifies your attachment patterns and healing needs, providing a personalized roadmap for relationship recovery.
                </p>
                <Link
                  to="/assessment"
                  className="bg-rose-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-rose-700 transition-colors inline-block"
                >
                  Start Your Healing Assessment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      <div className="bg-gradient-to-br from-gray-50 to-rose-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Continue Your Growth Journey</h2>
            <p className="text-xl text-gray-600">Build the foundation for lasting love</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedArticles.map((article, index) => (
              <Link
                key={index}
                to={article.path}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-to-br from-rose-400 to-pink-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 mb-3 text-lg group-hover:text-rose-600 transition-colors">
                    {article.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{article.readTime}</span>
                    <span className="text-rose-600 text-sm font-semibold group-hover:text-rose-700 flex items-center">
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

export default HealingFromPast;