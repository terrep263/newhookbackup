import React from 'react';
import { Link } from 'react-router-dom';

function SelfLove() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Self Love & Self Care
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Build a strong foundation of self-worth and emotional well-being
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            <h2>Why Self-Love Matters</h2>
            <p>You can't pour from an empty cup. Self-love is essential for healthy relationships.</p>
            
            <h3>Self-Care Practices</h3>
            <ul>
              <li>Daily affirmations</li>
              <li>Boundary setting</li>
              <li>Emotional processing</li>
              <li>Physical well-being</li>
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

export default SelfLove;
