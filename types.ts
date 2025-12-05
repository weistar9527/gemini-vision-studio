export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isStreaming?: boolean;
}

export interface ImageGenerationResult {
  imageUrl: string;
  prompt: string;
}

export type ImageSize = '1K' | '2K' | '4K';

export interface UpscaleTaskResponse {
  taskId: string;
  status: 'pending' | 'processing' | 'finished' | 'failed';
}

export interface UpscaleStatusResponse {
  taskId: string;
  status: 'pending' | 'processing' | 'finished' | 'failed';
  resultUrl?: string;
  error?: string;
}

export type View = 'landing' | 'pricing' | 'docs';
export type ConsoleTab = 'dashboard' | 'upscale' | 'generate' | 'reverse' | 'blend' | 'refine' | 'expand' | 'chat' | 'jobs' | 'keys' | 'billing' | 'settings';
