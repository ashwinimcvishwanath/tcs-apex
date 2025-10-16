# Deployment Guide

This document explains how to deploy the CodeGen Agent application.

## Prerequisites

1. Node.js (version 18 or higher)
2. pnpm (package manager)
3. A Convex account
4. A Google AI Studio account with a Gemini API key

## Deployment Options

### Option 1: Full Deployment to Convex (Recommended)

Convex can host both your backend functions and frontend static files.

#### Steps:

1. **Install Convex CLI**:
   ```bash
   npm install -g convex
   ```

2. **Login to Convex**:
   ```bash
   npx convex login
   ```

3. **Initialize your project**:
   ```bash
   npx convex init
   ```
   Follow the prompts to connect your local project to a Convex deployment.

4. **Set up environment variables**:
   Go to your Convex dashboard and set these environment variables:
   - `GEMINI_API_KEY`: Your Gemini API key from Google AI Studio
   - `JWT_PRIVATE_KEY`: Your JWT private key
   - `JWKS`: Your JSON Web Key Set
   - `SITE_URL`: The URL where your app will be hosted

5. **Deploy the application**:
   ```bash
   pnpm run deploy
   ```

### Option 2: Separate Backend and Frontend Deployment

#### Backend (Convex):
```bash
pnpm run deploy:backend
```

#### Frontend (Vercel/Netlify/Other):
1. Build the frontend:
   ```bash
   pnpm run deploy:frontend
   ```
2. Deploy the contents of the `dist` folder to your preferred static hosting provider.

## Environment Variables

The following environment variables must be set:

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google AI Studio API key for Gemini | Yes |
| `JWT_PRIVATE_KEY` | Private key for JWT token signing | Yes |
| `JWKS` | JSON Web Key Set for token verification | Yes |
| `SITE_URL` | The URL where your application is hosted | Yes |

## Getting API Keys

### Gemini API Key
1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Create a new API key
3. Copy the key for use in your environment variables

### JWT Keys
If you need to regenerate your JWT keys:
```bash
# Generate new keys
npx jwt-keygen

# Set them in Convex
npx convex env set JWT_PRIVATE_KEY "your-private-key"
npx convex env set JWKS "your-jwks"
```

## Troubleshooting

### Common Issues

1. **Deployment fails with environment variables**:
   - Ensure all required environment variables are set in the Convex dashboard
   - Check that your API keys are valid

2. **Frontend cannot connect to backend**:
   - Verify that your `VITE_CONVEX_URL` is correctly set in the frontend
   - This is automatically handled when deploying through Convex

3. **Authentication issues**:
   - Ensure `SITE_URL` matches your actual deployment URL
   - Check that JWT keys are correctly configured

### Checking Deployment Status

```bash
# Check the status of your deployment
npx convex status

# View logs
npx convex logs
```

## Additional Resources

- [Convex Documentation](https://docs.convex.dev)
- [Vite Documentation](https://vitejs.dev/guide/)
- [Google AI Studio](https://aistudio.google.com/)