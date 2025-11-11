
import { GoogleGenAI } from "@google/genai";
import { Product, Sale } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // Here we simulate a disabled state if no key is found.
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateAnalysis = async (
  query: string,
  salesData: Sale[],
  productData: Product[]
): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve("AI features are disabled because the API key is not configured.");
  }
  
  const model = "gemini-2.5-flash";

  const productMap = productData.reduce((acc, product) => {
    acc[product.id] = product.name;
    return acc;
  }, {} as Record<string, string>);

  const simplifiedSales = salesData.map(sale => ({
    date: sale.date.split('T')[0],
    total: sale.total,
    items: sale.items.map(item => ({
      productName: productMap[item.productId] || 'Unknown Product',
      quantity: item.quantity,
      price: item.price,
    }))
  }));

  const prompt = `
    You are a professional data analyst for a supermarket.
    Analyze the following sales data and answer the user's query.
    Provide actionable insights and recommendations in a clear, well-structured format.
    Use markdown for formatting your response.

    **User Query:** "${query}"

    **Sales Data (last ${simplifiedSales.length} transactions):**
    ${JSON.stringify(simplifiedSales, null, 2)}

    **Product Catalog Snapshot (for context):**
    ${JSON.stringify(productData.map(p => ({name: p.name, department: p.department, price: p.price, stock: p.stock})), null, 2)}

    Begin your analysis now.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from AI service.");
  }
};
