import { useState } from 'react';
import FastSpringPayment from './FastSpringPayment';

interface CouplesPaymentGateProps {
  onPaymentSuccess: () => void;
  onCancel: () => void;
}

const CouplesPaymentGate: React.FC<CouplesPaymentGateProps> = ({
  onPaymentSuccess,
  onCancel
}) => {
  const [showPayment, setShowPayment] = useState(false);

  // FastSpring configuration for Couples Assessment
  const FASTSPRING_CONFIG = {
    storefront: 'your-store.onfastspring.com/popup-checkout', // Replace with your actual storefront URL
    productPath: 'couples-assessment', // Replace with your actual product path
    productName: 'Full Couples Assessment',
    price: '$197'
  };

  const handlePaymentSuccess = (orderReference: string) => {
    // Store payment info in localStorage for session management
    localStorage.setItem('couples_payment_verified', 'true');
    localStorage.setItem('couples_order_reference', orderReference);
    localStorage.setItem('couples_payment_timestamp', Date.now().toString());
    
    onPaymentSuccess();
  };

  const handlePaymentCancel = () => {
    setShowPayment(false);
  };

  if (showPayment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-6">
            <button
              onClick={() => setShowPayment(false)}
              className="text-gray-600 hover:text-gray-800 mb-4 inline-flex items-center"
            >
              ← Back to Assessment Info
            </button>
          </div>
          
          <FastSpringPayment
            productPath={FASTSPRING_CONFIG.productPath}
            productName={FASTSPRING_CONFIG.productName}
            price={FASTSPRING_CONFIG.price}
            storefront={FASTSPRING_CONFIG.storefront}
            onPaymentSuccess={handlePaymentSuccess}
            onPaymentCancel={handlePaymentCancel}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Full Couples Assessment
          </h1>
          <div className="text-4xl font-bold text-blue-600 mb-6">
            $197
          </div>
          <div className="text-lg text-gray-600 mb-6">
            For both partners • Individual + relationship analysis
          </div>
        </div>

        <div className="space-y-6 mb-8">
          <div className="bg-blue-50 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              What You'll Get:
            </h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Complete assessment for both partners (64 questions total)
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Individual personality profiles for each partner
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Relationship compatibility analysis
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Communication style matching insights
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Conflict resolution strategies
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Comprehensive couples PDF report
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Personalized relationship growth recommendations
              </li>
            </ul>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Couples Analysis Includes:
            </h3>
            <div className="grid grid-cols-1 gap-2 text-sm text-gray-600">
              <div>• Individual Dating DNA profiles for both partners</div>
              <div>• Compatibility scores across all 8 dimensions</div>
              <div>• Attachment style interaction analysis</div>
              <div>• Communication pattern insights</div>
              <div>• Conflict resolution style matching</div>
              <div>• Shared values and goals alignment</div>
              <div>• Growth opportunities for the relationship</div>
              <div>• Personalized action steps for both partners</div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <span className="text-green-600 text-lg mr-2">💡</span>
              <div>
                <p className="text-green-800 font-semibold">Best Value!</p>
                <p className="text-green-700 text-sm">Save $97 compared to two individual assessments</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex space-x-4">
          <button
            onClick={onCancel}
            className="flex-1 py-3 px-6 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Maybe Later
          </button>
          <button
            onClick={() => setShowPayment(true)}
            className="flex-1 py-3 px-6 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Get Couples Assessment
          </button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Secure payment • 30-day money-back guarantee • Both partners get access</p>
        </div>
      </div>
    </div>
  );
};

export default CouplesPaymentGate;