# AI Integration Guide

This project uses Google's Gemini API for generating Python code snippets from natural language descriptions.

## Models Used

### Free Tier Model
- **Model**: `gemini-1.5-flash`
- **Description**: Fast and versatile performance across a variety of tasks
- **Pricing**: Free with generous quotas
  - Up to 15 RPM (requests per minute)
  - Up to 1 million TPM (tokens per minute)
  - Up to 50,000 RPD (requests per day)

## Setting Up the API Key

1. Get your Gemini API key from [Google AI Studio](https://aistudio.google.com/)
2. Set it in your Convex dashboard:
   - Go to your Convex project dashboard
   - Navigate to "Settings" → "Environment Variables"
   - Add a new variable named `GEMINI_API_KEY` with your API key as the value

## How It Works

The AI integration is implemented in `src/convex/ai.ts`:

1. User submits a natural language request through the UI
2. The request is sent to the Convex backend action `generateCodeSnippet`
3. The backend calls the Gemini API with the user's request
4. The AI response is parsed to extract code and explanation
5. The response is saved to the conversation and returned to the frontend

## Response Format

The AI is prompted to respond in a specific format:
```
CODE:
[Python code here]

EXPLANATION:
[Brief explanation here]
```

This allows the frontend to properly display the code snippet and explanation separately.

## Error Handling

If the API call fails, the system will display a user-friendly error message and log the error details in the Convex dashboard.