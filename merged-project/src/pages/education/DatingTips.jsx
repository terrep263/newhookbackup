import React from 'react';
import { Link } from 'react-router-dom';

function DatingTips() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Modern Dating Tips
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Navigate the complex world of modern dating with confidence
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            <h2>Essential Dating Strategies</h2>
            <p>Success in dating requires both self-awareness and practical skills.</p>
            
            <h3>Key Tips</h3>
            <ul>
              <li>Be authentic and genuine</li>
              <li>Listen more than you talk</li>
              <li>Set healthy boundaries</li>
              <li>Take things at your own pace</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/education" className="bg-gray-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-700 transition-all">
            Back to Education
          </Link>
          <Link to="/singlesassessment" className="bg-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-700 transition-all">
            Take Assessment
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DatingTips;
