import { API_ENDPOINTS } from '../constants';
import { UpscaleTaskResponse, UpscaleStatusResponse } from '../types';

export const uploadForUpscale = async (file: File, scale: number = 4): Promise<UpscaleTaskResponse> => {
  const formData = new FormData();
  formData.append('image', file);
  formData.append('scale', scale.toString());

  const response = await fetch(API_ENDPOINTS.UPSCALE_CREATE, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.statusText}`);
  }

  return response.json();
};

export const checkUpscaleStatus = async (taskId: string): Promise<UpscaleStatusResponse> => {
  const response = await fetch(API_ENDPOINTS.UPSCALE_STATUS(taskId), {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error(`Status check failed: ${response.statusText}`);
  }

  return response.json();
};