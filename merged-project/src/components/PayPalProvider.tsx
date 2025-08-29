import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import React from "react";

// HOIST a stable options object (don't create inline)
const PAYPAL_OPTIONS = {
  clientId: process.env.REACT_APP_PAYPAL_CLIENT_ID!, // set in .env for React
  currency: "USD" as const,
  intent: "capture" as const,
  components: "buttons" as const,
  environment: 'production' as const, // ABSOLUTELY FORCE production mode
  // Force fresh load to prevent cached sandbox settings
  'data-sdk-integration-source': 'react-paypal-js',
  'data-cache-bust': Date.now().toString(),
};

// Debug logging to ensure production mode
console.log('🔧 PayPalProvider - Environment:', PAYPAL_OPTIONS.environment);
console.log('🔧 PayPalProvider - Client ID:', PAYPAL_OPTIONS.clientId ? '✓ Set' : '✗ Missing');
console.log('🔧 PayPalProvider - Force Production Mode: ACTIVE');
console.log('🔧 PayPalProvider - Cache Bust:', PAYPAL_OPTIONS['data-cache-bust']);

export default function PayPalProvider({ children }: { children: React.ReactNode }) {
  if (!PAYPAL_OPTIONS.clientId) {
    throw new Error("Missing REACT_APP_PAYPAL_CLIENT_ID - check your .env file");
  }
  
  // Triple-check environment is production
  if (PAYPAL_OPTIONS.environment !== 'production') {
    console.error('❌ CRITICAL: PayPal environment is NOT production! Current:', PAYPAL_OPTIONS.environment);
    throw new Error(`PayPal environment must be 'production', got: ${PAYPAL_OPTIONS.environment}`);
  }
  
  console.log('✅ PayPalProvider: Production mode confirmed, rendering PayPalScriptProvider');
  
  return <PayPalScriptProvider options={PAYPAL_OPTIONS}>{children}</PayPalScriptProvider>;
}
