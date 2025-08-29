const TRIAL_LENGTH_DAYS = parseInt(import.meta.env?.VITE_PREMIUM_UNLOCK_DAYS || '7');

export const setTrialStart = (ms) => {
  try {
    localStorage.setItem('trialStart', ms.toString());
  } catch (error) {
    console.warn('Failed to set trial start:', error);
  }
};

export const getTrialStart = () => {
  try {
    const stored = localStorage.getItem('trialStart');
    return stored ? parseInt(stored) : null;
  } catch (error) {
    console.warn('Failed to get trial start:', error);
    return null;
  }
};

export const getTrialStatus = () => {
  try {
    const trialStart = getTrialStart();
    if (!trialStart) {
      return { isTrial: false, day: 0, msRemaining: 0, ended: false };
    }

    const now = Date.now();
    const elapsed = now - trialStart;
    const day = Math.floor(elapsed / (24 * 60 * 60 * 1000));
    const msRemaining = (TRIAL_LENGTH_DAYS * 24 * 60 * 60 * 1000) - elapsed;
    const ended = day >= TRIAL_LENGTH_DAYS;

    return {
      isTrial: true,
      day: Math.min(day, TRIAL_LENGTH_DAYS - 1),
      msRemaining: Math.max(0, msRemaining),
      ended
    };
  } catch (error) {
    console.warn('Failed to get trial status:', error);
    return { isTrial: false, day: 0, msRemaining: 0, ended: false };
  }
};

export const setSubscribed = (value) => {
  try {
    localStorage.setItem('subscribed', value.toString());
  } catch (error) {
    console.warn('Failed to set subscribed status:', error);
  }
};

export const isSubscribed = () => {
  try {
    return localStorage.getItem('subscribed') === 'true';
  } catch (error) {
    console.warn('Failed to get subscribed status:', error);
    return false;
  }
};

export const canAccessDay = (n) => {
  try {
    const trialStatus = getTrialStatus();
    return trialStatus.isTrial && !trialStatus.ended && trialStatus.day >= n;
  } catch (error) {
    console.warn('Failed to check day access:', error);
    return false;
  }
};

export const canAccessPremium = () => {
  try {
    return isSubscribed();
  } catch (error) {
    console.warn('Failed to check premium access:', error);
    return false;
  }
};