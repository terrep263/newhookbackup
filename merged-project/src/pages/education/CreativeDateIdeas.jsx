import React from 'react';
import { Link } from 'react-router-dom';

function CreativeDateIdeas() {
  const relatedArticles = [
    { title: 'First Date Success Guide', path: '/education/first-date-success', readTime: '9 min', category: 'Dating Basics' },
    { title: 'Conversation Starters That Work', path: '/education/conversation-starters', readTime: '8 min', category: 'Tools & Resources' },
    { title: 'Building Self-Confidence', path: '/education/building-confidence', readTime: '10 min', category: 'Personal Growth' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Featured Image */}
      <div className="relative bg-gradient-to-br from-purple-900 via-pink-800 to-rose-800 overflow-hidden">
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
              <span className="inline-block bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full mr-4">
                TOOLS & RESOURCES
              </span>
              <div className="flex items-center text-white/70 text-sm">
                <span>🎨 12 min read</span>
                <span className="mx-2">•</span>
                <span>Dec 15, 2024</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              50+ Creative Date Ideas
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Move beyond dinner and movies with unique experiences that spark connection and create lasting memories
            </p>
            
            {/* Author & Social */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">EG</span>
                </div>
                <div>
                  <p className="text-white font-semibold">Esther Perel</p>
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
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8 mb-12 shadow-sm">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-purple-900 mb-3">💡 The Science of Memorable Dates</h3>
                <p className="text-purple-800 text-lg leading-relaxed">
                  Shared novel experiences create stronger emotional bonds than routine activities. When you try something new together, your brains release <strong>dopamine and norepinephrine</strong>—the same chemicals present when falling in love.
                </p>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Beyond Dinner and a Movie</h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              The best dates aren't just about spending time together—they're about creating shared experiences that reveal who you both are when you're having fun, facing challenges, or discovering something new.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Research shows that couples who engage in novel, exciting activities together report higher relationship satisfaction and stronger emotional connections. The key is choosing activities that match your comfort levels while still pushing you both slightly outside your routine.
            </p>
          </div>

          {/* Date Categories */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🎯 Find Your Perfect Date Style</h2>
            
            {/* Active & Adventurous */}
            <div className="mb-12">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-green-900 mb-6">🏃‍♀️ Active & Adventurous</h3>
                <p className="text-green-800 mb-6">Perfect for energetic personalities who bond through shared challenges and physical activities.</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">🧗 Adventure Dates</h5>
                      <ul className="space-y-1 text-green-800 text-sm">
                        <li>• Rock climbing (indoor or outdoor)</li>
                        <li>• Hiking with a scenic destination</li>
                        <li>• Kayaking or paddleboarding</li>
                        <li>• Zip-lining or ropes course</li>
                        <li>• Geocaching treasure hunt</li>
                        <li>• Bike tour of your city</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">⚽ Sports & Games</h5>
                      <ul className="space-y-1 text-green-800 text-sm">
                        <li>• Mini golf with creative courses</li>
                        <li>• Bowling (try cosmic bowling)</li>
                        <li>• Tennis or badminton</li>
                        <li>• Go-kart racing</li>
                        <li>• Laser tag or paintball</li>
                        <li>• Trampoline park</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">🌊 Water Activities</h5>
                      <ul className="space-y-1 text-green-800 text-sm">
                        <li>• Beach volleyball or frisbee</li>
                        <li>• Stand-up paddleboard yoga</li>
                        <li>• Surfing lessons</li>
                        <li>• Fishing (catch and release)</li>
                        <li>• Swimming at natural springs</li>
                        <li>• Boat rental for the day</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-green-900 mb-2">❄️ Seasonal Adventures</h5>
                      <ul className="space-y-1 text-green-800 text-sm">
                        <li>• Ice skating (outdoor rinks)</li>
                        <li>• Skiing or snowboarding</li>
                        <li>• Apple or berry picking</li>
                        <li>• Pumpkin patch and corn maze</li>
                        <li>• Beach bonfire and stargazing</li>
                        <li>• Sledding and hot chocolate</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Creative & Artistic */}
            <div className="mb-12">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-6">🎨 Creative & Artistic</h3>
                <p className="text-purple-800 mb-6">Ideal for expressing creativity together and discovering each other's artistic sides.</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">🖌️ Art & Crafts</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• Pottery painting or wheel throwing</li>
                        <li>• Paint and sip class</li>
                        <li>• Jewelry making workshop</li>
                        <li>• Glassblowing experience</li>
                        <li>• Sculpture class</li>
                        <li>• Tie-dye or fabric painting</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">🎭 Performance Arts</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• Improv comedy class</li>
                        <li>• Karaoke night (private room)</li>
                        <li>• Dance lessons (salsa, swing, etc.)</li>
                        <li>• Open mic night</li>
                        <li>• Theater performance</li>
                        <li>• Comedy show</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">📸 Creative Projects</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• Photography walk with themes</li>
                        <li>• Create a time capsule together</li>
                        <li>• Write and illustrate a short story</li>
                        <li>• Make a playlist for each other</li>
                        <li>• Design and build something</li>
                        <li>• Create art from recycled materials</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-purple-900 mb-2">🎵 Music & Sound</h5>
                      <ul className="space-y-1 text-purple-800 text-sm">
                        <li>• Record a song together</li>
                        <li>• Attend a live music venue</li>
                        <li>• Learn an instrument together</li>
                        <li>• Music trivia night</li>
                        <li>• Create beats on music apps</li>
                        <li>• Attend a symphony or opera</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Food & Culinary */}
            <div className="mb-12">
              <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-orange-900 mb-6">🍳 Food & Culinary</h3>
                <p className="text-orange-800 mb-6">Bond over shared meals and culinary adventures that engage all your senses.</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-orange-900 mb-2">👨‍🍳 Cooking Together</h5>
                      <ul className="space-y-1 text-orange-800 text-sm">
                        <li>• Cooking class (pasta, sushi, etc.)</li>
                        <li>• Bake something from scratch</li>
                        <li>• Make homemade pizza</li>
                        <li>• Try molecular gastronomy</li>
                        <li>• Preserve or pickle vegetables</li>
                        <li>• Brew beer or make wine</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-orange-900 mb-2">🌮 Food Adventures</h5>
                      <ul className="space-y-1 text-orange-800 text-sm">
                        <li>• Food truck crawl</li>
                        <li>• Ethnic cuisine you've never tried</li>
                        <li>• Farmers market shopping</li>
                        <li>• Food festival or fair</li>
                        <li>• Progressive dinner (apps, main, dessert at different places)</li>
                        <li>• Blind taste testing</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-orange-900 mb-2">🍷 Tastings & Tours</h5>
                      <ul className="space-y-1 text-orange-800 text-sm">
                        <li>• Wine or beer tasting</li>
                        <li>• Chocolate making workshop</li>
                        <li>• Coffee roasting experience</li>
                        <li>• Distillery or brewery tour</li>
                        <li>• Tea ceremony</li>
                        <li>• Cheese and charcuterie pairing</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-orange-900 mb-2">🥘 Cultural Dining</h5>
                      <ul className="space-y-1 text-orange-800 text-sm">
                        <li>• Authentic ethnic restaurants</li>
                        <li>• Dinner theater</li>
                        <li>• Medieval feast experience</li>
                        <li>• Japanese tea house</li>
                        <li>• Moroccan or Ethiopian dining</li>
                        <li>• Pop-up restaurant events</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Intellectual & Learning */}
            <div className="mb-12">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-6">🧠 Intellectual & Learning</h3>
                <p className="text-blue-800 mb-6">Perfect for curious minds who enjoy learning and exploring ideas together.</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">🏛️ Museums & Culture</h5>
                      <ul className="space-y-1 text-blue-800 text-sm">
                        <li>• Art museum with audio tour</li>
                        <li>• Science or natural history museum</li>
                        <li>• Historical sites and tours</li>
                        <li>• Planetarium show</li>
                        <li>• Architecture walking tour</li>
                        <li>• Cultural festivals</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">📚 Learning Experiences</h5>
                      <ul className="space-y-1 text-blue-800 text-sm">
                        <li>• Language exchange meetup</li>
                        <li>• Attend a lecture or TED talk</li>
                        <li>• Book club or literary event</li>
                        <li>• Philosophy café discussion</li>
                        <li>• Skill-sharing workshop</li>
                        <li>• Documentary screening</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">🔬 Science & Discovery</h5>
                      <ul className="space-y-1 text-blue-800 text-sm">
                        <li>• Observatory stargazing</li>
                        <li>• Science center experiments</li>
                        <li>• Nature center exploration</li>
                        <li>• Botanical garden tour</li>
                        <li>• Aquarium or zoo visit</li>
                        <li>• Fossil hunting or rockhounding</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">🎲 Games & Puzzles</h5>
                      <ul className="space-y-1 text-blue-800 text-sm">
                        <li>• Escape room challenge</li>
                        <li>• Board game café</li>
                        <li>• Trivia night competition</li>
                        <li>• Puzzle room or mystery game</li>
                        <li>• Chess or strategy games</li>
                        <li>• Scavenger hunt</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Relaxed & Intimate */}
            <div className="mb-12">
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-teal-900 mb-6">🌙 Relaxed & Intimate</h3>
                <p className="text-teal-800 mb-6">Ideal for deeper conversations and creating peaceful, romantic moments together.</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">🌅 Nature & Outdoors</h5>
                      <ul className="space-y-1 text-teal-800 text-sm">
                        <li>• Sunrise or sunset watching</li>
                        <li>• Picnic in a scenic location</li>
                        <li>• Botanical garden stroll</li>
                        <li>• Beach walk and shell collecting</li>
                        <li>• Hammocking in the park</li>
                        <li>• Outdoor meditation session</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">🏠 Cozy Indoor Activities</h5>
                      <ul className="space-y-1 text-teal-800 text-sm">
                        <li>• Home spa day</li>
                        <li>• Movie marathon with themes</li>
                        <li>• Puzzle building together</li>
                        <li>• Reading to each other</li>
                        <li>• Indoor plant care session</li>
                        <li>• Candlelit dinner at home</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">☕ Quiet Exploration</h5>
                      <ul className="space-y-1 text-teal-800 text-sm">
                        <li>• Coffee shop hopping</li>
                        <li>• Bookstore browsing</li>
                        <li>• Antique shopping</li>
                        <li>• Art gallery opening</li>
                        <li>• Library exploration</li>
                        <li>• Quiet café with board games</li>
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-xl p-4">
                      <h5 className="font-semibold text-teal-900 mb-2">💆 Wellness & Relaxation</h5>
                      <ul className="space-y-1 text-teal-800 text-sm">
                        <li>• Couples massage</li>
                        <li>• Yoga class together</li>
                        <li>• Meditation workshop</li>
                        <li>• Hot springs or spa day</li>
                        <li>• Aromatherapy session</li>
                        <li>• Sound bath experience</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Budget-Friendly Options */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">💰 Amazing Dates on Any Budget</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-green-900 mb-4">💵 Free ($0)</h3>
                <ul className="space-y-2 text-green-800 text-sm">
                  <li>• Hiking or nature walks</li>
                  <li>• Free museum days</li>
                  <li>• Beach or lake visits</li>
                  <li>• Stargazing</li>
                  <li>• Free outdoor concerts</li>
                  <li>• Farmers market browsing</li>
                  <li>• Photography walks</li>
                  <li>• Playground adventures</li>
                  <li>• Free community events</li>
                  <li>• Home cooking together</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-4">💳 Budget ($10-30)</h3>
                <ul className="space-y-2 text-blue-800 text-sm">
                  <li>• Mini golf</li>
                  <li>• Coffee shop dates</li>
                  <li>• Matinee movies</li>
                  <li>• Bowling</li>
                  <li>• Food truck meals</li>
                  <li>• Thrift store shopping</li>
                  <li>• Local sports games</li>
                  <li>• Art supply store crafting</li>
                  <li>• Happy hour appetizers</li>
                  <li>• Ice cream and walks</li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-purple-900 mb-4">💎 Splurge ($50+)</h3>
                <ul className="space-y-2 text-purple-800 text-sm">
                  <li>• Wine tasting experiences</li>
                  <li>• Cooking classes</li>
                  <li>• Concert or theater tickets</li>
                  <li>• Spa day</li>
                  <li>• Adventure activities</li>
                  <li>• Fine dining experiences</li>
                  <li>• Weekend getaways</li>
                  <li>• Professional workshops</li>
                  <li>• Unique experiences (hot air balloon)</li>
                  <li>• Couples retreats</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Seasonal Date Ideas */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🌸 Seasonal Date Inspiration</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-pink-900 mb-4">🌸 Spring Dates</h3>
                  <ul className="space-y-1 text-pink-800 text-sm">
                    <li>• Cherry blossom viewing</li>
                    <li>• Outdoor farmers markets</li>
                    <li>• Garden tours and planting</li>
                    <li>• Spring cleaning together</li>
                    <li>• Bike rides through blooming areas</li>
                    <li>• Outdoor yoga or tai chi</li>
                  </ul>
                </div>
                
                <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-orange-900 mb-4">☀️ Summer Dates</h3>
                  <ul className="space-y-1 text-orange-800 text-sm">
                    <li>• Beach days and water sports</li>
                    <li>• Outdoor concerts and festivals</li>
                    <li>• Camping or glamping</li>
                    <li>• Food truck festivals</li>
                    <li>• Rooftop dining</li>
                    <li>• Drive-in movie theaters</li>
                  </ul>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-amber-900 mb-4">🍂 Fall Dates</h3>
                  <ul className="space-y-1 text-amber-800 text-sm">
                    <li>• Apple picking and cider tasting</li>
                    <li>• Pumpkin patches and corn mazes</li>
                    <li>• Hiking for fall foliage</li>
                    <li>• Cozy coffee shop dates</li>
                    <li>• Halloween activities</li>
                    <li>• Harvest festivals</li>
                  </ul>
                </div>
                
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-blue-900 mb-4">❄️ Winter Dates</h3>
                  <ul className="space-y-1 text-blue-800 text-sm">
                    <li>• Ice skating and hot chocolate</li>
                    <li>• Holiday light displays</li>
                    <li>• Cozy indoor activities</li>
                    <li>• Winter sports and skiing</li>
                    <li>• Museum and gallery hopping</li>
                    <li>• New Year planning sessions</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Date Planning Tips */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">📋 Smart Date Planning Tips</h2>
            
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 border border-gray-200 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-gray-900 mb-4">✅ Do This</h4>
                  <div className="space-y-3">
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-green-900 text-sm mb-1">Consider Their Interests</h6>
                      <p className="text-green-800 text-xs">Choose activities that align with what they've mentioned enjoying</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-green-900 text-sm mb-1">Have a Backup Plan</h6>
                      <p className="text-green-800 text-xs">Weather or circumstances can change—be flexible</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-green-900 text-sm mb-1">Start with Lower Stakes</h6>
                      <p className="text-green-800 text-xs">Save elaborate dates for when you know each other better</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-green-900 text-sm mb-1">Allow for Conversation</h6>
                      <p className="text-green-800 text-xs">Choose activities that let you talk and get to know each other</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-4">❌ Avoid This</h4>
                  <div className="space-y-3">
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-red-900 text-sm mb-1">Overly Expensive First Dates</h6>
                      <p className="text-red-800 text-xs">Can create pressure and awkwardness early on</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-red-900 text-sm mb-1">Activities They've Mentioned Disliking</h6>
                      <p className="text-red-800 text-xs">Listen to what they say they don't enjoy</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-red-900 text-sm mb-1">Too Many Activities in One Date</h6>
                      <p className="text-red-800 text-xs">Can feel rushed and overwhelming</p>
                    </div>
                    <div className="bg-white/60 rounded-xl p-3">
                      <h6 className="font-semibold text-red-900 text-sm mb-1">Activities That Prevent Talking</h6>
                      <p className="text-red-800 text-xs">Movies or loud concerts aren't great for getting to know someone</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Assessment CTA */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-8 mb-16">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mr-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-purple-900 mb-3">🧬 Find Your Perfect Date Style</h3>
                <p className="text-purple-800 text-lg mb-6">
                  Our Dating DNA assessment reveals your ideal date preferences and suggests activities that align with your personality and relationship goals.
                </p>
                <Link
                  to="/assessment"
                  className="bg-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-purple-700 transition-colors inline-block"
                >
                  Discover Your Date Style
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      <div className="bg-gradient-to-br from-gray-50 to-purple-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Create Unforgettable Connections</h2>
            <p className="text-xl text-gray-600">Turn every date into a meaningful experience</p>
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

export default CreativeDateIdeas;