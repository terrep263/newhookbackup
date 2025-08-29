import React from 'react';
import { Link } from 'react-router-dom';

function LongDistanceTips() {
  const relatedArticles = [
    { title: 'Communication Skills', path: '/education/communication-skills', readTime: '7 min', category: 'Dating Basics' },
    { title: 'What Makes Relationships Thrive', path: '/education/relationships-thrive', readTime: '6 min', category: 'Relationship Science' },
    { title: 'Building Self-Confidence', path: '/education/building-confidence', readTime: '6 min', category: 'Personal Growth' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Featured Image */}
      <div className="relative bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-800 overflow-hidden">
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
                RELATIONSHIP SCIENCE
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>✈️ 9 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Long-Distance Relationship Success
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Science-backed strategies for maintaining intimacy across the miles
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">LC</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Dr. Laura Stafford</p>
                  <p className="text-white/70 text-sm">Long-Distance Relationship Researcher</p>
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
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-8 mb-12 shadow-sm">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-indigo-900 mb-3">📊 Surprising Research</h3>
                <p className="text-indigo-800 text-lg leading-relaxed">
                  Studies show that <strong>long-distance couples often have stronger communication skills</strong> and <strong>higher relationship satisfaction</strong> than geographically close couples—when they use the right strategies.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Distance Doesn't Have to Mean Disconnection</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Long-distance relationships face unique challenges, but they also offer unique opportunities. When partners are intentional about connection, distance can actually strengthen bonds, improve communication skills, and build deeper emotional intimacy.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Research from Dr. Laura Stafford shows that successful long-distance couples develop specific skills and strategies that not only help them survive the distance, but often make their relationships stronger than those of couples who see each other daily.
            </p>
          </div>

          {/* The Challenges */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🎯 Understanding the Unique Challenges</h2>
            
            <div className="space-y-8">
              {/* Physical Separation */}
              <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-red-900 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-sm">💔</span>
                  </span>
                  The Core Challenges
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-6">
                      <h4 className="font-bold text-red-900 mb-3">🤗 Physical Intimacy Gap</h4>
                      <ul className="space-y-2 text-red-800 text-sm">
                        <li>• Limited physical touch and presence</li>
                        <li>• Missing non-verbal communication cues</li>
                        <li>• Difficulty with spontaneous affection</li>
                        <li>• Sexual intimacy challenges</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-6">
                      <h4 className="font-bold text-red-900 mb-3">⏰ Time Zone Troubles</h4>
                      <ul className="space-y-2 text-red-800 text-sm">
                        <li>• Scheduling communication difficulties</li>
                        <li>• Mismatched daily rhythms</li>
                        <li>• Limited overlap for real-time connection</li>
                        <li>• Feeling out of sync with partner's life</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-6">
                      <h4 className="font-bold text-red-900 mb-3">🌍 Separate Lives</h4>
                      <ul className="space-y-2 text-red-800 text-sm">
                        <li>• Different social circles and experiences</li>
                        <li>• Feeling disconnected from daily life</li>
                        <li>• Difficulty sharing mundane moments</li>
                        <li>• Growing apart through separate experiences</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-6">
                      <h4 className="font-bold text-red-900 mb-3">😰 Emotional Strain</h4>
                      <ul className="space-y-2 text-red-800 text-sm">
                        <li>• Loneliness and missing your partner</li>
                        <li>• Jealousy and trust concerns</li>
                        <li>• Uncertainty about the future</li>
                        <li>• Emotional exhaustion from effort required</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* The BRIDGE Method */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🌉 The BRIDGE Method for LDR Success</h2>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
              <p className="text-blue-800 text-lg mb-8">A comprehensive framework for building connection across distance:</p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">B</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-blue-900 mb-3">BUILD Consistent Communication</h4>
                    <p className="text-blue-800 mb-4">Create predictable patterns of connection:</p>
                    <ul className="space-y-2 text-blue-700">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Schedule regular video calls (daily if possible)</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Send good morning/goodnight messages</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Share photos and voice messages throughout the day</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Use multiple communication channels (text, video, voice)</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">R</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-blue-900 mb-3">RITUALIZE Your Connection</h4>
                    <p className="text-blue-800 mb-4">Create meaningful shared experiences:</p>
                    <ul className="space-y-2 text-blue-700">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Watch movies together online simultaneously</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Play online games or do virtual activities</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Read the same book and discuss it</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Cook the same meal while video chatting</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">I</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-blue-900 mb-3">INTEGRATE Into Each Other's Lives</h4>
                    <p className="text-blue-800 mb-4">Stay connected to daily experiences:</p>
                    <ul className="space-y-2 text-blue-700">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Meet each other's friends and family virtually</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Share mundane moments, not just highlights</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Include partner in decision-making processes</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Send photos of your environment and activities</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">D</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-blue-900 mb-3">DEEPEN Emotional Intimacy</h4>
                    <p className="text-blue-800 mb-4">Go beyond surface-level conversations:</p>
                    <ul className="space-y-2 text-blue-700">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Ask deeper questions about feelings and thoughts</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Share vulnerabilities and fears honestly</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Practice active listening during conversations</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Express appreciation and gratitude regularly</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">G</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-blue-900 mb-3">GROW Together Intentionally</h4>
                    <p className="text-blue-800 mb-4">Pursue shared goals and development:</p>
                    <ul className="space-y-2 text-blue-700">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Set relationship goals and work toward them</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Learn new skills or hobbies together</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Plan your future together with concrete steps</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Support each other's individual growth</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">E</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-blue-900 mb-3">ENDGAME Planning</h4>
                    <p className="text-blue-800 mb-4">Maintain hope with concrete reunion plans:</p>
                    <ul className="space-y-2 text-blue-700">
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Set a realistic timeline for closing the distance</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Plan regular visits and count down together</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Discuss practical steps (career, housing, etc.)</li>
                      <li className="flex items-start"><span className="text-blue-500 mr-2">•</span>Celebrate milestones toward your reunion</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Technology Tools */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">📱 Essential Technology Tools</h2>
            
            <div className="space-y-8">
              {/* Communication Apps */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-green-900 mb-6">💬 Communication Platforms</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">📹 Video Calling</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• <strong>Zoom:</strong> High-quality, reliable</li>
                      <li>• <strong>FaceTime:</strong> Easy for Apple users</li>
                      <li>• <strong>WhatsApp:</strong> International friendly</li>
                      <li>• <strong>Discord:</strong> Great for gaming together</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">💌 Messaging</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• <strong>Telegram:</strong> Rich features, stickers</li>
                      <li>• <strong>Marco Polo:</strong> Video messages</li>
                      <li>• <strong>Couple:</strong> Private relationship app</li>
                      <li>• <strong>Between:</strong> Relationship timeline</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-green-900 mb-3">📸 Photo Sharing</h4>
                    <ul className="space-y-2 text-green-800 text-sm">
                      <li>• <strong>Google Photos:</strong> Shared albums</li>
                      <li>• <strong>Snapchat:</strong> Daily life moments</li>
                      <li>• <strong>Instagram:</strong> Stories and posts</li>
                      <li>• <strong>VSCO:</strong> Aesthetic photo sharing</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Shared Activities */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-6">🎮 Virtual Date Ideas</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-6">
                      <h4 className="font-bold text-purple-900 mb-3">🎬 Watch Together</h4>
                      <ul className="space-y-2 text-purple-800 text-sm">
                        <li>• <strong>Netflix Party:</strong> Synchronized viewing</li>
                        <li>• <strong>Disney+ GroupWatch:</strong> Disney content</li>
                        <li>• <strong>Kast:</strong> Screen sharing platform</li>
                        <li>• <strong>Rabbit:</strong> Virtual movie nights</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-6">
                      <h4 className="font-bold text-purple-900 mb-3">🎲 Games & Activities</h4>
                      <ul className="space-y-2 text-purple-800 text-sm">
                        <li>• <strong>Words With Friends:</strong> Scrabble-style</li>
                        <li>• <strong>Among Us:</strong> Social deduction</li>
                        <li>• <strong>Minecraft:</strong> Build worlds together</li>
                        <li>• <strong>Jackbox Games:</strong> Party games</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-6">
                      <h4 className="font-bold text-purple-900 mb-3">🍳 Shared Experiences</h4>
                      <ul className="space-y-2 text-purple-800 text-sm">
                        <li>• Cook the same recipe simultaneously</li>
                        <li>• Take virtual museum tours together</li>
                        <li>• Do online workouts or yoga</li>
                        <li>• Read the same book and discuss</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-6">
                      <h4 className="font-bold text-purple-900 mb-3">💝 Surprise & Romance</h4>
                      <ul className="space-y-2 text-purple-800 text-sm">
                        <li>• Send surprise food deliveries</li>
                        <li>• Create digital photo albums</li>
                        <li>• Write and send digital love letters</li>
                        <li>• Plan virtual surprise parties</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Managing Challenges */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">💪 Overcoming Common LDR Challenges</h2>
            
            <div className="space-y-8">
              {/* Trust and Jealousy */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-amber-900 mb-6">🔒 Building Trust & Managing Jealousy</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-amber-900 mb-3">✅ Trust-Building Strategies</h4>
                    <ul className="space-y-2 text-amber-800 text-sm">
                      <li>• Be transparent about your daily activities</li>
                      <li>• Introduce your partner to your friends</li>
                      <li>• Share your location when appropriate</li>
                      <li>• Keep promises, especially about communication</li>
                      <li>• Address concerns openly and honestly</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-amber-900 mb-3">😰 Managing Jealousy</h4>
                    <ul className="space-y-2 text-amber-800 text-sm">
                      <li>• Communicate your insecurities without blame</li>
                      <li>• Focus on facts, not assumptions</li>
                      <li>• Develop individual friendships and hobbies</li>
                      <li>• Practice self-soothing techniques</li>
                      <li>• Seek reassurance appropriately</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Loneliness */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-teal-900 mb-6">🤗 Coping with Loneliness</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-teal-900 mb-3">🌱 Self-Care</h4>
                    <ul className="space-y-2 text-teal-800 text-sm">
                      <li>• Maintain your own interests</li>
                      <li>• Exercise regularly</li>
                      <li>• Practice mindfulness</li>
                      <li>• Get enough sleep</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-teal-900 mb-3">👥 Social Connection</h4>
                    <ul className="space-y-2 text-teal-800 text-sm">
                      <li>• Nurture local friendships</li>
                      <li>• Join clubs or activities</li>
                      <li>• Stay close with family</li>
                      <li>• Consider therapy if needed</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-6">
                    <h4 className="font-bold text-teal-900 mb-3">🎯 Purpose & Growth</h4>
                    <ul className="space-y-2 text-teal-800 text-sm">
                      <li>• Pursue personal goals</li>
                      <li>• Learn new skills</li>
                      <li>• Volunteer or help others</li>
                      <li>• Focus on career development</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visit Planning */}
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-2xl p-8 mb-16">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-rose-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-rose-900 mb-3">✈️ Making the Most of Visits</h3>
                <p className="text-rose-800 text-lg mb-4">
                  Visits are precious in LDRs. Plan them thoughtfully to maximize connection and create lasting memories.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/60 rounded-xl p-4">
                    <h4 className="font-semibold text-rose-900 mb-2">Before the Visit:</h4>
                    <ul className="space-y-1 text-rose-800 text-sm">
                      <li>• Plan some activities, leave room for spontaneity</li>
                      <li>• Manage expectations about reunion pressure</li>
                      <li>• Prepare emotionally for the goodbye</li>
                    </ul>
                  </div>
                  <div className="bg-white/60 rounded-xl p-4">
                    <h4 className="font-semibold text-rose-900 mb-2">During the Visit:</h4>
                    <ul className="space-y-1 text-rose-800 text-sm">
                      <li>• Balance couple time with meeting friends/family</li>
                      <li>• Take photos and create mementos</li>
                      <li>• Discuss future plans and next visit</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Success Metrics */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">📊 Signs Your LDR is Thriving</h2>
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-200 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-bold text-emerald-900 mb-3">💚 Positive Indicators</h4>
                  <ul className="space-y-3 text-emerald-800">
                    <li className="flex items-start"><span className="text-emerald-500 mr-2">✓</span>You look forward to your daily conversations</li>
                    <li className="flex items-start"><span className="text-emerald-500 mr-2">✓</span>You feel emotionally supported and understood</li>
                    <li className="flex items-start"><span className="text-emerald-500 mr-2">✓</span>You're both working toward closing the distance</li>
                    <li className="flex items-start"><span className="text-emerald-500 mr-2">✓</span>You maintain individual lives while staying connected</li>
                    <li className="flex items-start"><span className="text-emerald-500 mr-2">✓</span>Conflicts are resolved constructively</li>
                    <li className="flex items-start"><span className="text-emerald-500 mr-2">✓</span>You trust each other and feel secure</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-red-900 mb-3">🚨 Warning Signs</h4>
                  <ul className="space-y-3 text-red-800">
                    <li className="flex items-start"><span className="text-red-500 mr-2">⚠</span>Communication feels forced or one-sided</li>
                    <li className="flex items-start"><span className="text-red-500 mr-2">⚠</span>Constant jealousy and suspicion</li>
                    <li className="flex items-start"><span className="text-red-500 mr-2">⚠</span>No concrete plans for the future</li>
                    <li className="flex items-start"><span className="text-red-500 mr-2">⚠</span>One person is doing all the effort</li>
                    <li className="flex items-start"><span className="text-red-500 mr-2">⚠</span>You're isolating from local relationships</li>
                    <li className="flex items-start"><span className="text-red-500 mr-2">⚠</span>Frequent arguments without resolution</li>
                  </ul>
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
                <h3 className="text-xl font-bold text-cyan-900 mb-3">🧬 Optimize Your Long-Distance Love</h3>
                <p className="text-cyan-800 text-lg mb-6">
                  Our Dating DNA assessment provides personalized strategies for maintaining intimacy and connection across any distance.
                </p>
                <Link
                  to="/assessment"
                  className="bg-cyan-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-cyan-700 transition-colors inline-block"
                >
                  Get Your LDR Strategy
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Strengthen Your Connection</h2>
            <p className="text-xl text-gray-600">Build skills for any relationship</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedArticles.map((article, index) => (
              <Link
                key={index}
                to={article.path}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-to-br from-indigo-400 to-purple-500 relative overflow-hidden">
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

export default LongDistanceTips;