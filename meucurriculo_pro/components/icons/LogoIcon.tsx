import React from 'react';

export const LogoIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className={className}>
        <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#a855f7', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#3b82f6', stopOpacity: 1}} />
            </linearGradient>
        </defs>
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="url(#logoGradient)"/>
        <path d="M12 12.5C11.33 12.5 10.74 12.23 10.32 11.78L7.5 8.5L8.91 7.09L11.5 9.97C11.79 10.29 12.21 10.29 12.5 9.97L15.09 7.09L16.5 8.5L13.68 11.78C13.26 12.23 12.67 12.5 12 12.5Z" fill="white"/>
        <path d="M12 17.5C11.33 17.5 10.74 17.23 10.32 16.78L7.5 13.5L8.91 12.09L11.5 14.97C11.79 15.29 12.21 15.29 12.5 14.97L15.09 12.09L16.5 13.5L13.68 16.78C13.26 17.23 12.67 17.5 12 17.5Z" fill="white"/>
    </svg>
);