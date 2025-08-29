import React from 'react';
import { Link } from 'react-router-dom';

function RelationshipGoals() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Setting Relationship Goals
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Define what you want and create a roadmap for your relationship journey
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            <h2>Why Goals Matter</h2>
            <p>Clear relationship goals help you make better decisions and stay aligned with your values.</p>
            
            <h3>Types of Relationship Goals</h3>
            <ul>
              <li>Short-term: Next 3-6 months</li>
              <li>Medium-term: 6 months to 2 years</li>
              <li>Long-term: 2+ years</li>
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

export default RelationshipGoals;
