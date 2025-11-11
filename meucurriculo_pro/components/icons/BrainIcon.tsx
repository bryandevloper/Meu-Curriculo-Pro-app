import React from 'react';

export const BrainIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6M9 12h6m-6 4h6m2 4H7a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1.5a.5.5 0 00.5.5h1.5a2 2 0 012 2v10a2 2 0 01-2 2h-1.5a.5.5 0 00-.5.5V20a2 2 0 01-2 2zM9 8a3 3 0 013-3h0a3 3 0 013 3v0m-6 8a3 3 0 003 3h0a3 3 0 003-3v0" />
  </svg>
);
