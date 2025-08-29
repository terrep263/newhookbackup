import React from 'react';
import { Link } from 'react-router-dom';

function BuildingTrust() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Building Trust in Relationships
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Learn how to create and maintain the foundation of any strong relationship
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            <h2>Why Trust Matters</h2>
            <p>Trust is the cornerstone of any healthy relationship. Without it, even the strongest connections can crumble.</p>
            
            <h3>Key Principles of Building Trust</h3>
            <ul>
              <li>Consistency in words and actions</li>
              <li>Open and honest communication</li>
              <li>Reliability and follow-through</li>
              <li>Vulnerability and authenticity</li>
            </ul>
            
            <h3>Practical Steps</h3>
            <ol>
              <li>Keep your promises</li>
              <li>Be transparent about your feelings</li>
              <li>Show up when you say you will</li>
              <li>Admit when you're wrong</li>
            </ol>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/education"
            className="bg-gray-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-700 transition-all"
          >
            Back to Education
          </Link>
          <Link
            to="/singlesassessment"
            className="bg-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-700 transition-all"
          >
            Take Assessment
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BuildingTrust;
