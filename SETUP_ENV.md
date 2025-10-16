# Environment Variables Setup Guide

After deploying your application, you need to set up the required environment variables in the Convex dashboard.

## Accessing the Convex Dashboard

1. Go to [https://dashboard.convex.dev](https://dashboard.convex.dev)
2. Log in with your Convex account
3. Select your deployment (e.g., `exciting-peacock-961`)

## Setting Up Environment Variables

Navigate to "Settings" → "Environment Variables" in the Convex dashboard and add the following variables:

### 1. GEMINI_API_KEY
- **Name**: `GEMINI_API_KEY`
- **Value**: Your Gemini API key from Google AI Studio
- **Description**: Required for AI functionality

To get your Gemini API key:
1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Create a new API key
3. Copy the key and paste it as the value

### 2. JWT_PRIVATE_KEY
- **Name**: `JWT_PRIVATE_KEY`
- **Value**: Your JWT private key
- **Description**: Required for authentication

If you need to regenerate your JWT keys:
```bash
npx jwt-keygen
```

### 3. JWKS
- **Name**: `JWKS`
- **Value**: Your JSON Web Key Set
- **Description**: Required for token verification

### 4. SITE_URL
- **Name**: `SITE_URL`
- **Value**: The URL where your application is hosted
- **Description**: Required for authentication redirects

For example: `https://exciting-peacock-961.convex.cloud`

## Verifying Setup

After setting up all environment variables:

1. Restart your deployment:
   ```bash
   npx convex deploy
   ```

2. Test the application by:
   - Visiting your deployed URL
   - Trying to generate code using the AI feature
   - Testing authentication features

## Troubleshooting

### Missing Environment Variables
If you see errors about missing environment variables:
1. Double-check that all variables are set in the Convex dashboard
2. Ensure there are no extra spaces in the variable names or values
3. Redeploy your application after making changes

### Authentication Issues
If authentication is not working:
1. Verify that `SITE_URL` matches your actual deployment URL
2. Check that `JWT_PRIVATE_KEY` and `JWKS` are correctly set
3. Ensure your JWT keys were generated properly

### AI Functionality Issues
If the AI code generation is not working:
1. Verify that `GEMINI_API_KEY` is set and valid
2. Check the Convex logs for any error messages
3. Test your API key independently to ensure it works

## Security Notes

- Never commit API keys or sensitive environment variables to version control
- The Convex dashboard is the secure place to store these variables
- Rotate your API keys periodically for security