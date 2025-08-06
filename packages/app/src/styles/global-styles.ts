// Global styles for DevPortal Pro
// Based on ai-config.json design system

export const GlobalStyles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    font-size: 1rem;
    line-height: 1.5;
    color: #111827; /* Grey 800 */
    background-color: #F9FAFB; /* Grey 50 */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Typography improvements */
  h1, h2, h3, h4, h5, h6 {
    font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    font-weight: 600;
    line-height: 1.2;
    margin-bottom: 1rem;
    color: #111827; /* Grey 800 */
  }

  h1 {
    font-size: 3rem;
  }

  h2 {
    font-size: 2.25rem;
  }

  h3 {
    font-size: 1.875rem;
  }

  h4 {
    font-size: 1.5rem;
  }

  h5 {
    font-size: 1.25rem;
  }

  h6 {
    font-size: 1rem;
  }

  p {
    margin-bottom: 1rem;
    line-height: 1.5;
  }

  /* Links */
  a {
    color: #2563EB; /* Primary blue */
    text-decoration: none;
    transition: color 300ms ease-out;
  }

  a:hover {
    color: #1D4ED8; /* Primary blue dark */
  }

  a:focus {
    outline: 2px solid #2563EB;
    outline-offset: 2px;
    border-radius: 4px;
  }

  /* Buttons */
  button {
    font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    border: none;
    border-radius: 8px;
    padding: 8px 16px;
    transition: all 300ms ease-out;
  }

  button:focus {
    outline: 2px solid #2563EB;
    outline-offset: 2px;
  }

  button:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  /* Forms */
  input, textarea, select {
    font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    font-size: 0.875rem;
    line-height: 1.5;
    border: 1px solid #D1D5DB; /* Grey 300 */
    border-radius: 8px;
    padding: 8px 12px;
    transition: border-color 300ms ease-out, box-shadow 300ms ease-out;
  }

  input:focus, textarea:focus, select:focus {
    outline: none;
    border-color: #2563EB; /* Primary blue */
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }

  input:disabled, textarea:disabled, select:disabled {
    background-color: #F3F4F6; /* Grey 100 */
    cursor: not-allowed;
  }

  input::placeholder, textarea::placeholder, select::placeholder {
    color: #9CA3AF; /* Grey 400 */
  }

  /* Scrollbar styling */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: #F3F4F6; /* Grey 100 */
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb {
    background: #D1D5DB; /* Grey 300 */
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #9CA3AF; /* Grey 400 */
  }

  ::-webkit-scrollbar-thumb:active {
    background: #6B7280; /* Grey 500 */
  }

  /* Focus visible for better keyboard navigation */
  *:focus-visible {
    outline: 2px solid #2563EB;
    outline-offset: 2px;
    border-radius: 4px;
  }

  /* Animation classes */
  .fade-in {
    animation: fadeIn 300ms ease-out;
  }

  .slide-in {
    animation: slideIn 300ms ease-out;
  }

  .scale-in {
    animation: scaleIn 300ms ease-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes scaleIn {
    from {
      transform: scale(0.95);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }

  /* Loading spinner */
  .spinner {
    width: 20px;
    height: 20px;
    border: 2px solid #F3F4F6; /* Grey 100 */
    border-top: 2px solid #2563EB; /* Primary blue */
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  /* Utility classes */
  .text-primary { color: #2563EB; }
  .text-secondary { color: #7C3AED; }
  .text-success { color: #059669; }
  .text-warning { color: #D97706; }
  .text-error { color: #DC2626; }
  .text-info { color: #0891B2; }

  .bg-primary { background-color: #2563EB; }
  .bg-secondary { background-color: #7C3AED; }
  .bg-success { background-color: #059669; }
  .bg-warning { background-color: #D97706; }
  .bg-error { background-color: #DC2626; }
  .bg-info { background-color: #0891B2; }

  .border-primary { border-color: #2563EB; }
  .border-secondary { border-color: #7C3AED; }
  .border-success { border-color: #059669; }
  .border-warning { border-color: #D97706; }
  .border-error { border-color: #DC2626; }
  .border-info { border-color: #0891B2; }

  /* Responsive utilities */
  @media (max-width: 768px) {
    html {
      font-size: 14px;
    }
    
    h1 { font-size: 2rem; }
    h2 { font-size: 1.5rem; }
    h3 { font-size: 1.25rem; }
    h4 { font-size: 1.125rem; }
    h5 { font-size: 1rem; }
    h6 { font-size: 0.875rem; }
  }

  /* Reduced motion support */
  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  /* Print styles */
  @media print {
    body {
      background-color: white;
      color: black;
    }
    
    .no-print {
      display: none !important;
    }
    
    a {
      text-decoration: underline;
    }
  }
`;