import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSinglesPaymentSession, getCouplesPaymentSession } from '../utils/auth';

const PaymentSuccess: React.FC = () => {
  const [paymentInfo, setPaymentInfo] = useState<{
    type: 'singles' | 'couples' | null;
    orderReference?: string;
    timestamp?: number;
  }>({ type: null });

  useEffect(() => {
    // Check which payment was successful
    const singlesSession = getSinglesPaymentSession();
    const couplesSession = getCouplesPaymentSession();

    if (couplesSession.isVerified) {
      setPaymentInfo({
        type: 'couples',
        orderReference: couplesSession.orderReference,
        timestamp: couplesSession.timestamp
      });
    } else if (singlesSession.isVerified) {
      setPaymentInfo({
        type: 'singles',
        orderReference: singlesSession.orderReference,
        timestamp: singlesSession.timestamp
      });
    }
  }, []);

  if (!paymentInfo.type) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No Payment Found</h2>
          <p className="text-gray-600 mb-6">
            We couldn't find any recent payment information. Please try purchasing again or contact support.
          </p>
          <Link
            to="/"
            className="inline-block py-3 px-6 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const assessmentUrl = paymentInfo.type === 'couples' 
    ? '/assessment?type=couples' 
    : '/assessment';

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Payment Successful!
          </h1>
          <p className="text-lg text-gray-600">
            Thank you for your purchase. Your {paymentInfo.type} assessment is now ready.
          </p>
        </div>

        {/* Payment Details */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Purchase Details</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Assessment Type:</span>
              <span className="font-semibold capitalize">{paymentInfo.type} Assessment</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Price:</span>
              <span className="font-semibold">
                {paymentInfo.type === 'couples' ? '$197' : '$97'}
              </span>
            </div>
            {paymentInfo.orderReference && (
              <div className="flex justify-between">
                <span className="text-gray-600">Order Reference:</span>
                <span className="font-mono text-sm">{paymentInfo.orderReference}</span>
              </div>
            )}
            {paymentInfo.timestamp && (
              <div className="flex justify-between">
                <span className="text-gray-600">Purchase Date:</span>
                <span className="text-sm">
                  {new Date(paymentInfo.timestamp).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* What's Next */}
        <div className="bg-blue-50 rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">What's Next?</h2>
          <div className="space-y-3">
            {paymentInfo.type === 'couples' ? (
              <>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">1</div>
                  <div>
                    <p className="font-semibold">Start Your Couples Assessment</p>
                    <p className="text-sm text-gray-600">Both partners will complete the full 32-question assessment</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">2</div>
                  <div>
                    <p className="font-semibold">Get Individual & Joint Results</p>
                    <p className="text-sm text-gray-600">Receive comprehensive profiles for each partner plus relationship insights</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">3</div>
                  <div>
                    <p className="font-semibold">Download Your PDF Reports</p>
                    <p className="text-sm text-gray-600">Get detailed reports for both partners and your relationship</p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">1</div>
                  <div>
                    <p className="font-semibold">Complete Your Assessment</p>
                    <p className="text-sm text-gray-600">Answer 32 questions to discover your Dating DNA type</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">2</div>
                  <div>
                    <p className="font-semibold">Get Your Personalized Results</p>
                    <p className="text-sm text-gray-600">Receive your complete profile with strengths, growth areas, and action plan</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5">3</div>
                  <div>
                    <p className="font-semibold">Download Your PDF Report</p>
                    <p className="text-sm text-gray-600">Get your comprehensive Dating DNA report to keep and reference</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <Link
            to={assessmentUrl}
            className="flex-1 py-4 px-6 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
          >
            Start Your Assessment
          </Link>
          <Link
            to="/"
            className="py-4 px-6 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Back to Home
          </Link>
        </div>

        {/* Support Info */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-500">
            Need help? Contact our support team or check your email for receipt and access details.
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Your access is valid for 24 hours from purchase time for security.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;