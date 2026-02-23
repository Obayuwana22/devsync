import { GoogleGenAI, Type } from "@google/genai";
import { HangoutEvent, NewsItem, TrendData, Message } from "../types";

const apiKey = process.env.API_KEY || '';
const getClient = () => new GoogleGenAI({ apiKey });

export const fetchHangouts = async (): Promise<HangoutEvent[]> => {
  const ai = getClient();
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate 6 diverse, modern developer hangout events for the upcoming month. Include a mix of virtual (Discord/Zoom) and physical locations (major tech hubs). Make them sound trendy. For each event, assign a 'imageGradient' property which is a tailwind css gradient string like 'from-purple-500 to-indigo-600' that matches the vibe of the event.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              date: { type: Type.STRING, description: "Format: Mon, Oct 12" },
              time: { type: Type.STRING },
              location: { type: Type.STRING },
              description: { type: Type.STRING },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } },
              capacity: { type: Type.NUMBER },
              registeredCount: { type: Type.NUMBER },
              type: { type: Type.STRING, enum: ["social", "workshop", "talk"] },
              imageGradient: { type: Type.STRING, description: "Tailwind gradient classes, e.g. 'from-blue-500 to-cyan-500'" }
            },
            required: ["id", "title", "date", "description", "type", "imageGradient"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as HangoutEvent[];
  } catch (error) {
    console.error("Event fetch error:", error);
    // Fallback data
    return [
      {
        id: "1",
        title: "Midnight System Design",
        date: "Fri, Oct 24",
        time: "10:00 PM PST",
        location: "Discord Stage",
        description: "Late night discussion on scaling distributed systems. Bring your own diagrams.",
        tags: ["Architecture", "Backend"],
        capacity: 500,
        registeredCount: 342,
        type: "talk",
        imageGradient: "from-indigo-500 to-purple-600"
      },
      {
        id: "2",
        title: "React Server Components Workshop",
        date: "Sat, Oct 25",
        time: "2:00 PM EST",
        location: "New York, NY",
        description: "Hands-on coding session migrating an app to Next.js 14. Laptop required.",
        tags: ["React", "Frontend"],
        capacity: 50,
        registeredCount: 45,
        type: "workshop",
        imageGradient: "from-blue-500 to-cyan-400"
      }
    ];
  }
};

export const fetchTechNews = async (): Promise<NewsItem[]> => {
  const ai = getClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate 6 trending tech news items for developers. Include a title, a source (e.g. Hacker News, Verge), a url (use a real-looking dummy link), and a short snippet.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              url: { type: Type.STRING },
              source: { type: Type.STRING },
              snippet: { type: Type.STRING }
            },
            required: ["title", "url", "source", "snippet"]
          }
        }
      }
    });
    
    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as NewsItem[];
  } catch (error) {
    console.error("News fetch error:", error);
    return [];
  }
};

export const fetchDevTrends = async (): Promise<TrendData[]> => {
  const ai = getClient();
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "Generate 5 trending developer technologies with a hype score (0-100). Return a JSON array.",
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        score: { type: Type.NUMBER },
                        fill: { type: Type.STRING, description: "Hex color code" }
                    },
                    required: ["name", "score"]
                }
            }
        }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as TrendData[];
  } catch (error) {
      console.error("Trends fetch error", error);
      return [];
  }
};

export const streamChatResponse = async (
  history: Message[],
  message: string,
  onChunk: (text: string) => void
) => {
  const ai = getClient();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    history: history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    })),
  });

  const result = await chat.sendMessageStream({ message });

  for await (const chunk of result) {
    const text = chunk.text;
    if (text) {
      onChunk(text);
    }
  }
};