import React from 'react';
import { Link } from 'react-router-dom';

function EmotionalIntelligence() {
  const relatedArticles = [
    { title: 'Setting Healthy Boundaries', path: '/education/setting-boundaries', readTime: '9 min', category: 'Personal Growth' },
    { title: 'Communication Skills', path: '/education/communication-skills', readTime: '8 min', category: 'Dating Basics' },
    { title: 'Conflict Resolution', path: '/education/conflict-resolution', readTime: '7 min', category: 'Relationship Science' }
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
                <span>🧠 10 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Emotional Intelligence in Dating
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Master the art of understanding and managing emotions for deeper connections
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">DG</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Dr. Daniel Goleman</p>
                  <p className="text-white/70 text-sm">EQ Expert & Psychologist</p>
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
                <h3 className="text-xl font-bold text-emerald-900 mb-3">🧠 EQ Truth</h3>
                <p className="text-emerald-800 text-lg leading-relaxed">
                  Research shows that <strong>emotional intelligence is twice as important as IQ</strong> for relationship success. People with high EQ have 58% better performance in all areas of life, including love.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">What is Emotional Intelligence?</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Emotional Intelligence (EQ) is your ability to recognize, understand, and manage your own emotions while effectively navigating the emotions of others. In dating, it's the difference between reactive patterns and conscious choices.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Unlike IQ, which is relatively fixed, EQ can be developed throughout your life. The good news? Every interaction is an opportunity to strengthen your emotional intelligence and create deeper, more meaningful connections.
            </p>
          </div>

          {/* The Four Pillars of EQ */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🏛️ The Four Pillars of Emotional Intelligence</h2>
            
            <div className="space-y-8">
              {/* Self-Awareness */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">1</span>
                  </span>
                  Self-Awareness: Know Your Emotional Landscape
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">What It Means</h4>
                    <ul className="space-y-2 text-blue-800 text-sm">
                      <li>• Recognizing your emotions as they happen</li>
                      <li>• Understanding your emotional triggers</li>
                      <li>• Knowing your strengths and limitations</li>
                      <li>• Being aware of how you affect others</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-blue-900 mb-3">In Dating</h4>
                    <ul className="space-y-2 text-blue-800 text-sm">
                      <li>• "I notice I get anxious when they don't text back quickly"</li>
                      <li>• "I tend to withdraw when I feel criticized"</li>
                      <li>• "I'm attracted to unavailable people"</li>
                      <li>• "I get defensive when discussing commitment"</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 bg-blue-100 rounded-xl p-4">
                  <h5 className="font-bold text-blue-900 mb-2">💡 Practice Exercise</h5>
                  <p className="text-blue-800 text-sm">Set phone reminders 3 times a day asking: "What am I feeling right now?" Name the emotion and rate its intensity 1-10.</p>
                </div>
              </div>

              {/* Self-Management */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-green-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">2</span>
                  </span>
                  Self-Management: Master Your Emotional Responses
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">What It Means</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• Managing disruptive emotions and impulses</li>
                      <li>• Adapting to change and uncertainty</li>
                      <li>• Maintaining optimism despite setbacks</li>
                      <li>• Following through on commitments</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">In Dating</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• Pausing before responding to triggering texts</li>
                      <li>• Managing jealousy without becoming controlling</li>
                      <li>• Staying calm during difficult conversations</li>
                      <li>• Bouncing back from rejection gracefully</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 bg-green-100 rounded-xl p-4">
                  <h5 className="font-bold text-green-900 mb-2">💡 Practice Exercise</h5>
                  <p className="text-green-800 text-sm">Use the STOP technique: Stop, Take a breath, Observe your feelings, Proceed mindfully. Practice this before responding to emotional triggers.</p>
                </div>
              </div>

              {/* Social Awareness */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">3</span>
                  </span>
                  Social Awareness: Read the Room (and Your Date)
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">What It Means</h4>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• Reading others' emotions accurately</li>
                      <li>• Understanding social dynamics and cues</li>
                      <li>• Showing genuine empathy and concern</li>
                      <li>• Recognizing unspoken needs and feelings</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-purple-900 mb-3">In Dating</h4>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• Noticing when your date seems uncomfortable</li>
                      <li>• Picking up on subtle signs of interest or disinterest</li>
                      <li>• Understanding their communication style</li>
                      <li>• Recognizing when they need space or support</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 bg-purple-100 rounded-xl p-4">
                  <h5 className="font-bold text-purple-900 mb-2">💡 Practice Exercise</h5>
                  <p className="text-purple-800 text-sm">Practice "emotional mirroring": Observe someone's body language and facial expressions, then guess their emotional state. Ask if you're right.</p>
                </div>
              </div>

              {/* Relationship Management */}
              <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-orange-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">4</span>
                  </span>
                  Relationship Management: Navigate Connection Skillfully
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-orange-900 mb-3">What It Means</h4>
                    <ul className="space-y-2 text-orange-800 text-sm">
                      <li>• Communicating clearly and persuasively</li>
                      <li>• Managing conflict constructively</li>
                      <li>• Inspiring and influencing others positively</li>
                      <li>• Building rapport and trust</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-orange-900 mb-3">In Dating</h4>
                    <ul className="space-y-2 text-orange-800 text-sm">
                      <li>• Having difficult conversations with grace</li>
                      <li>• Creating emotional safety for vulnerability</li>
                      <li>• Resolving disagreements without damage</li>
                      <li>• Building deeper intimacy over time</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 bg-orange-100 rounded-xl p-4">
                  <h5 className="font-bold text-orange-900 mb-2">💡 Practice Exercise</h5>
                  <p className="text-orange-800 text-sm">Practice the "Emotional Validation Formula": "I can see that you're feeling [emotion] about [situation]. That makes sense because [reason]."</p>
                </div>
              </div>
            </div>
          </div>

          {/* EQ in Different Dating Scenarios */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">💕 EQ in Action: Dating Scenarios</h2>
            
            <div className="space-y-8">
              {/* First Date Nerves */}
              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-cyan-900 mb-6">😰 Managing First Date Nerves</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-3">❌ Low EQ Response</h4>
                    <ul className="space-y-2 text-red-800 text-sm">
                      <li>• Pretending you're not nervous</li>
                      <li>• Talking non-stop to fill silence</li>
                      <li>• Drinking too much to calm nerves</li>
                      <li>• Focusing only on impressing them</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">✅ High EQ Response</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• "I'm a little nervous—first dates always excite me"</li>
                      <li>• Using breathing techniques to stay calm</li>
                      <li>• Focusing on getting to know them genuinely</li>
                      <li>• Being authentically yourself</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Handling Rejection */}
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-pink-900 mb-6">💔 Dealing with Rejection</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-3">❌ Low EQ Response</h4>
                    <ul className="space-y-2 text-red-800 text-sm">
                      <li>• Taking it personally and feeling worthless</li>
                      <li>• Getting angry or argumentative</li>
                      <li>• Trying to convince them to change their mind</li>
                      <li>• Immediately jumping to the next person</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">✅ High EQ Response</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• "Thank you for being honest with me"</li>
                      <li>• Processing disappointment without shame</li>
                      <li>• Learning from the experience</li>
                      <li>• Maintaining self-worth and moving forward</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Conflict Resolution */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-yellow-900 mb-6">⚡ Navigating Disagreements</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-red-900 mb-3">❌ Low EQ Response</h4>
                    <ul className="space-y-2 text-red-800 text-sm">
                      <li>• Getting defensive immediately</li>
                      <li>• Bringing up past issues</li>
                      <li>• Trying to "win" the argument</li>
                      <li>• Shutting down or stonewalling</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">✅ High EQ Response</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• "Help me understand your perspective"</li>
                      <li>• Staying focused on the current issue</li>
                      <li>• Looking for win-win solutions</li>
                      <li>• Taking breaks when emotions run high</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Building Your EQ */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🏋️ Building Your Emotional Intelligence</h2>
            
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-indigo-900 mb-8">Daily EQ Practices</h3>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h4 className="font-bold text-indigo-900 mb-3">🌅 Morning Practices</h4>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-indigo-900 mb-2">Emotional Check-In</h5>
                      <p className="text-indigo-800 text-sm">Start each day by identifying your current emotional state and any underlying needs.</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-indigo-900 mb-2">Intention Setting</h5>
                      <p className="text-indigo-800 text-sm">Set an intention for how you want to show up emotionally in your interactions today.</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-indigo-900 mb-2">Mindfulness Meditation</h5>
                      <p className="text-indigo-800 text-sm">5-10 minutes of mindfulness to increase emotional awareness and regulation.</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <h4 className="font-bold text-indigo-900 mb-3">🌙 Evening Practices</h4>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-indigo-900 mb-2">Emotional Reflection</h5>
                      <p className="text-indigo-800 text-sm">Review your emotional responses throughout the day. What went well? What could improve?</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-indigo-900 mb-2">Gratitude Practice</h5>
                      <p className="text-indigo-800 text-sm">Identify three emotional moments you're grateful for, including challenging ones that taught you something.</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-indigo-900 mb-2">Tomorrow's Growth</h5>
                      <p className="text-indigo-800 text-sm">Choose one EQ skill to focus on improving tomorrow.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* EQ Red Flags */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🚩 Emotional Intelligence Red Flags</h2>
            
            <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-8">
              <p className="text-red-800 text-lg mb-8">Watch for these signs of low EQ in potential partners:</p>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-bold text-red-900 mb-3">⚠️ Warning Signs</h4>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <span className="text-red-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-red-900">Emotional Volatility</h5>
                        <p className="text-red-800 text-sm">Extreme mood swings, explosive anger, or inability to regulate emotions</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-red-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-red-900">Lack of Empathy</h5>
                        <p className="text-red-800 text-sm">Dismissing your feelings or inability to understand others' perspectives</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-red-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-red-900">Blame Shifting</h5>
                        <p className="text-red-800 text-sm">Never taking responsibility for their emotional reactions or behavior</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-red-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-red-900">Emotional Manipulation</h5>
                        <p className="text-red-800 text-sm">Using guilt, shame, or fear to control your emotions or behavior</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-green-900 mb-3">✅ Green Flags</h4>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-green-900">Emotional Awareness</h5>
                        <p className="text-green-800 text-sm">Can identify and articulate their feelings clearly</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-green-900">Genuine Empathy</h5>
                        <p className="text-green-800 text-sm">Shows understanding and validation of your emotional experiences</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-green-900">Emotional Responsibility</h5>
                        <p className="text-green-800 text-sm">Takes ownership of their reactions and works on personal growth</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1">•</span>
                      <div>
                        <h5 className="font-semibold text-green-900">Conflict Resolution</h5>
                        <p className="text-green-800 text-sm">Approaches disagreements with curiosity and collaboration</p>
                      </div>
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
                <h3 className="text-xl font-bold text-emerald-900 mb-3">🧬 Discover Your EQ Profile</h3>
                <p className="text-emerald-800 text-lg mb-6">
                  Our Dating DNA assessment evaluates your emotional intelligence patterns and provides personalized strategies for deeper connections.
                </p>
                <Link
                  to="/assessment"
                  className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-emerald-700 transition-colors inline-block"
                >
                  Assess Your Emotional Intelligence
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Deepen Your Emotional Skills</h2>
            <p className="text-xl text-gray-600">Master the art of emotional connection</p>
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

export default EmotionalIntelligence;