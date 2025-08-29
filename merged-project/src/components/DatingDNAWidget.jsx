import React from 'react';
import { Assessment } from '@mydna/dating-dna-web-component';

/**
 * DatingDNAWidget - A wrapper component for the Assessment component
 * Provides backward compatibility and a unified interface
 */
const DatingDNAWidget = ({
  assessmentType = 'singles',
  theme = 'default',
  onComplete,
  onProgress,
  onError,
  showProgress = true,
  allowSkip = true,
  allowBack = true,
  autoSave = false,
  width = '100%',
  maxWidth = '600px',
  config,
  mode = 'embedded',
  ...props
}) => {
  const handleComplete = (results) => {
    if (onComplete) {
      onComplete(results);
    }
  };

  const handleProgress = (progressData) => {
    if (onProgress) {
      onProgress(progressData);
    }
  };

  const handleError = (error) => {
    if (onError) {
      onError(error);
    }
  };

  return (
    <div 
      className="dating-dna-widget-wrapper"
      style={{ width, maxWidth }}
    >
      <Assessment
        type={assessmentType}
        theme={theme}
        onComplete={handleComplete}
        onProgress={handleProgress}
        onError={handleError}
        showProgress={showProgress}
        allowSkip={allowSkip}
        allowBack={allowBack}
        autoSave={autoSave}
        config={config}
        mode={mode}
        {...props}
      />
    </div>
  );
};

export default DatingDNAWidget;