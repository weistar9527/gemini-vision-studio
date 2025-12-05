export const MODELS = {
  CHAT: 'gemini-3-pro-preview',
  IMAGE: 'gemini-3-pro-image-preview',
};

export const API_ENDPOINTS = {
  UPSCALE_CREATE: '/api/upscale',
  UPSCALE_STATUS: (taskId: string) => `/api/upscale/${taskId}`,
};

export const IMAGE_SIZES: { value: '1K' | '2K' | '4K'; label: string }[] = [
  { value: '1K', label: '1K (Standard)' },
  { value: '2K', label: '2K (High Res)' },
  { value: '4K', label: '4K (Ultra Res)' },
];