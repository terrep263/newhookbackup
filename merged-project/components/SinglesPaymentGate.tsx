import { useState } from 'react';
import FastSpringPayment from './FastSpringPayment';

interface SinglesPaymentGateProps {
  onPaymentSuccess: () => void;
  onCancel: () => void;
}

const SinglesPaymentGate: React.FC<SinglesPaymentGateProps> = ({
  onPaymentSuccess,
  onCancel
}) => {
  const [showPayment, setShowPayment] = useState(false);

  // FastSpring configuration for Singles Assessment
  const FASTSPRING_CONFIG = {
    storefront: 'your-store.onfastspring.com/popup-checkout', // Replace with your actual storefront URL
    productPath: 'singles-assessment', // Replace with your actual product path
    productName: 'Full Singles Assessment',
    price: '$97'
  };

  const handlePaymentSuccess = (orderReference: string) => {
    // Store payment info in localStorage for session management
    localStorage.setItem('singles_payment_verified', 'true');
    localStorage.setItem('singles_order_reference', orderReference);
    localStorage.setItem('singles_payment_timestamp', Date.now().toString());
    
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
            Full Singles Assessment
          </h1>
          <div className="text-4xl font-bold text-blue-600 mb-6">
            $97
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
                Complete 32-question Dating DNA Assessment
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Detailed personality analysis across 8 dimensions
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Personalized relationship approach recommendations
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Comprehensive PDF report with insights
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                Instant access - no waiting
              </li>
            </ul>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Assessment Dimensions:
            </h3>
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
              <div>• Emotional Stability</div>
              <div>• Extraversion</div>
              <div>• Openness</div>
              <div>• Agreeableness</div>
              <div>• Conscientiousness</div>
              <div>• Attachment Style</div>
              <div>• Communication Style</div>
              <div>• Relationship Values</div>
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
            Get Full Assessment
          </button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Secure payment • 30-day money-back guarantee</p>
        </div>
      </div>
    </div>
  );
};

export default SinglesPaymentGate;