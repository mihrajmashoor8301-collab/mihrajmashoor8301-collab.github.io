/**
 * CALION Academy — Production Configuration
 * Self-hosted Supabase instance
 * 
 * This file injects production Supabase credentials via window globals
 * BEFORE academy-config.js runs.
 */
(function() {
  'use strict';
  
  // Production Supabase configuration (self-hosted)
  window.CALION_SUPABASE_URL = 'https://api-calion.endlessus.in';
  
  // Production anon key (public — safe to expose)
  window.CALION_SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzk3MTI2NzU5LCJleHAiOjE5NTQ4MDY3NTl9.mDLkOfMcAJvg9Xs9ip2aFtCEKw-PD9_-ktWYe4d90MQ';
  
  console.log('[CALION] Supabase configured for:', window.CALION_SUPABASE_URL);
})();
