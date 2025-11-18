
import React from 'react';

export const YouTubeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 28 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M27.3233 3.08571C26.9933 1.87143 26.01 0.902857 24.78 0.58C22.61 0 14 0 14 0C14 0 5.39 0 3.22 0.58C1.99 0.902857 1.00667 1.87143 0.676667 3.08571C0 5.28 0 10 0 10C0 10 0 14.72 0.676667 16.9143C1.00667 18.1286 1.99 19.0971 3.22 19.42C5.39 20 14 20 14 20C14 20 22.61 20 24.78 19.42C26.01 19.0971 26.9933 18.1286 27.3233 16.9143C28 14.72 28 10 28 10C28 10 28 5.28 27.3233 3.08571ZM11.2 14.2857V5.71429L18.48 10L11.2 14.2857Z"/>
  </svg>
);

export const ViewsIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

export const LikesIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z" />
  </svg>
);

export const CommentsIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);
