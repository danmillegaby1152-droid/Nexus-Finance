import { GoogleGenAI } from "@google/genai";
import { Transaction, InvestmentAsset } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

// Helper to sanitize data for the prompt to save tokens and focus context
const formatFinancialContext = (transactions: Transaction[], investments: InvestmentAsset[]) => {
  const recentTx = transactions.slice(0, 10).map(t => `${t.date}: ${t.description} (${t.amount}) - ${t.category}`).join('\n');
  const portfolio = investments.map(i => `${i.ticker}: Qty ${i.quantity}, Avg ${i.averagePrice}, Curr ${i.currentPrice}`).join('\n');
  
  return `
    Recent Transactions:
    ${recentTx}

    Investment Portfolio:
    ${portfolio}
  `;
};

export const getFinancialAdvice = async (
  query: string,
  transactions: Transaction[],
  investments: InvestmentAsset[]
): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key is missing. Please configure your environment to use AI features.";
  }

  const context = formatFinancialContext(transactions, investments);
  
  const systemInstruction = `
    You are an expert Senior Financial Advisor for the 'Nexus Finance' app.
    Your goal is to provide concise, actionable, and mathematically accurate financial advice.
    
    You have access to the user's recent transactions and investment portfolio context provided below.
    
    If the user asks about their specific data, analyze the context.
    If the user asks general questions, provide educational content.
    
    Tone: Professional, encouraging, and data-driven.
    Output: Use Markdown formatting for lists and emphasis.
  `;

  const prompt = `
    Context Data:
    ${context}

    User Question:
    ${query}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I am currently unable to process your financial request. Please check your network or API key.";
  }
};

export const analyzeSpendingPattern = async (transactions: Transaction[]): Promise<string> => {
   if (!process.env.API_KEY) return "AI services unavailable.";

   const txData = transactions.map(t => `${t.type} of $${t.amount} on ${t.category}`).join('\n');
   
   try {
     const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Analyze these transactions and find 3 key spending patterns or opportunities to save:\n${txData}`,
     });
     return response.text || "No insights found.";
   } catch (e) {
     return "Unable to analyze patterns.";
   }
}