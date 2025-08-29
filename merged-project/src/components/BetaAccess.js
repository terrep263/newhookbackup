import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

function BetaAccess() {
  const navigate = useNavigate();
  const query = useQuery();
  const [status, setStatus] = useState('Processing...');

  useEffect(() => {
    const providedCode = (query.get('code') || '').trim();
    const assessmentTypeRaw = (query.get('type') || 'single').toLowerCase();
    const email = (query.get('email') || 'beta@test.mydatingdna.com').trim();
    const premiumFlag = (query.get('premium') || '0').trim();

    const assessmentType = (assessmentTypeRaw === 'couples') ? 'couples' : 'single';

    const envCodes = (process.env.REACT_APP_BETA_CODES || '').split(',')
      .map(s => s.trim())
      .filter(Boolean);

    if (!providedCode) {
      setStatus('Missing code parameter.');
      return;
    }

    if (envCodes.length === 0) {
      setStatus('Beta access not configured.');
      return;
    }

    const isValid = envCodes.includes(providedCode);
    if (!isValid) {
      setStatus('Invalid or expired beta code.');
      return;
    }

    try {
      // Grant access via localStorage (matches checkAssessmentAccess)
      localStorage.setItem('userEmail', email);
      localStorage.setItem(`hasPaid_${assessmentType}`, 'true');
      if (premiumFlag === '1' || premiumFlag.toLowerCase() === 'true') {
        localStorage.setItem(`hasPremium_${assessmentType}`, 'true');
      }

      setStatus('Access granted. Redirecting...');

      const target = assessmentType === 'couples' ? '/assessment/couples' : '/assessment';
      // Short delay to ensure storage writes flush
      setTimeout(() => navigate(target, { replace: true }), 400);
    } catch (e) {
      setStatus('Failed to grant access.');
    }
  }, [navigate, query]);

  return (
    <div style={{ minHeight: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontFamily: 'Arial, sans-serif', color: '#333' }}>{status}</div>
    </div>
  );
}

export default BetaAccess;


