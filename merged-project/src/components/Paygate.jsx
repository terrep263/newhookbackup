import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import '../styles/Paygate.css';

const Paygate = ({ children, requiredAccess = 'premium', onPaymentRequired }) => {
  const [hasAccess, setHasAccess] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [userSubscription, setUserSubscription] = useState(null);

  // Check user's subscription status
  useEffect(() => {
    checkSubscriptionStatus();
  }, []);

  const checkSubscriptionStatus = async () => {
    try {
      setIsLoading(true);
      
      // Check localStorage for subscription status (temporary implementation)
      const storedSubscription = localStorage.getItem('userSubscription');
      let subscription = storedSubscription ? JSON.parse(storedSubscription) : null;
      
      // For testing purposes, grant temporary access if no subscription exists
      if (!subscription) {
        const testSubscription = {
          status: 'active',
          plan: 'trial',
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours
          createdAt: new Date().toISOString()
        };
        localStorage.setItem('userSubscription', JSON.stringify(testSubscription));
        subscription = testSubscription;
      }
      
      setUserSubscription(subscription);
      
      // Determine access based on subscription
      if (subscription) {
        const now = new Date();
        const expiryDate = new Date(subscription.expiresAt);
        
        if (subscription.status === 'active' && expiryDate > now) {
          setHasAccess(true);
        } else {
          setHasAccess(false);
        }
      } else {
        setHasAccess(false);
      }
    } catch (error) {
      console.error('Error checking subscription status:', error);
      setHasAccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpgrade = () => {
    if (onPaymentRequired) {
      onPaymentRequired(requiredAccess);
    } else {
      // Default behavior - redirect to subscription page
      window.location.href = '/subscribe';
    }
  };

  const handleFreeTrial = () => {
    // Grant temporary access for demo purposes
    const trialSubscription = {
      status: 'active',
      plan: 'trial',
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours
      createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('userSubscription', JSON.stringify(trialSubscription));
    setUserSubscription(trialSubscription);
    setHasAccess(true);
  };

  if (isLoading) {
    return (
      <div className="paygate-loading">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="loading-spinner"
        />
        <p>Checking access...</p>
      </div>
    );
  }

  if (hasAccess) {
    return children;
  }

  return (
    <div className="paygate-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="paygate-content"
      >
        <div className="paygate-header">
          <h2>🔒 Premium Access Required</h2>
          <p>Unlock your Dating DNA Assessment to discover your unique relationship style.</p>
        </div>

        <div className="paygate-features">
          <h3>What you'll get:</h3>
          <ul>
            <li>✨ Complete Dating DNA Assessment</li>
            <li>📊 Detailed personality analysis</li>
            <li>💡 Personalized dating insights</li>
            <li>🎯 Compatibility recommendations</li>
            <li>📱 Mobile-friendly results</li>
          </ul>
        </div>

        <div className="paygate-pricing">
          <div className="pricing-card featured">
            <h4>Premium Access</h4>
            <div className="price">
              <span className="currency">$</span>
              <span className="amount">9.99</span>
              <span className="period">/month</span>
            </div>
            <button onClick={handleUpgrade} className="upgrade-btn">
              Get Premium Access
            </button>
          </div>
        </div>

        <div className="paygate-trial">
          <p>Want to try it first?</p>
          <button onClick={handleFreeTrial} className="trial-btn">
            Start Free 24-Hour Trial
          </button>
          <small>No credit card required</small>
        </div>

        <div className="paygate-footer">
          <p>Already have access? <button onClick={checkSubscriptionStatus} className="link-btn">Refresh Status</button></p>
        </div>
      </motion.div>
    </div>
  );
};

export default Paygate;