import { useState, useEffect } from 'react';

interface FastSpringPaymentProps {
  productPath: string;
  productName: string;
  price: string;
  onPaymentSuccess?: (orderReference: string) => void;
  onPaymentCancel?: () => void;
  storefront: string;
}

// Extend the global window object to include fastspring
declare global {
  interface Window {
    fastspring?: {
      builder: {
        add: (productPath: string) => void;
        checkout: () => void;
        reset: () => void;
        clean: () => void;
        tag: (tags: Record<string, string>) => void;
      };
    };
  }
}

const FastSpringPayment: React.FC<FastSpringPaymentProps> = ({
  productPath,
  productName,
  price,
  onPaymentSuccess,
  onPaymentCancel,
  storefront
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    // Check if FastSpring script is already loaded
    if (window.fastspring) {
      setScriptLoaded(true);
      return;
    }

    // Load FastSpring Store Builder Library script
    const script = document.createElement('script');
    script.id = 'fsc-api';
    script.src = 'https://sbl.onfastspring.com/sbl/1.0.3/fastspring-builder.min.js';
    script.type = 'text/javascript';
    script.setAttribute('data-storefront', storefront);
    script.setAttribute('data-popup-closed', 'onFastSpringPopupClosed');
    
    // Define global callback for popup events
    (window as any).onFastSpringPopupClosed = (orderReference: string | null) => {
      if (orderReference) {
        onPaymentSuccess?.(orderReference);
      } else {
        onPaymentCancel?.();
      }
      setIsLoading(false);
    };

    script.onload = () => {
      setScriptLoaded(true);
    };

    script.onerror = () => {
      console.error('Failed to load FastSpring script');
      setIsLoading(false);
    };

    document.head.appendChild(script);

    return () => {
      // Cleanup: remove script and global callback
      const existingScript = document.getElementById('fsc-api');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
      delete (window as any).onFastSpringPopupClosed;
    };
  }, [storefront, onPaymentSuccess, onPaymentCancel]);

  const handlePurchase = () => {
    if (!window.fastspring || !scriptLoaded) {
      console.error('FastSpring not loaded');
      return;
    }

    setIsLoading(true);
    
    try {
      // Reset any existing cart
      window.fastspring.builder.reset();
      
      // Add the product to cart
      window.fastspring.builder.add(productPath);
      
      // Add custom tags for tracking
      window.fastspring.builder.tag({
        'source': 'dating-dna-assessment',
        'product_type': productName.toLowerCase().replace(/\s+/g, '_')
      });
      
      // Launch checkout
      window.fastspring.builder.checkout();
    } catch (error) {
      console.error('Error launching FastSpring checkout:', error);
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {productName}
        </h3>
        <div className="text-3xl font-bold text-blue-600 mb-4">
          {price}
        </div>
        <p className="text-gray-600 mb-6">
          Secure payment processed by FastSpring
        </p>
        
        <button
          onClick={handlePurchase}
          disabled={!scriptLoaded || isLoading}
          className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-colors ${
            !scriptLoaded || isLoading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
          }`}
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Processing...
            </div>
          ) : !scriptLoaded ? (
            'Loading Payment System...'
          ) : (
            `Purchase ${productName}`
          )}
        </button>
        
        <div className="mt-4 text-xs text-gray-500">
          <p>✓ Secure 256-bit SSL encryption</p>
          <p>✓ Multiple payment methods accepted</p>
          <p>✓ Instant access after payment</p>
        </div>
      </div>
    </div>
  );
};

export default FastSpringPayment;