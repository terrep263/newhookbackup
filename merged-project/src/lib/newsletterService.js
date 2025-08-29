/**
 * Newsletter Service
 * Handles newsletter subscriptions with multiple provider support
 * Currently supports ConvertKit, Mailchimp, and EmailJS
 */

// Import EmailJS
import * as emailjs from '@emailjs/browser';

// Newsletter service configuration
const NEWSLETTER_CONFIG = {
  provider: import.meta.env.VITE_NEWSLETTER_PROVIDER || 'convertkit', // 'convertkit', 'mailchimp', 'emailjs'
  convertkit: {
    apiUrl: 'https://api.convertkit.com/v3',
    apiKey: import.meta.env.VITE_CONVERTKIT_API_KEY,
    formId: import.meta.env.VITE_CONVERTKIT_FORM_ID
  },
  mailchimp: {
    apiKey: import.meta.env.VITE_MAILCHIMP_API_KEY,
    server: import.meta.env.VITE_MAILCHIMP_SERVER,
    audienceId: import.meta.env.VITE_MAILCHIMP_AUDIENCE_ID
  },
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  }
};

/**
 * Subscribe to newsletter using ConvertKit
 * @param {string} email - User's email address
 * @param {string} firstName - User's first name (optional)
 * @returns {Promise<Object>} - Subscription result
 */
async function subscribeConvertKit(email, firstName = '') {
  const { apiUrl, apiKey, formId } = NEWSLETTER_CONFIG.convertkit;
  
  if (!apiKey || !formId) {
    throw new Error('ConvertKit API key and form ID are required');
  }

  const response = await fetch(`${apiUrl}/forms/${formId}/subscribe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      api_key: apiKey,
      email: email,
      first_name: firstName,
      tags: ['dating-dna-education', 'website-signup']
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to subscribe to newsletter');
  }

  return await response.json();
}

/**
 * Subscribe to newsletter using Mailchimp
 * @param {string} email - User's email address
 * @param {string} firstName - User's first name (optional)
 * @returns {Promise<Object>} - Subscription result
 */
async function subscribeMailchimp(email, firstName = '') {
  const { apiKey, server, audienceId } = NEWSLETTER_CONFIG.mailchimp;
  
  if (!apiKey || !server || !audienceId) {
    throw new Error('Mailchimp API key, server, and audience ID are required');
  }

  const url = `https://${server}.api.mailchimp.com/3.0/lists/${audienceId}/members`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${btoa(`anystring:${apiKey}`)}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email_address: email,
      status: 'subscribed',
      merge_fields: {
        FNAME: firstName
      },
      tags: ['dating-dna-education', 'website-signup']
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.detail || 'Failed to subscribe to newsletter');
  }

  return await response.json();
}

/**
 * Subscribe to newsletter using EmailJS (sends notification email)
 * @param {string} email - User's email address
 * @param {string} firstName - User's first name (optional)
 * @returns {Promise<Object>} - Subscription result
 */
async function subscribeEmailJS(email, firstName = '') {
  const { serviceId, templateId, publicKey } = NEWSLETTER_CONFIG.emailjs;
  
  if (!serviceId || !templateId || !publicKey) {
    throw new Error('EmailJS service ID, template ID, and public key are required');
  }

  // Use imported EmailJS
  
  const templateParams = {
    user_email: email,
    user_name: firstName || 'New Subscriber',
    subscription_date: new Date().toLocaleDateString(),
    source: 'Dating DNA Education Page'
  };

  const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
  
  return {
    status: 'success',
    message: 'Subscription request sent successfully',
    response
  };
}

/**
 * Main newsletter subscription function
 * @param {string} email - User's email address
 * @param {string} firstName - User's first name (optional)
 * @returns {Promise<Object>} - Subscription result
 */
export async function subscribeToNewsletter(email, firstName = '') {
  if (!email || !email.includes('@')) {
    throw new Error('Valid email address is required');
  }

  try {
    let result;
    
    switch (NEWSLETTER_CONFIG.provider) {
      case 'convertkit':
        result = await subscribeConvertKit(email, firstName);
        break;
      case 'mailchimp':
        result = await subscribeMailchimp(email, firstName);
        break;
      case 'emailjs':
        result = await subscribeEmailJS(email, firstName);
        break;
      default:
        throw new Error(`Unsupported newsletter provider: ${NEWSLETTER_CONFIG.provider}`);
    }

    // Log successful subscription (you might want to send this to analytics)
    console.log('Newsletter subscription successful:', {
      email,
      provider: NEWSLETTER_CONFIG.provider,
      timestamp: new Date().toISOString()
    });

    return {
      success: true,
      message: 'Successfully subscribed to newsletter!',
      provider: NEWSLETTER_CONFIG.provider,
      data: result
    };
  } catch (error) {
    console.error('Newsletter subscription failed:', error);
    
    return {
      success: false,
      message: error.message || 'Failed to subscribe to newsletter',
      provider: NEWSLETTER_CONFIG.provider,
      error: error
    };
  }
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - Whether email is valid
 */
export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Get newsletter provider configuration status
 * @returns {Object} - Configuration status
 */
export function getNewsletterStatus() {
  const provider = NEWSLETTER_CONFIG.provider;
  const config = NEWSLETTER_CONFIG[provider];
  
  if (!config) {
    return {
      configured: false,
      provider,
      message: `Unknown provider: ${provider}`
    };
  }

  const requiredKeys = {
    convertkit: ['apiKey', 'formId'],
    mailchimp: ['apiKey', 'server', 'audienceId'],
    emailjs: ['serviceId', 'templateId', 'publicKey']
  };

  const missing = requiredKeys[provider]?.filter(key => !config[key]) || [];
  
  return {
    configured: missing.length === 0,
    provider,
    missing,
    message: missing.length > 0 
      ? `Missing configuration: ${missing.join(', ')}` 
      : 'Newsletter service configured successfully'
  };
}

export default {
  subscribeToNewsletter,
  validateEmail,
  getNewsletterStatus
};