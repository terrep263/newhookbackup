// React import removed - using JSX Transform
import { Link } from 'react-router-dom';

function Education() {
  const educationTopics = [
    {
      title: "Healing From Past",
      description: "Overcome past relationship trauma and build emotional resilience",
      icon: "🔄",
      path: "/education/healing-from-past",
      gradient: "from-red-500 to-pink-500"
    },
    {
      title: "Communication Skills",
      description: "Master effective communication in relationships",
      icon: "💬",
      path: "/education/communication-skills",
      gradient: "from-blue-500 to-indigo-500"
    },
    {
      title: "Building Trust",
      description: "Learn how to build and maintain trust in relationships",
      icon: "🤝",
      path: "/education/building-trust",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "Conflict Resolution",
      description: "Navigate disagreements and conflicts constructively",
      icon: "⚖️",
      path: "/education/conflict-resolution",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      title: "Emotional Intelligence",
      description: "Develop emotional awareness and regulation skills",
      icon: "🧠",
      path: "/education/emotional-intelligence",
      gradient: "from-purple-500 to-violet-500"
    },
    {
      title: "Self Love",
      description: "Build self-esteem and practice self-care",
      icon: "💖",
      path: "/education/self-love",
      gradient: "from-pink-500 to-rose-500"
    },
    {
      title: "Dating Tips",
      description: "Practical advice for modern dating",
      icon: "💕",
      path: "/education/dating-tips",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      title: "Relationship Goals",
      description: "Set and achieve relationship milestones",
      icon: "🎯",
      path: "/education/relationship-goals",
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Setting Boundaries",
      description: "Learn to set healthy boundaries in relationships",
      icon: "🛡️",
      path: "/education/setting-boundaries",
      gradient: "from-teal-500 to-cyan-500"
    },
    {
      title: "Building Confidence",
      description: "Develop self-confidence for better relationships",
      icon: "💪",
      path: "/education/building-confidence",
      gradient: "from-cyan-500 to-blue-500"
    },
    {
      title: "Creative Date Ideas",
      description: "Unique and memorable date suggestions",
      icon: "🎨",
      path: "/education/creative-date-ideas",
      gradient: "from-pink-600 to-fuchsia-600"
    },
    {
      title: "Conversation Starters",
      description: "Great ways to start meaningful conversations",
      icon: "💭",
      path: "/education/conversation-starters",
      gradient: "from-blue-600 to-indigo-600"
    },
    {
      title: "Dating App Profile",
      description: "Create an attractive online dating profile",
      icon: "📱",
      path: "/education/dating-app-profile",
      gradient: "from-green-600 to-teal-600"
    },
    {
      title: "First Date Success",
      description: "Tips for making great first impressions",
      icon: "☕",
      path: "/education/first-date-success",
      gradient: "from-purple-600 to-pink-600"
    },
    {
      title: "Long Distance Tips",
      description: "Maintain strong connections across distance",
      icon: "🌍",
      path: "/education/long-distance-tips",
      gradient: "from-orange-600 to-yellow-600"
    },
    {
      title: "Red Flags & Green Flags",
      description: "Identify warning signs and positive indicators",
      icon: "🚦",
      path: "/education/red-flags-green-flags",
      gradient: "from-red-600 to-orange-600"
    },
    {
      title: "Relationship Checklist",
      description: "Essential factors for healthy relationships",
      icon: "✅",
      path: "/education/relationship-checklist",
      gradient: "from-indigo-600 to-purple-600"
    },
    {
      title: "Relationships That Thrive",
      description: "Build lasting, fulfilling relationships",
      icon: "🌱",
      path: "/education/relationships-thrive",
      gradient: "from-teal-600 to-green-600"
    },
    {
      title: "Neurochemistry of Love",
      description: "Understand the science behind attraction",
      icon: "🧬",
      path: "/education/neurochemistry-of-love",
      gradient: "from-purple-700 to-indigo-700"
    },
    {
      title: "Attachment Theory",
      description: "Learn about different attachment styles",
      icon: "🔗",
      path: "/education/1",
      gradient: "from-blue-700 to-purple-700"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with gradient background matching home page */}
      <section className="min-h-screen flex items-center relative overflow-hidden">
        {/* Gradient Background matching home page */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/40 via-pink-600/40 to-fuchsia-800/40" />
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-pink-300/20 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-yellow-300/20 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center text-white z-10">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Master Your<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
                Relationship Skills
              </span>
            </h1>
            <p className="text-xl sm:text-2xl mb-6 text-purple-100 max-w-2xl mx-auto">
              Evidence-based insights, practical tips, and expert guidance to transform your dating life and build lasting relationships.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button 
                onClick={() => window.location.href = '/assessment'} 
                className="bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg" 
              >
                Take Your Assessment
              </button>
              <button 
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                className="bg-white/20 border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/30 transition-all transform hover:scale-105" 
              >
                Explore Resources
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
              📚
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Your Relationship Learning Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Whether you're single, dating, or in a relationship, our comprehensive 
              education resources will help you build stronger connections and avoid 
              common pitfalls.
            </p>
          </div>
        </div>
      </section>

      {/* Education Topics Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
            Essential Relationship Skills
          </h2>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-16">
            Master the fundamental skills that create lasting, fulfilling relationships.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {educationTopics.map((topic, index) => (
              <Link
                key={index}
                to={topic.path}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 hover:-translate-y-2 overflow-hidden block"
              >
                <div className={`h-2 bg-gradient-to-r ${topic.gradient}`}></div>
                <div className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${topic.gradient} text-white rounded-xl flex items-center justify-center text-xl font-bold flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      {topic.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                        {topic.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {topic.description}
                      </p>
                      <div className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors flex items-center text-sm">
                        Read Article
                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section matching home page style */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-purple-800 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to Transform Your Relationships?
            </h3>
            <p className="text-xl mb-8 text-purple-100 max-w-3xl mx-auto leading-relaxed">
              Start with our Dating DNA assessment to understand your unique patterns, 
              then dive into our education resources to build the skills you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => window.location.href = '/assessment'}
                className="bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
              >
                Take Singles Assessment
              </button>
              <button
                onClick={() => window.location.href = '/assessment?type=couples'}
                className="bg-white/20 border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/30 transition-all transform hover:scale-105"
              >
                Take Couples Assessment
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="bg-gray-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-700 transition-all text-center"
            >
              Back to Home
            </Link>
            <button
              onClick={() => window.location.href = '/assessment'}
              className="border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-indigo-600 hover:text-white transition-all"
            >
              Start Your Assessment
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Education;