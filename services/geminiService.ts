
import { GoogleGenAI, Type } from "@google/genai";
import { VideoMetadata } from '../types';

const extractID = (url: string): string | null => {
    url = url.trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(url)) return url;

    const patterns = [
        /v=([A-Za-z0-9_-]{11})/,
        /youtu\.be\/([A-Za-z0-9_-]{11})/,
        /embed\/([A-Za-z0-9_-]{11})/,
        /shorts\/([A-Za-z0-9_-]{11})/,
    ];

    for (const p of patterns) {
        const m = url.match(p);
        if (m) return m[1];
    }
    return null;
}


export async function fetchVideoMetadata(url: string): Promise<VideoMetadata> {
  const videoId = extractID(url);

  if (!videoId) {
    throw new Error("Invalid YouTube URL. Please provide a valid video link.");
  }
    
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

  const schema = {
    type: Type.OBJECT,
    properties: {
      videoId: { 
        type: Type.STRING,
        description: 'The unique 11-character ID of the YouTube video.'
      },
      title: { 
        type: Type.STRING,
        description: 'The full title of the video.'
      },
      channelTitle: { 
        type: Type.STRING,
        description: 'The name of the YouTube channel that published the video.'
       },
      publishedAt: { 
        type: Type.STRING,
        description: 'The ISO 8601 date when the video was published.'
      },
      description: { 
        type: Type.STRING,
        description: 'The full description of the video.'
      },
      thumbnailUrl: { 
        type: Type.STRING,
        description: 'The URL for the highest quality video thumbnail available.'
      },
      viewCount: { 
        type: Type.STRING,
        description: 'The total number of views as a string.'
      },
      likeCount: { 
        type: Type.STRING,
        description: 'The total number of likes as a string.'
       },
      commentCount: { 
        type: Type.STRING,
        description: 'The total number of comments as a string.'
      },
      tags: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: 'A list of tags associated with the video. If no tags, return an empty array.'
      },
      duration: { 
        type: Type.STRING, 
        description: "The duration of the video in ISO 8601 format (e.g., PT15M33S)." 
      },
    },
    required: [
      'videoId', 'title', 'channelTitle', 'publishedAt', 'description', 
      'thumbnailUrl', 'viewCount', 'likeCount', 'commentCount', 'tags', 'duration'
    ]
  };

  try {
    const prompt = `Analyze the YouTube video with ID "${videoId}" and extract its metadata. Provide all available information according to the specified JSON schema. If a piece of data (like tags or comments) is unavailable, provide a sensible default like an empty array or "0".`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      }
    });

    const text = response.text.trim();
    if (!text) {
        throw new Error("The API returned an empty response. The video might not be accessible or the URL is incorrect.");
    }

    const parsedData = JSON.parse(text);
    return parsedData as VideoMetadata;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to fetch metadata from AI. The video may be private, deleted, or the URL is invalid.");
  }
}
