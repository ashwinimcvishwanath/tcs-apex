#!/usr/bin/env node

// Deployment script for CodeGen Agent
import { execSync } from 'child_process';
import { existsSync } from 'fs';

console.log('CodeGen Agent Deployment Script');
console.log('==============================');

// Check if we're in the right directory
if (!existsSync('package.json')) {
  console.error('Error: package.json not found. Please run this script from the project root directory.');
  process.exit(1);
}

// Check if convex is installed
try {
  execSync('npx convex --version', { stdio: 'pipe' });
} catch (error) {
  console.log('Installing Convex CLI...');
  execSync('npm install -g convex', { stdio: 'inherit' });
}

// Check if user is logged in
try {
  execSync('npx convex status', { stdio: 'pipe' });
  console.log('✓ Convex CLI is installed and user is logged in');
} catch (error) {
  console.log('Please log in to Convex:');
  execSync('npx convex login', { stdio: 'inherit' });
}

// Check if project is initialized
let isInitialized = false;
try {
  execSync('npx convex dev --once', { stdio: 'pipe' });
  isInitialized = true;
  console.log('✓ Project is initialized with Convex');
} catch (error) {
  console.log('Project needs to be initialized with Convex');
}

if (!isInitialized) {
  console.log('\nInitializing project with Convex...');
  console.log('Please follow the prompts to set up your Convex project.');
  execSync('npx convex init', { stdio: 'inherit' });
}

console.log('\nBuilding frontend...');
execSync('pnpm run build', { stdio: 'inherit' });

console.log('\nDeploying to Convex...');
execSync('npx convex deploy', { stdio: 'inherit' });

console.log('\n✅ Deployment completed successfully!');
console.log('\nNext steps:');
console.log('1. Visit your Convex dashboard to set up environment variables:');
console.log('   - GEMINI_API_KEY');
console.log('   - JWT_PRIVATE_KEY');
console.log('   - JWKS');
console.log('   - SITE_URL');
console.log('\n2. Your application will be available at the URL shown in the Convex dashboard.');