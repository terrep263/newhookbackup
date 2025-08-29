import React from 'react';
import { Link } from 'react-router-dom';

function DatingAppProfile() {
  const relatedArticles = [
    { title: 'Conversation Starters', path: '/education/conversation-starters', readTime: '6 min', category: 'Tools & Resources' },
    { title: 'Red Flags vs Green Flags', path: '/education/red-flags-green-flags', readTime: '8 min', category: 'Dating Basics' },
    { title: 'Building Self-Confidence', path: '/education/building-confidence', readTime: '10 min', category: 'Personal Growth' }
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
                TOOLS & RESOURCES
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>📱 11 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Dating App Profile Guide
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Create an irresistible profile that attracts your ideal match and stands out from the crowd
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">MH</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Matthew Hussey</p>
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
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-8 mb-12 shadow-sm">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-indigo-900 mb-3">📱 Profile Success Formula</h3>
                <p className="text-indigo-800 text-lg leading-relaxed">
                  Your dating profile has <strong>3 seconds</strong> to make an impression. The secret? Show, don't tell. Let your photos and words paint a picture of the life someone would want to be part of.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">The Science of First Impressions</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Research shows that people form judgments about potential romantic partners within milliseconds of seeing their profile. Your dating app profile isn't just a description—it's a marketing campaign for the most important product: you.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              But here's the thing: most people get it completely wrong. They either undersell themselves with boring, generic profiles, or oversell with obvious bragging. The sweet spot? Authentic confidence that invites curiosity.
            </p>
          </div>

          {/* Photo Strategy */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">📸 Your Photo Strategy: The Visual Story</h2>
            
            <div className="space-y-8">
              {/* Main Photo */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">🎯 Your Main Photo (The Hook)</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-blue-900 mb-4">✅ Do This</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <span className="text-blue-500 mr-3 mt-1">•</span>
                        <div>
                          <span className="font-semibold text-blue-900">Clear face shot:</span>
                          <span className="text-blue-800 text-sm ml-1">You should take up 60-70% of the frame</span>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-500 mr-3 mt-1">•</span>
                        <div>
                          <span className="font-semibold text-blue-900">Genuine smile:</span>
                          <span className="text-blue-800 text-sm ml-1">Eyes crinkled, not just mouth</span>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-500 mr-3 mt-1">•</span>
                        <div>
                          <span className="font-semibold text-blue-900">Good lighting:</span>
                          <span className="text-blue-800 text-sm ml-1">Natural light is your best friend</span>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-500 mr-3 mt-1">•</span>
                        <div>
                          <span className="font-semibold text-blue-900">Recent photo:</span>
                          <span className="text-blue-800 text-sm ml-1">Within the last 6 months</span>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-500 mr-3 mt-1">•</span>
                        <div>
                          <span className="font-semibold text-blue-900">Solo shot:</span>
                          <span className="text-blue-800 text-sm ml-1">No guessing which person you are</span>
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-900 mb-4">❌ Avoid This</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <span className="text-red-500 mr-3 mt-1">•</span>
                        <span className="text-red-800 text-sm">Sunglasses (people need to see your eyes)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-red-500 mr-3 mt-1">•</span>
                        <span className="text-red-800 text-sm">Group photos (confusing and impersonal)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-red-500 mr-3 mt-1">•</span>
                        <span className="text-red-800 text-sm">Heavily filtered photos (sets false expectations)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-red-500 mr-3 mt-1">•</span>
                        <span className="text-red-800 text-sm">Mirror selfies (low effort impression)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-red-500 mr-3 mt-1">•</span>
                        <span className="text-red-800 text-sm">Photos with exes (even if cropped out)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Supporting Photos */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-green-900 mb-6">📚 Your Supporting Photos (The Story)</h3>
                <p className="text-green-800 mb-6">Aim for 4-6 total photos that show different aspects of your personality and lifestyle:</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">🏃‍♂️ Activity Photo</h5>
                      <p className="text-green-800 text-sm mb-2">Show yourself doing something you love</p>
                      <ul className="text-green-700 text-xs space-y-1">
                        <li>• Hiking, cooking, playing music</li>
                        <li>• Sports, art, volunteering</li>
                        <li>• Anything that shows your passions</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">👔 Dressed Up Photo</h5>
                      <p className="text-green-800 text-sm mb-2">Show you can clean up nice</p>
                      <ul className="text-green-700 text-xs space-y-1">
                        <li>• Wedding, work event, date night</li>
                        <li>• Shows you make an effort</li>
                        <li>• Demonstrates social awareness</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">🌍 Travel/Adventure Photo</h5>
                      <p className="text-green-800 text-sm mb-2">Show your adventurous side</p>
                      <ul className="text-green-700 text-xs space-y-1">
                        <li>• Vacation, road trip, local exploration</li>
                        <li>• Suggests you're fun and spontaneous</li>
                        <li>• Great conversation starter</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">👥 Social Photo</h5>
                      <p className="text-green-800 text-sm mb-2">Show you have friends and social skills</p>
                      <ul className="text-green-700 text-xs space-y-1">
                        <li>• Group dinner, party, event</li>
                        <li>• You should still be clearly identifiable</li>
                        <li>• Shows you're socially connected</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">😄 Candid/Fun Photo</h5>
                      <p className="text-green-800 text-sm mb-2">Show your personality and humor</p>
                      <ul className="text-green-700 text-xs space-y-1">
                        <li>• Laughing, being silly, natural moment</li>
                        <li>• Shows you don't take yourself too seriously</li>
                        <li>• Makes you seem approachable</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">🐕 Bonus: Pet Photo</h5>
                      <p className="text-green-800 text-sm mb-2">If you have pets, include them!</p>
                      <ul className="text-green-700 text-xs space-y-1">
                        <li>• Shows nurturing, responsible side</li>
                        <li>• Instant conversation starter</li>
                        <li>• Appeals to fellow pet lovers</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Writing */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">✍️ Writing Your Bio: The SPARK Method</h2>
            
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
              <p className="text-purple-800 text-lg mb-8">Your bio should be 3-5 sentences that create intrigue and invite conversation:</p>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">S</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-purple-900 mb-3">SPECIFIC Details</h4>
                    <p className="text-purple-800 mb-4">Replace generic statements with specific, interesting details:</p>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-red-900 mb-2">❌ Generic</h5>
                        <ul className="space-y-1 text-red-800 text-sm">
                          <li>• "I love to travel"</li>
                          <li>• "I enjoy good food"</li>
                          <li>• "Looking for someone genuine"</li>
                          <li>• "I work hard and play hard"</li>
                        </ul>
                      </div>
                      <div className="bg-white/60 rounded-xl p-4">
                        <h5 className="font-bold text-green-900 mb-2">✅ Specific</h5>
                        <ul className="space-y-1 text-green-800 text-sm">
                          <li>• "Just got back from backpacking through Vietnam"</li>
                          <li>• "I make a mean carbonara but terrible pancakes"</li>
                          <li>• "Looking for someone who laughs at dad jokes"</li>
                          <li>• "Architect by day, salsa dancer by night"</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">P</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-purple-900 mb-3">PERSONALITY Glimpse</h4>
                    <p className="text-purple-800 mb-4">Show your sense of humor, values, or quirks:</p>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-bold text-purple-900 mb-2">Examples</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• "I still get excited about finding the perfect avocado"</li>
                        <li>• "My friends say I give the best hugs and worst directions"</li>
                        <li>• "I believe pineapple belongs on pizza (fight me)"</li>
                        <li>• "Currently reading three books and finishing none"</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-purple-900 mb-3">ASPIRATIONAL Element</h4>
                    <p className="text-purple-800 mb-4">Mention something you're working toward or excited about:</p>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-bold text-purple-900 mb-2">Examples</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• "Training for my first marathon (send encouragement)"</li>
                        <li>• "Learning Spanish so I can order more than just 'dos cervezas'"</li>
                        <li>• "Planning a cross-country road trip for next summer"</li>
                        <li>• "Working on launching my own business"</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">R</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-purple-900 mb-3">RELATABLE Connection</h4>
                    <p className="text-purple-800 mb-4">Include something others can relate to or bond over:</p>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-bold text-purple-900 mb-2">Examples</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• "Fellow coffee snob seeking brunch companion"</li>
                        <li>• "Dog parent to a golden retriever who thinks he's a lap dog"</li>
                        <li>• "Always down for trivia night (I know way too much about 90s music)"</li>
                        <li>• "Seeking someone who won't judge my Netflix choices"</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mr-6">
                    <span className="text-white font-bold">K</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-purple-900 mb-3">KICKSTART Conversation</h4>
                    <p className="text-purple-800 mb-4">End with something that invites a response:</p>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-bold text-purple-900 mb-2">Examples</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• "What's your go-to karaoke song?"</li>
                        <li>• "Convince me your city has the best pizza"</li>
                        <li>• "What's the most spontaneous thing you've ever done?"</li>
                        <li>• "Tell me about the best meal you've ever had"</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Examples */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">📝 Bio Examples That Work</h2>
            
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-green-900 mb-4">Example 1: The Adventurous Professional</h3>
                <div className="bg-white/80 rounded-xl p-6 mb-4">
                  <p className="text-gray-800 italic text-lg leading-relaxed">
                    "Marketing manager by day, amateur chef by night. Just got back from hiking the Inca Trail and already planning my next adventure. I make a killer pad thai but still can't figure out how to keep plants alive 🌱 Looking for someone who's up for spontaneous weekend trips and doesn't mind that I sing (badly) in the car. What's your favorite hole-in-the-wall restaurant?"
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-semibold text-green-900 mb-2">Why it works:</h5>
                    <ul className="text-green-800 text-sm space-y-1">
                      <li>• Shows career stability</li>
                      <li>• Demonstrates adventurous spirit</li>
                      <li>• Includes humor and vulnerability</li>
                      <li>• Ends with engaging question</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-green-900 mb-2">Conversation starters:</h5>
                    <ul className="text-green-800 text-sm space-y-1">
                      <li>• Travel experiences</li>
                      <li>• Cooking and restaurants</li>
                      <li>• Adventure planning</li>
                      <li>• Plant care tips</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-blue-900 mb-4">Example 2: The Creative Homebody</h3>
                <div className="bg-white/80 rounded-xl p-6 mb-4">
                  <p className="text-gray-800 italic text-lg leading-relaxed">
                    "Graphic designer who believes the perfect Saturday involves farmers markets, good coffee, and getting lost in a bookstore. I'm currently reading three books and finishing none, but I make up for it with my legendary chocolate chip cookies 🍪 My friends say I give the best movie recommendations and the worst directions. What's the last book that kept you up all night?"
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-semibold text-blue-900 mb-2">Why it works:</h5>
                    <ul className="text-blue-800 text-sm space-y-1">
                      <li>• Shows creative profession</li>
                      <li>• Paints picture of ideal weekend</li>
                      <li>• Self-deprecating humor</li>
                      <li>• Multiple conversation hooks</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-blue-900 mb-2">Conversation starters:</h5>
                    <ul className="text-blue-800 text-sm space-y-1">
                      <li>• Book recommendations</li>
                      <li>• Coffee shop favorites</li>
                      <li>• Movie discussions</li>
                      <li>• Baking and cooking</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-purple-900 mb-4">Example 3: The Active Optimist</h3>
                <div className="bg-white/80 rounded-xl p-6 mb-4">
                  <p className="text-gray-800 italic text-lg leading-relaxed">
                    "Teacher who believes laughter is the best medicine (and coffee is a close second). You'll find me at yoga class, trying new restaurants, or planning my next camping trip. I'm training for a half marathon and looking for someone who won't judge me for eating pizza afterward 🍕 My superpower is finding the silver lining in any situation. What's something that never fails to make you smile?"
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-semibold text-purple-900 mb-2">Why it works:</h5>
                    <ul className="text-purple-800 text-sm space-y-1">
                      <li>• Shows caring profession</li>
                      <li>• Demonstrates active lifestyle</li>
                      <li>• Positive, upbeat tone</li>
                      <li>• Balances health with indulgence</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-purple-900 mb-2">Conversation starters:</h5>
                    <ul className="text-purple-800 text-sm space-y-1">
                      <li>• Fitness and running</li>
                      <li>• Restaurant recommendations</li>
                      <li>• Outdoor activities</li>
                      <li>• Positive mindset topics</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Common Mistakes */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🚫 Profile Mistakes That Kill Your Chances</h2>
            
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-red-900 mb-6">💔 The Attraction Killers</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-red-900 mb-2">❌ Negativity</h5>
                      <ul className="space-y-1 text-red-800 text-sm">
                        <li>• "No drama, no games"</li>
                        <li>• "Tired of fake people"</li>
                        <li>• "Don't waste my time"</li>
                        <li>• Complaining about past relationships</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-red-900 mb-2">❌ Generic Clichés</h5>
                      <ul className="space-y-1 text-red-800 text-sm">
                        <li>• "Live, laugh, love"</li>
                        <li>• "Work hard, play hard"</li>
                        <li>• "Looking for my partner in crime"</li>
                        <li>• "I love adventures"</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-red-900 mb-2">❌ Oversharing</h5>
                      <ul className="space-y-1 text-red-800 text-sm">
                        <li>• Detailed relationship history</li>
                        <li>• Personal problems or trauma</li>
                        <li>• Financial struggles</li>
                        <li>• Family drama</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-red-900 mb-2">❌ Demands and Lists</h5>
                      <ul className="space-y-1 text-red-800 text-sm">
                        <li>• "Must be 6 feet tall"</li>
                        <li>• "No smokers, no drinkers"</li>
                        <li>• Long list of requirements</li>
                        <li>• "Swipe left if..."</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-red-900 mb-2">❌ Bragging</h5>
                      <ul className="space-y-1 text-red-800 text-sm">
                        <li>• Salary or expensive possessions</li>
                        <li>• "I'm better than most guys"</li>
                        <li>• Name-dropping</li>
                        <li>• Obvious humble brags</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-red-900 mb-2">❌ Empty Profiles</h5>
                      <ul className="space-y-1 text-red-800 text-sm">
                        <li>• "Just ask" (lazy and unhelpful)</li>
                        <li>• Only emojis</li>
                        <li>• One-word answers</li>
                        <li>• No bio at all</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Platform-Specific Tips */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">📱 Platform-Specific Strategies</h2>
            
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-pink-900 mb-6">💕 Tinder</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold text-pink-900 mb-3">Key Features:</h5>
                    <ul className="space-y-2 text-pink-800 text-sm">
                      <li>• Swipe-based, appearance-focused</li>
                      <li>• 500 character bio limit</li>
                      <li>• Up to 9 photos</li>
                      <li>• Casual to serious dating</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-pink-900 mb-3">Optimization Tips:</h5>
                    <ul className="space-y-2 text-pink-800 text-sm">
                      <li>• Lead with your best photo</li>
                      <li>• Keep bio short and punchy</li>
                      <li>• Use all 9 photo slots</li>
                      <li>• Include a conversation starter</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">💙 Bumble</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold text-blue-900 mb-3">Key Features:</h5>
                    <ul className="space-y-2 text-blue-800 text-sm">
                      <li>• Women message first</li>
                      <li>• 300 character bio limit</li>
                      <li>• Prompts and badges</li>
                      <li>• More relationship-focused</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-blue-900 mb-3">Optimization Tips:</h5>
                    <ul className="space-y-2 text-blue-800 text-sm">
                      <li>• Fill out all prompts</li>
                      <li>• Use badges to show interests</li>
                      <li>• Make it easy for women to message</li>
                      <li>• Show your serious side</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-6">💜 Hinge</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold text-purple-900 mb-3">Key Features:</h5>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• Designed to be deleted</li>
                      <li>• Prompts instead of bio</li>
                      <li>• Can comment on photos/prompts</li>
                      <li>• Relationship-focused</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-purple-900 mb-3">Optimization Tips:</h5>
                    <ul className="space-y-2 text-purple-800 text-sm">
                      <li>• Choose prompts that show personality</li>
                      <li>• Give detailed, interesting answers</li>
                      <li>• Use photos that tell a story</li>
                      <li>• Show what you're looking for</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Optimization Checklist */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">✅ Profile Optimization Checklist</h2>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-green-900 mb-4">📸 Photos</h4>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">Clear, recent main photo showing your face</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">4-6 total photos showing different aspects</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">At least one full-body photo</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">Activity/hobby photo</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">Social photo with friends</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">Good lighting in all photos</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">No sunglasses in main photo</span>
                    </label>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-green-900 mb-4">✍️ Bio/Prompts</h4>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">Specific details instead of generic statements</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">Shows personality and humor</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">Mentions interests and hobbies</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">Includes conversation starter</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">Positive, upbeat tone</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">No negativity or demands</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3 text-green-600" />
                      <span className="text-green-800 text-sm">Proper spelling and grammar</span>
                    </label>
                  </div>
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
                <h3 className="text-xl font-bold text-indigo-900 mb-3">🧬 Optimize Your Dating Strategy</h3>
                <p className="text-indigo-800 text-lg mb-6">
                  Our Dating DNA assessment analyzes your personality and dating goals to create a personalized profile strategy that attracts your ideal match.
                </p>
                <Link
                  to="/assessment"
                  className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition-colors inline-block"
                >
                  Get Your Profile Strategy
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Master Your Dating Game</h2>
            <p className="text-xl text-gray-600">Essential tools for dating success</p>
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

export default DatingAppProfile;