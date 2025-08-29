import React from 'react';
import { Link } from 'react-router-dom';

function ConversationStarters() {
  const relatedArticles = [
    { title: 'Dating App Profile Guide', path: '/education/dating-app-profile', readTime: '11 min', category: 'Tools & Resources' },
    { title: 'Communication Skills', path: '/education/communication-skills', readTime: '12 min', category: 'Dating Basics' },
    { title: 'First Date Success Guide', path: '/education/first-date-success', readTime: '9 min', category: 'Dating Basics' }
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
                TOOLS & RESOURCES
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>💬 8 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Conversation Starters That Work
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Break the ice with confidence and create meaningful connections from the very first message
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">VL</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Vanessa Van Edwards</p>
                  <p className="text-white/70 text-sm">Behavioral Investigator & Author</p>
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
                <h3 className="text-xl font-bold text-emerald-900 mb-3">💬 Conversation Psychology</h3>
                <p className="text-emerald-800 text-lg leading-relaxed">
                  Great conversations aren't about being clever—they're about being <strong>curious</strong>. The best conversation starters invite the other person to share something they're excited about.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">The Art of Breaking the Ice</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Whether you're messaging someone on a dating app, approaching someone at a coffee shop, or trying to spark conversation on a first date, the opening line sets the tone for everything that follows.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Research from dating apps shows that personalized messages get 3x more responses than generic ones. But it's not just about getting a response—it's about starting a conversation that both people actually want to continue.
            </p>
          </div>

          {/* The SPARK Framework */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🔥 The SPARK Framework for Great Openers</h2>
            
            <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-8">
              <p className="text-orange-800 text-lg mb-8">Every great conversation starter follows this proven formula:</p>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">S</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-orange-900 mb-3">SPECIFIC Reference</h4>
                    <p className="text-orange-800 mb-4">Mention something specific from their profile, photos, or situation:</p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-green-900 mb-2">✅ Good Examples</h5>
                        <ul className="space-y-1 text-green-800 text-sm">
                          <li>• "I noticed you're reading [book title]..."</li>
                          <li>• "That hiking photo looks like [specific location]..."</li>
                          <li>• "Your dog looks exactly like my friend's golden retriever..."</li>
                          <li>• "I saw you mentioned loving sushi..."</li>
                        </ul>
                      </div>
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-red-900 mb-2">❌ Avoid These</h5>
                        <ul className="space-y-1 text-red-800 text-sm">
                          <li>• "Hey beautiful"</li>
                          <li>• "How's your day?"</li>
                          <li>• "What's up?"</li>
                          <li>• "You're gorgeous"</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">P</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-orange-900 mb-3">PERSONAL Connection</h4>
                    <p className="text-orange-800 mb-4">Share a brief personal connection or experience:</p>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-bold text-orange-900 mb-2">Examples</h5>
                      <ul className="space-y-1 text-orange-800 text-sm">
                        <li>• "I just finished that book last week and couldn't put it down..."</li>
                        <li>• "I hiked that same trail last month and the views were incredible..."</li>
                        <li>• "My golden retriever has that exact same guilty expression..."</li>
                        <li>• "I'm always looking for new sushi spots in the city..."</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-orange-900 mb-3">ASK an Engaging Question</h4>
                    <p className="text-orange-800 mb-4">End with a question that invites them to share something interesting:</p>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-bold text-orange-900 mb-2">Question Types That Work</h5>
                      <ul className="space-y-1 text-orange-800 text-sm">
                        <li>• Opinion questions: "What did you think of the ending?"</li>
                        <li>• Experience questions: "What was your favorite part of the hike?"</li>
                        <li>• Recommendation questions: "Any book recommendations for someone who loved that one?"</li>
                        <li>• Story questions: "How did you discover that trail?"</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">R</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-orange-900 mb-3">RELATABLE Tone</h4>
                    <p className="text-orange-800 mb-4">Keep it friendly, curious, and authentic—not trying too hard:</p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-green-900 mb-2">✅ Good Tone</h5>
                        <ul className="space-y-1 text-green-800 text-sm">
                          <li>• Genuinely curious</li>
                          <li>• Friendly and warm</li>
                          <li>• Natural and conversational</li>
                          <li>• Enthusiastic but not overwhelming</li>
                        </ul>
                      </div>
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-red-900 mb-2">❌ Avoid This Tone</h5>
                        <ul className="space-y-1 text-red-800 text-sm">
                          <li>• Overly formal or stiff</li>
                          <li>• Trying too hard to be funny</li>
                          <li>• Aggressive or pushy</li>
                          <li>• Fake or inauthentic</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">K</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-orange-900 mb-3">KEEP It Concise</h4>
                    <p className="text-orange-800 mb-4">Aim for 2-3 sentences maximum—save the deep conversations for later:</p>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-bold text-orange-900 mb-2">Length Guidelines</h5>
                      <ul className="space-y-1 text-orange-800 text-sm">
                        <li>• Dating apps: 1-2 sentences</li>
                        <li>• In-person: 1 sentence + question</li>
                        <li>• Text messages: 2-3 sentences max</li>
                        <li>• Social events: Brief comment + follow-up question</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dating App Starters */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">📱 Dating App Conversation Starters</h2>
            
            <div className="space-y-8">
              {/* Photo-Based Starters */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">📸 Photo-Based Starters</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">🏔️ Travel/Adventure Photos</h5>
                      <ul className="space-y-1 text-blue-800 text-sm">
                        <li>• "That sunset in your hiking photo is incredible! Where was that taken?"</li>
                        <li>• "I've been wanting to visit [location]. What was your favorite part?"</li>
                        <li>• "Your travel photos are making me seriously jealous. What's next on your bucket list?"</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">🐕 Pet Photos</h5>
                      <ul className="space-y-1 text-blue-800 text-sm">
                        <li>• "Your dog has the most expressive eyes! What's their personality like?"</li>
                        <li>• "Is that a [breed]? I grew up with one and they're the best."</li>
                        <li>• "Your cat looks like they're plotting something mischievous. Am I right?"</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">🎨 Hobby/Activity Photos</h5>
                      <ul className="space-y-1 text-blue-800 text-sm">
                        <li>• "I see you're into [hobby]. How did you get started with that?"</li>
                        <li>• "That looks like an amazing [activity]. Any tips for a beginner?"</li>
                        <li>• "Your [art/music/sport] skills are impressive! How long have you been doing it?"</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">🍕 Food Photos</h5>
                      <ul className="space-y-1 text-blue-800 text-sm">
                        <li>• "That [dish] looks incredible! Did you make it or is it from a restaurant?"</li>
                        <li>• "I'm always looking for good [cuisine type] spots. Where's this from?"</li>
                        <li>• "You're making me hungry! What's your go-to comfort food?"</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bio-Based Starters */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-green-900 mb-6">📝 Bio-Based Starters</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">📚 Books/Movies/Shows</h5>
                      <ul className="space-y-1 text-green-800 text-sm">
                        <li>• "I just finished [book/show] too! What did you think of [specific plot point]?"</li>
                        <li>• "A fellow [genre] fan! Any recommendations for my next binge-watch?"</li>
                        <li>• "I see you're into [author/director]. Have you read/seen their latest?"</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">🎵 Music</h5>
                      <ul className="space-y-1 text-green-800 text-sm">
                        <li>• "Great taste in music! Have you seen [artist] live?"</li>
                        <li>• "I love [genre] too. What's your current favorite song?"</li>
                        <li>• "Your Spotify playlist must be amazing. What's your go-to pump-up song?"</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">💼 Career/Passions</h5>
                      <ul className="space-y-1 text-green-800 text-sm">
                        <li>• "[Career field] sounds fascinating! What's the most interesting part of your job?"</li>
                        <li>• "I admire people who are passionate about [their interest]. How did you get into it?"</li>
                        <li>• "Your work in [field] must be rewarding. What drives you?"</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">🌟 Fun Facts/Quirks</h5>
                      <ul className="space-y-1 text-green-800 text-sm">
                        <li>• "I have to ask about [quirky fact from bio]. There's definitely a story there!"</li>
                        <li>• "[Interesting hobby/skill] is so cool! How did you discover that?"</li>
                        <li>• "I'm intrigued by [unique interest]. What got you into it?"</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* In-Person Starters */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🗣️ In-Person Conversation Starters</h2>
            
            <div className="space-y-8">
              {/* Situational Starters */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-6">🎯 Situational Starters</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">☕ Coffee Shops</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• "That book looks interesting. How are you liking it?"</li>
                        <li>• "I'm trying to decide what to order. What's your go-to here?"</li>
                        <li>• "I love your laptop stickers. Are you in [field/interest]?"</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">🏋️ Gym/Fitness Classes</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• "Great form on those [exercises]. Any tips for a beginner?"</li>
                        <li>• "This class is intense! Is it your first time too?"</li>
                        <li>• "I'm new here. Do you have any favorite classes to recommend?"</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">🛒 Grocery Store</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• "Excuse me, do you know if these [items] are any good?"</li>
                        <li>• "I'm trying to find [ingredient]. Any idea where it might be?"</li>
                        <li>• "That looks like an interesting recipe. What are you making?"</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">🎉 Social Events</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• "How do you know [host's name]?"</li>
                        <li>• "This is a great party! Are you having a good time?"</li>
                        <li>• "I love your [outfit/accessory]. Where did you get it?"</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">📚 Bookstores/Libraries</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• "I see you're in the [genre] section. Any recommendations?"</li>
                        <li>• "That's a great book! Have you read the author's other work?"</li>
                        <li>• "I'm looking for something new to read. What's good?"</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">🎨 Events/Classes</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• "Is this your first [type of class/event]?"</li>
                        <li>• "What brought you to this [workshop/event]?"</li>
                        <li>• "Are you enjoying the [speaker/activity] so far?"</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* First Date Starters */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">💕 First Date Conversation Starters</h2>
            
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-rose-900 mb-6">🌟 Getting to Know Each Other</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-rose-900 mb-2">🎯 Light & Fun</h5>
                      <ul className="space-y-1 text-rose-800 text-sm">
                        <li>• "What's the best thing that happened to you this week?"</li>
                        <li>• "If you could have dinner with anyone, who would it be?"</li>
                        <li>• "What's your go-to karaoke song?"</li>
                        <li>• "What's something you're really looking forward to?"</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-rose-900 mb-2">🌍 Experiences & Adventures</h5>
                      <ul className="space-y-1 text-rose-800 text-sm">
                        <li>• "What's the most spontaneous thing you've ever done?"</li>
                        <li>• "If you could travel anywhere right now, where would you go?"</li>
                        <li>• "What's your favorite way to spend a weekend?"</li>
                        <li>• "Tell me about a time you tried something completely new."</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-rose-900 mb-2">💭 Values & Perspectives</h5>
                      <ul className="space-y-1 text-rose-800 text-sm">
                        <li>• "What's something you're passionate about that might surprise me?"</li>
                        <li>• "What's the best advice you've ever received?"</li>
                        <li>• "What's something you've changed your mind about recently?"</li>
                        <li>• "What makes you feel most alive?"</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-rose-900 mb-2">🎨 Creativity & Interests</h5>
                      <ul className="space-y-1 text-rose-800 text-sm">
                        <li>• "What's a skill you'd love to learn?"</li>
                        <li>• "What's your favorite way to be creative?"</li>
                        <li>• "What's something you're nerdy about?"</li>
                        <li>• "What's the last thing that made you laugh really hard?"</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Conversation Mistakes to Avoid */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🚫 Conversation Killers to Avoid</h2>
            
            <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-red-900 mb-4">❌ Don't Do This</h4>
                  <div className="space-y-3">
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-red-900 text-sm mb-1">Generic Compliments</h6>
                      <p className="text-red-800 text-xs">"You're beautiful" - Everyone says this</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-red-900 text-sm mb-1">Boring Questions</h6>
                      <p className="text-red-800 text-xs">"How's your day?" - Leads nowhere interesting</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-red-900 text-sm mb-1">Overly Sexual</h6>
                      <p className="text-red-800 text-xs">Inappropriate comments - Instant turn-off</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-red-900 text-sm mb-1">Negative Topics</h6>
                      <p className="text-red-800 text-xs">Complaints or drama - Brings down the mood</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-red-900 text-sm mb-1">Interview Mode</h6>
                      <p className="text-red-800 text-xs">Rapid-fire questions - Feels interrogating</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-green-900 mb-4">✅ Do This Instead</h4>
                  <div className="space-y-3">
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-green-900 text-sm mb-1">Specific Observations</h6>
                      <p className="text-green-800 text-xs">"Your smile in that hiking photo is infectious"</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-green-900 text-sm mb-1">Engaging Questions</h6>
                      <p className="text-green-800 text-xs">"What's the highlight of your week so far?"</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-green-900 text-sm mb-1">Respectful Interest</h6>
                      <p className="text-green-800 text-xs">Focus on personality and interests first</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-green-900 text-sm mb-1">Positive Energy</h6>
                      <p className="text-green-800 text-xs">Share excitement and curiosity</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-green-900 text-sm mb-1">Natural Flow</h6>
                      <p className="text-green-800 text-xs">Let conversation develop organically</p>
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
                <h3 className="text-xl font-bold text-emerald-900 mb-3">🧬 Discover Your Communication Style</h3>
                <p className="text-emerald-800 text-lg mb-6">
                  Our Dating DNA assessment reveals your natural communication patterns and provides personalized conversation strategies that feel authentic to you.
                </p>
                <Link
                  to="/assessment"
                  className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-emerald-700 transition-colors inline-block"
                >
                  Find Your Communication Style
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Master the Art of Connection</h2>
            <p className="text-xl text-gray-600">Build meaningful relationships from the first hello</p>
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

export default ConversationStarters;