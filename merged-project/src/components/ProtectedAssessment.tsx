import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import DatingDNAAssessment from './DatingDNAAssessment';
import { hasAccessToAssessment, getUserAccessLevel } from '../utils/auth';

const ProtectedAssessment: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const assessmentType = searchParams.get('type') === 'couples' ? 'couples' : 'singles';
  const userAccess = getUserAccessLevel();

  useEffect(() => {
    // Check if user has access to the requested assessment type
    const hasAccess = hasAccessToAssessment(assessmentType);
    setIsAuthorized(hasAccess);
    setIsLoading(false);
  }, [assessmentType]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Verifying access...</p>
        </div>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Access Required
          </h2>
          
          <p className="text-gray-600 mb-6">
            {assessmentType === 'couples' 
              ? 'You need to purchase the Couples Assessment to access this content.'
              : 'You need to purchase the Singles Assessment to access this content.'
            }
          </p>
          
          <div className="space-y-3">
            <p className="text-sm text-gray-500">
              Current access level: <span className="font-semibold capitalize">{userAccess}</span>
            </p>
            
            {userAccess === 'singles' && assessmentType === 'couples' && (
              <p className="text-sm text-blue-600 bg-blue-50 p-3 rounded-lg">
                You have Singles access. Upgrade to Couples to access this assessment.
              </p>
            )}
          </div>
          
          <div className="flex space-x-3 mt-6">
            <Link
              to="/"
              className="flex-1 py-2 px-4 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Back to Home
            </Link>
            <Link
              to="/"
              className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Purchase Access
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // User is authorized, show the assessment
  return (
    <div>
      {/* Assessment Type Indicator */}
      <div className="bg-blue-50 border-b border-blue-200 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-blue-800">
                {assessmentType === 'couples' ? 'Couples Assessment' : 'Singles Assessment'} - Access Verified
              </span>
            </div>
            <div className="text-xs text-blue-600">
              Access Level: <span className="font-semibold capitalize">{userAccess}</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* The actual assessment component */}
      <DatingDNAAssessment assessmentType={assessmentType} />
    </div>
  );
};

export default ProtectedAssessment;