import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { MODELS } from '../constants';
import { ImageSize } from '../types';

// Helper to get a fresh instance with the latest key
const getAI = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// Helper to convert Blob/File to Base64
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/png;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const streamChat = async (
  message: string,
  history: { role: 'user' | 'model'; parts: { text: string }[] }[],
  onChunk: (text: string) => void
) => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: MODELS.CHAT,
    history: history,
  });

  const result = await chat.sendMessageStream({ message });
  
  for await (const chunk of result) {
    const responseChunk = chunk as GenerateContentResponse;
    if (responseChunk.text) {
      onChunk(responseChunk.text);
    }
  }
};

export const generateImage = async (
  prompt: string,
  size: ImageSize
): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: MODELS.IMAGE,
    contents: {
      parts: [{ text: prompt }],
    },
    config: {
      imageConfig: {
        imageSize: size,
      },
    },
  });

  if (response.candidates && response.candidates[0].content.parts) {
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData && part.inlineData.data) {
        return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
      }
    }
  }
  
  throw new Error("生成图片失败，未返回图像数据");
};

export const describeImage = async (file: File): Promise<string> => {
  const ai = getAI();
  const base64Data = await fileToBase64(file);
  
  const response = await ai.models.generateContent({
    model: MODELS.CHAT, // Using Pro Preview for Vision capabilities
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: file.type,
            data: base64Data
          }
        },
        { text: "作为一名专业的提示词工程师，请详细描述这张图片的内容。请分析画面主体、风格、光影、配色、构图等细节。直接输出用于生成类似图片的英文提示词 (Prompt)，不需要其他解释。" }
      ]
    }
  });

  return response.text || "无法解析图片内容";
};

export const editImage = async (file: File, prompt: string): Promise<string> => {
  const ai = getAI();
  const base64Data = await fileToBase64(file);

  const response = await ai.models.generateContent({
    model: MODELS.IMAGE,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: file.type,
            data: base64Data
          }
        },
        { text: prompt }
      ]
    }
  });

  if (response.candidates && response.candidates[0].content.parts) {
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData && part.inlineData.data) {
        return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
      }
    }
  }
  
  throw new Error("图片编辑失败");
};

export const blendImage = async (file: File, prompt: string): Promise<string> => {
  const ai = getAI();
  const base64Data = await fileToBase64(file);

  // For product blending, we construct a prompt that emphasizes integration
  const blendPrompt = `Place the product from the reference image into the following scene: ${prompt}. Ensure the lighting, shadows, and perspective are perfectly blended and realistic. Keep the product appearance unchanged.`;

  const response = await ai.models.generateContent({
    model: MODELS.IMAGE,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: file.type,
            data: base64Data
          }
        },
        { text: blendPrompt }
      ]
    }
  });

  if (response.candidates && response.candidates[0].content.parts) {
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData && part.inlineData.data) {
        return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
      }
    }
  }
  
  throw new Error("溶图生成失败");
};