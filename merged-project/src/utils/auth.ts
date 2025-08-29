// Simple authentication and session management for payment verification

export interface PaymentSession {
  isVerified: boolean;
  orderReference?: string;
  timestamp?: number;
  assessmentType: 'singles' | 'couples' | 'free';
}

// Check if payment is verified for Singles Assessment
export const isSinglesPaymentVerified = (): boolean => {
  const verified = localStorage.getItem('singles_payment_verified');
  const timestamp = localStorage.getItem('singles_payment_timestamp');
  
  if (!verified || verified !== 'true') {
    return false;
  }
  
  // Optional: Check if payment is within valid timeframe (e.g., 24 hours)
  if (timestamp) {
    const paymentTime = parseInt(timestamp);
    const now = Date.now();
    const twentyFourHours = 24 * 60 * 60 * 1000;
    
    // Payment expires after 24 hours for security
    if (now - paymentTime > twentyFourHours) {
      clearSinglesPayment();
      return false;
    }
  }
  
  return true;
};

// Check if payment is verified for Couples Assessment
export const isCouplesPaymentVerified = (): boolean => {
  const verified = localStorage.getItem('couples_payment_verified');
  const timestamp = localStorage.getItem('couples_payment_timestamp');
  
  if (!verified || verified !== 'true') {
    return false;
  }
  
  // Optional: Check if payment is within valid timeframe (e.g., 24 hours)
  if (timestamp) {
    const paymentTime = parseInt(timestamp);
    const now = Date.now();
    const twentyFourHours = 24 * 60 * 60 * 1000;
    
    // Payment expires after 24 hours for security
    if (now - paymentTime > twentyFourHours) {
      clearCouplesPayment();
      return false;
    }
  }
  
  return true;
};

// Get Singles payment session info
export const getSinglesPaymentSession = (): PaymentSession => {
  const isVerified = isSinglesPaymentVerified();
  const orderReference = localStorage.getItem('singles_order_reference') || undefined;
  const timestamp = localStorage.getItem('singles_payment_timestamp');
  
  return {
    isVerified,
    orderReference,
    timestamp: timestamp ? parseInt(timestamp) : undefined,
    assessmentType: 'singles'
  };
};

// Get Couples payment session info
export const getCouplesPaymentSession = (): PaymentSession => {
  const isVerified = isCouplesPaymentVerified();
  const orderReference = localStorage.getItem('couples_order_reference') || undefined;
  const timestamp = localStorage.getItem('couples_payment_timestamp');
  
  return {
    isVerified,
    orderReference,
    timestamp: timestamp ? parseInt(timestamp) : undefined,
    assessmentType: 'couples'
  };
};

// Clear Singles payment data
export const clearSinglesPayment = (): void => {
  localStorage.removeItem('singles_payment_verified');
  localStorage.removeItem('singles_order_reference');
  localStorage.removeItem('singles_payment_timestamp');
};

// Clear Couples payment data
export const clearCouplesPayment = (): void => {
  localStorage.removeItem('couples_payment_verified');
  localStorage.removeItem('couples_order_reference');
  localStorage.removeItem('couples_payment_timestamp');
};

// Clear all payment data
export const clearAllPayments = (): void => {
  clearSinglesPayment();
  clearCouplesPayment();
};

// Set Singles payment verification (used by payment components)
export const setSinglesPaymentVerified = (orderReference: string): void => {
  localStorage.setItem('singles_payment_verified', 'true');
  localStorage.setItem('singles_order_reference', orderReference);
  localStorage.setItem('singles_payment_timestamp', Date.now().toString());
};

// Set Couples payment verification (used by payment components)
export const setCouplesPaymentVerified = (orderReference: string): void => {
  localStorage.setItem('couples_payment_verified', 'true');
  localStorage.setItem('couples_order_reference', orderReference);
  localStorage.setItem('couples_payment_timestamp', Date.now().toString());
};

// Check what type of access the user has
export const getUserAccessLevel = (): 'free' | 'singles' | 'couples' => {
  if (isCouplesPaymentVerified()) {
    return 'couples';
  }
  if (isSinglesPaymentVerified()) {
    return 'singles';
  }
  return 'free';
};

// Validate access for specific assessment type
export const hasAccessToAssessment = (assessmentType: 'free' | 'singles' | 'couples'): boolean => {
  const userAccess = getUserAccessLevel();
  
  switch (assessmentType) {
    case 'free':
      return true; // Everyone has access to free assessment
    case 'singles':
      return userAccess === 'singles' || userAccess === 'couples'; // Couples includes singles
    case 'couples':
      return userAccess === 'couples';
    default:
      return false;
  }
};

// Development helper: Set test payment (remove in production)
export const setTestPayment = (type: 'singles' | 'couples'): void => {
  // Check if we're in development mode (Vite sets import.meta.env.DEV)
  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    const orderRef = `TEST_${type.toUpperCase()}_${Date.now()}`;
    if (type === 'singles') {
      setSinglesPaymentVerified(orderRef);
    } else {
      setCouplesPaymentVerified(orderRef);
    }
    console.log(`Test payment set for ${type}: ${orderRef}`);
  }
};

// Development helper: Clear test payments
export const clearTestPayments = (): void => {
  // Check if we're in development mode
  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    clearAllPayments();
    console.log('All test payments cleared');
  }
};