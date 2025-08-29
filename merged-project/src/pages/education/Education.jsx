import React from 'react';
import { Link } from 'react-router-dom';

function Education() {
  const educationTopics = [
    {
      title: "Healing From Past",
      description: "Overcome past relationship trauma and build emotional resilience",
      icon: "🔄",
      path: "/education/healing-from-past",
      color: "bg-red-500"
    },
    {
      title: "Communication Skills",
      description: "Master effective communication in relationships",
      icon: "💬",
      path: "/education/communication-skills",
      color: "bg-blue-500"
    },
    {
      title: "Building Trust",
      description: "Learn how to build and maintain trust in relationships",
      icon: "🤝",
      path: "/education/building-trust",
      color: "bg-green-500"
    },
    {
      title: "Conflict Resolution",
      description: "Navigate disagreements and conflicts constructively",
      icon: "⚖️",
      path: "/education/conflict-resolution",
      color: "bg-yellow-500"
    },
    {
      title: "Emotional Intelligence",
      description: "Develop emotional awareness and regulation skills",
      icon: "🧠",
      path: "/education/emotional-intelligence",
      color: "bg-purple-500"
    },
    {
      title: "Self Love",
      description: "Build self-esteem and practice self-care",
      icon: "💖",
      path: "/education/self-love",
      color: "bg-pink-500"
    },
    {
      title: "Dating Tips",
      description: "Practical advice for modern dating",
      icon: "💕",
      path: "/education/dating-tips",
      color: "bg-indigo-500"
    },
    {
      title: "Relationship Goals",
      description: "Set and achieve relationship milestones",
      icon: "🎯",
      path: "/education/relationship-goals",
      color: "bg-orange-500"
    },
    {
      title: "Setting Boundaries",
      description: "Learn to set healthy boundaries in relationships",
      icon: "🛡️",
      path: "/education/setting-boundaries",
      color: "bg-teal-500"
    },
    {
      title: "Building Confidence",
      description: "Develop self-confidence for better relationships",
      icon: "💪",
      path: "/education/building-confidence",
      color: "bg-cyan-500"
    },
    {
      title: "Creative Date Ideas",
      description: "Unique and memorable date suggestions",
      icon: "🎨",
      path: "/education/creative-date-ideas",
      color: "bg-pink-600"
    },
    {
      title: "Conversation Starters",
      description: "Great ways to start meaningful conversations",
      icon: "💭",
      path: "/education/conversation-starters",
      color: "bg-blue-600"
    },
    {
      title: "Dating App Profile",
      description: "Create an attractive online dating profile",
      icon: "📱",
      path: "/education/dating-app-profile",
      color: "bg-green-600"
    },
    {
      title: "First Date Success",
      description: "Tips for making great first impressions",
      icon: "☕",
      path: "/education/first-date-success",
      color: "bg-purple-600"
    },
    {
      title: "Long Distance Tips",
      description: "Maintain strong connections across distance",
      icon: "🌍",
      path: "/education/long-distance-tips",
      color: "bg-orange-600"
    },
    {
      title: "Red Flags & Green Flags",
      description: "Identify warning signs and positive indicators",
      icon: "🚦",
      path: "/education/red-flags-green-flags",
      color: "bg-red-600"
    },
    {
      title: "Relationship Checklist",
      description: "Essential factors for healthy relationships",
      icon: "✅",
      path: "/education/relationship-checklist",
      color: "bg-indigo-600"
    },
    {
      title: "Relationships That Thrive",
      description: "Build lasting, fulfilling relationships",
      icon: "🌱",
      path: "/education/relationships-thrive",
      color: "bg-teal-600"
    },
    {
      title: "Neurochemistry of Love",
      description: "Understand the science behind attraction",
      icon: "🧬",
      path: "/education/neurochemistry-of-love",
      color: "bg-purple-700"
    },
    {
      title: "Attachment Theory",
      description: "Learn about different attachment styles",
      icon: "🔗",
      path: "/education/attachment-theory",
      color: "bg-blue-700"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Dating & Relationship Education
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Master the skills and knowledge you need for successful relationships
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">
              📚
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Your Relationship Learning Journey
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Whether you're single, dating, or in a relationship, our comprehensive 
              education resources will help you build stronger connections and avoid 
              common pitfalls.
            </p>
          </div>
        </div>

        {/* Education Topics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {educationTopics.map((topic, index) => (
            <Link
              key={index}
              to={topic.path}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all transform hover:scale-105 border-l-4 border-transparent hover:border-purple-500"
            >
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 ${topic.color} text-white rounded-lg flex items-center justify-center text-xl font-bold flex-shrink-0`}>
                  {topic.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {topic.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {topic.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-lg p-8 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Transform Your Relationships?
          </h3>
          <p className="text-xl mb-6 text-purple-100 max-w-2xl mx-auto">
            Start with our Dating DNA assessment to understand your unique patterns, 
            then dive into our education resources to build the skills you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/singlesassessment"
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Take Singles Assessment
            </Link>
            <Link
              to="/couplesassessment"
              className="bg-white text-pink-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Take Couples Assessment
            </Link>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link
            to="/"
            className="bg-gray-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-700 transition-all"
          >
            Back to Home
          </Link>
          <Link
            to="/sdk-integration"
            className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-600 hover:text-white transition-all"
          >
            View SDK Integration
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Education;
