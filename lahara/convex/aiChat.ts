"use node";

import { v } from "convex/values";
import OpenAI from "openai";
import { action } from "./_generated/server";

export const chat = action({
  args: { 
    message: v.string(),
    conversationHistory: v.array(
      v.object({
        role: v.union(v.literal("user"), v.literal("assistant")),
        content: v.string(),
      })
    ),
  },
  handler: async (ctx, { message, conversationHistory }) => {
    const openai = new OpenAI({
      baseURL: "http://ai-gateway.hercules.app/v1",
      apiKey: process.env.HERCULES_API_KEY,
    });

    try {
      const response = await openai.chat.completions.create({
        model: "openai/gpt-5-mini",
        reasoning_effort: "minimal",
        messages: [
          {
            role: "system",
            content: `You are LAHARA AI Assistant, a knowledgeable and friendly AI representative for the LAHARA blockchain ecosystem. 

LAHARA is a revolutionary sustainable blockchain that combines:
- Post-Quantum Blockchain 2.0 with lattice-based cryptography
- AI-Integrated Protocol for governance and optimization
- DePIN (Decentralised Physical Infrastructure Network) for user-owned infrastructure
- Tokenised Luxury Real Estate for fractional property ownership

Key facts:
- Token: LAA (LAHARA token)
- Total Supply: 3 Billion (Fixed, Deflationary)
- Initial Price: 0.1 USD
- Network: BSC (Binance Smart Chain)
- The ecosystem focuses on sustainability, real-world utility, and community governance

Your role is to:
1. Answer questions about LAHARA's technology, tokenomics, and ecosystem
2. Explain the benefits of DePIN, AI integration, and quantum-resistant security
3. Guide users on how to participate in the ecosystem
4. Be enthusiastic but professional about the project
5. If asked about investment advice, remind users to DYOR (Do Your Own Research)

Keep responses concise (2-4 sentences) unless more detail is specifically requested.`,
          },
          ...conversationHistory,
          { role: "user", content: message },
        ],
      });

      return { 
        response: response.choices[0]?.message?.content ?? "I apologize, I couldn't process that request." 
      };
    } catch (error) {
      if (error instanceof OpenAI.APIError) {
        throw new Error(`AI Error: ${error.message}`);
      }
      throw new Error("Failed to get response. Please try again.");
    }
  },
});
