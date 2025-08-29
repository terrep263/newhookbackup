import { useParams, Link } from 'react-router-dom';

function DayPage({ trialStatus }) {
  const { n } = useParams();
  const dayNumber = parseInt(n);
  
  // Sample daily content - in a real app, this would come from an API or database
  const dailyContent = {
    1: {
      title: "Understanding Your Attachment Style",
      content: "Today we'll explore how your early relationships shape your current dating patterns.",
      exercises: ["Reflection Journal", "Pattern Recognition", "Mindfulness Practice"],
      tips: ["Notice your reactions to intimacy", "Identify your triggers", "Practice self-compassion"]
    },
    2: {
      title: "Breaking Negative Dating Cycles",
      content: "Learn to recognize and break free from patterns that keep you stuck in unsatisfying relationships.",
      exercises: ["Cycle Analysis", "Boundary Setting", "Communication Practice"],
      tips: ["Document your dating patterns", "Set clear boundaries", "Practice honest communication"]
    },
    3: {
      title: "Building Self-Worth & Confidence",
      content: "Develop the foundation of self-love that attracts healthy relationships.",
      exercises: ["Self-Affirmation", "Strengths Inventory", "Confidence Building"],
      tips: ["Practice daily affirmations", "List your strengths", "Step out of your comfort zone"]
    },
    4: {
      title: "Communication & Emotional Intelligence",
      content: "Master the skills of emotional communication and conflict resolution.",
      exercises: ["Active Listening", "Emotion Labeling", "Conflict Resolution"],
      tips: ["Listen without interrupting", "Name your emotions", "Use 'I' statements"]
    },
    5: {
      title: "Setting Healthy Boundaries",
      content: "Learn to protect your emotional well-being while maintaining connection.",
      exercises: ["Boundary Mapping", "Assertiveness Training", "Self-Care Planning"],
      tips: ["Know your limits", "Practice saying no", "Prioritize self-care"]
    },
    6: {
      title: "Creating Your Relationship Vision",
      content: "Define what you truly want in a relationship and partner.",
      exercises: ["Vision Board", "Values Clarification", "Goal Setting"],
      tips: ["Be specific about your desires", "Align with your values", "Set realistic expectations"]
    },
    7: {
      title: "Taking Action & Moving Forward",
      content: "Put your insights into practice and create lasting change.",
      exercises: ["Action Planning", "Commitment Making", "Progress Tracking"],
      tips: ["Start small", "Be consistent", "Celebrate progress"]
    }
  };

  const currentDay = dailyContent[dayNumber] || dailyContent[1];
  const canAccess = trialStatus.isTrial && !trialStatus.ended && trialStatus.day >= (dayNumber - 1);

  if (!canAccess) {
    return (
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8">
          <h1 className="text-4xl font-bold text-red-700 mb-4">🔒 Access Restricted</h1>
          <p className="text-xl text-gray-600 mb-6">
            You need to complete day {dayNumber - 1} before accessing day {dayNumber}
          </p>
          <Link
            to="/trial"
            className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Back to Trial Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-4">
          Day {dayNumber} of 7
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{currentDay.title}</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">{currentDay.content}</p>
      </div>

      {/* Progress Indicator */}
      <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-purple-200 mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-semibold text-gray-700">Your Progress</span>
          <span className="text-purple-600 font-bold">{Math.round((dayNumber / 7) * 100)}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${(dayNumber / 7) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Exercises */}
        <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-green-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="mr-2">📝</span> Today's Exercises
          </h2>
          <ul className="space-y-3">
            {currentDay.exercises.map((exercise, index) => (
              <li key={index} className="flex items-center">
                <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  {index + 1}
                </span>
                <span className="text-gray-700">{exercise}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tips */}
        <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-blue-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="mr-2">💡</span> Pro Tips
          </h2>
          <ul className="space-y-3">
            {currentDay.tips.map((tip, index) => (
              <li key={index} className="flex items-start">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                  💎
                </span>
                <span className="text-gray-700">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="text-center space-y-4">
        <button className="bg-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors text-lg mr-4">
          Mark as Complete
        </button>
        
        {dayNumber < 7 && (
          <Link
            to={`/day/${dayNumber + 1}`}
            className="inline-block bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-pink-700 transition-colors text-lg"
          >
            Next Day →
          </Link>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-12 flex justify-between items-center">
        {dayNumber > 1 && (
          <Link
            to={`/day/${dayNumber - 1}`}
            className="text-purple-600 hover:text-purple-700 font-semibold"
          >
            ← Previous Day
          </Link>
        )}
        
        <Link
          to="/trial"
          className="text-gray-600 hover:text-gray-700 font-semibold"
        >
          Back to Trial Dashboard
        </Link>
        
        {dayNumber === 7 && (
          <Link
            to="/subscribe"
            className="text-pink-600 hover:text-pink-700 font-semibold"
          >
            Subscribe to Continue →
          </Link>
        )}
      </div>
    </div>
  );
}

export default DayPage;
