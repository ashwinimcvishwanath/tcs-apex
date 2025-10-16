// Remove the "use node" directive and use a different approach
// This is a workaround for Windows ESM path issues

import { v } from "convex/values";
import { action } from "./_generated/server";
import { internal } from "./_generated/api";

// Use dynamic import for node-specific modules to avoid ESM issues on Windows
async function callGeminiAPI(apiKey: string, prompt: string) {
  // Validate API key before making request
  if (!apiKey || typeof apiKey !== 'string' || apiKey.trim() === '') {
    throw new Error("Invalid Gemini API key provided");
  }

  // Use an available model from the API key verification
  const model = "gemini-2.5-flash";

  console.log(`Using model: ${model}`);
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey.trim(), // Trim whitespace from API key
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `You are a Python code snippet generator. Generate clean, well-commented Python code based on the user's request. Always provide:
1. The Python code snippet
2. A brief explanation of how it works
3. Any important notes or considerations

User request: ${prompt}

Format your response as:
CODE:
[Python code here]

EXPLANATION:
[Brief explanation here]`,
              },
            ],
          },
        ],
      }),
    }
  );
  
  return response;
}

export const generateCodeSnippet = action({
  args: {
    conversationId: v.id("conversations"),
    userMessage: v.string(),
  },
  handler: async (ctx, args) => {
    // Get user info first
    const user = await ctx.runQuery(internal.users.getCurrentUserForAction);
    if (!user) {
      throw new Error("User must be authenticated");
    }

    // Add user message to conversation
    await ctx.runMutation(internal.messages.addMessage, {
      conversationId: args.conversationId,
      userId: user._id,
      role: "user",
      content: args.userMessage,
    });

    try {
      // Load Gemini API key from Convex environment variables
      const apiKey = (process as any).env?.GEMINI_API_KEY as string | undefined;
      if (!apiKey) {
        throw new Error("Missing GEMINI_API_KEY in Convex environment. Please set it in the Integrations → API Keys for the Convex server.");
      }

      // Validate API key before making request
      if (typeof apiKey !== 'string' || apiKey.trim() === '') {
        throw new Error("Invalid GEMINI_API_KEY in Convex environment. Please check the API key value.");
      }

      // Call Gemini API
      const response = await callGeminiAPI(apiKey, args.userMessage);

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.status} - ${response.statusText}`);
      }

      const data = await response.json();
      const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't generate a response.";

      // Parse the response to extract code and explanation
      const codeMatch = aiResponse.match(/CODE:\s*([\s\S]*?)(?=EXPLANATION:|$)/i);
      const explanationMatch = aiResponse.match(/EXPLANATION:\s*([\s\S]*?)$/i);

      const codeSnippet = codeMatch ? codeMatch[1].trim() : "";
      const explanation = explanationMatch ? explanationMatch[1].trim() : "";
      
      // Create a clean content without duplication
      let content = "Here's the Python code you requested:";
      if (explanation) {
        // Extract just the first part of the explanation for the main content
        const firstParagraph = explanation.split('\n\n')[0] || explanation.split('\n')[0] || explanation;
        content += `\n\n${firstParagraph}`;
      }

      // Add AI response to conversation
      await ctx.runMutation(internal.messages.addMessage, {
        conversationId: args.conversationId,
        userId: user._id,
        role: "assistant",
        content: content,
        codeSnippet: codeSnippet,
        language: "python",
        explanation: explanation,
      });

      return {
        success: true,
        response: content,
        codeSnippet,
        explanation,
      };
    } catch (error) {
      console.error("AI generation error:", error);
      
      // Add error message to conversation
      await ctx.runMutation(internal.messages.addMessage, {
        conversationId: args.conversationId,
        userId: user._id,
        role: "assistant",
        content: "Sorry, I encountered an error while generating the code snippet. Please try again.",
      });

      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },
});