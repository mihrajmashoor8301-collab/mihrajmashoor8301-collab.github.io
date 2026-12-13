/**
 * CALION Academy — Staging Configuration
 * This file injects staging Supabase credentials via window globals
 * BEFORE academy-config.js runs
 * 
 * STAGING ONLY - Do not use in production
 * 
 * To configure: Replace eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzk3MTI2NzU5LCJleHAiOjE5NTQ4MDY3NTl9.mDLkOfMcAJvg9Xs9ip2aFtCEKw-PD9_-ktWYe4d90MQ with your actual anon key
 * Get it from: Supabase Dashboard > Settings > API > anon public key
 */
(function() {
  // Staging Supabase configuration
  window.CALION_SUPABASE_URL = 'https://api-calion.endlessus.in';
  
  // REPLACE THIS PLACEHOLDER with actual anon key before committing
  // Format: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
  window.CALION_SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzk3MTI2NzU5LCJleHAiOjE5NTQ4MDY3NTl9.mDLkOfMcAJvg9Xs9ip2aFtCEKw-PD9_-ktWYe4d90MQ';
  
  console.log('[STAGING] Supabase configured for:', window.CALION_SUPABASE_URL);
  console.log('[STAGING] Anon key configured:', window.CALION_SUPABASE_ANON_KEY !== 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzk3MTI2NzU5LCJleHAiOjE5NTQ4MDY3NTl9.mDLkOfMcAJvg9Xs9ip2aFtCEKw-PD9_-ktWYe4d90MQ' ? 'YES' : 'NO - PLACEHOLDER');
})();
