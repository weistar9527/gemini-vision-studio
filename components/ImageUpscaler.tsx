import React, { useState, useEffect } from 'react';
import { Upload, ArrowRight, Check, AlertCircle, Loader2, Maximize2 } from 'lucide-react';
import { uploadForUpscale, checkUpscaleStatus } from '../services/upscaleService';

const ImageUpscaler: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [taskId, setTaskId] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'processing' | 'finished' | 'failed'>('idle');
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let pollInterval: number;

    if (taskId && status === 'processing') {
      pollInterval = window.setInterval(async () => {
        try {
          const res = await checkUpscaleStatus(taskId);
          if (res.status === 'finished' && res.resultUrl) {
            setResultUrl(res.resultUrl);
            setStatus('finished');
          } else if (res.status === 'failed') {
            setStatus('failed');
            setError(res.error || 'Upscale failed');
          }
        } catch (e) {
            console.error(e);
        }
      }, 2000);
    }

    return () => clearInterval(pollInterval);
  }, [taskId, status]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setTaskId(null);
      setStatus('idle');
      setResultUrl(null);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setStatus('uploading');
    setError(null);

    try {
      const res = await uploadForUpscale(file, 4);
      setTaskId(res.taskId);
      setStatus('processing');
    } catch (err: any) {
      setStatus('failed');
      setError(err.message || 'Upload failed');
    }
  };

  return (
    <div className="h-full flex flex-col animate-slide-up">
       <div className="mb-12 text-center lg:text-left">
            <h2 className="text-4xl font-medium text-primary mb-2 tracking-tight">画质无损放大</h2>
            <p className="text-primary-dim font-light">4倍超分辨率重塑，重现毫厘毕现的细节。</p>
       </div>

       <div className="flex-1 flex flex-col lg:flex-row gap-8 items-center justify-center">
          
          {/* Source Image */}
          <div className="w-full max-w-md aspect-[3/4] relative group cursor-pointer border border-border bg-surface overflow-hidden rounded-xl shadow-sm">
             <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
                disabled={status === 'processing' || status === 'uploading'}
              />
              {preview ? (
                 <img src={preview} alt="Original" className="w-full h-full object-contain" />
              ) : (
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                     <Upload size={48} strokeWidth={1} className="mb-6 opacity-50" />
                     <span className="text-xs uppercase tracking-widest font-medium">Upload Image</span>
                 </div>
              )}
              {file && status === 'idle' && (
                 <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10 backdrop-blur-sm">
                     <p className="text-white text-sm font-medium">更换图片</p>
                 </div>
              )}
          </div>

          {/* Action / Arrow */}
          <div className="flex flex-col items-center gap-4">
             {status === 'idle' && (
                <button 
                    onClick={handleUpload}
                    disabled={!file}
                    className="w-16 h-16 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition-transform disabled:opacity-20 disabled:scale-100 shadow-lg"
                >
                    <ArrowRight size={24} />
                </button>
             )}
             {(status === 'uploading' || status === 'processing') && (
                 <div className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center bg-white shadow-lg">
                     <Loader2 size={24} className="animate-spin text-black" />
                 </div>
             )}
              {status === 'finished' && (
                 <div className="w-16 h-16 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg">
                     <Check size={24} />
                 </div>
             )}
              {status === 'failed' && (
                 <div className="w-16 h-16 rounded-full border border-red-200 bg-red-50 text-red-500 flex items-center justify-center shadow-lg">
                     <AlertCircle size={24} />
                 </div>
             )}
          </div>

          {/* Result Image */}
          <div className="w-full max-w-md aspect-[3/4] border border-border bg-surface relative flex items-center justify-center overflow-hidden rounded-xl shadow-sm">
              {resultUrl ? (
                  <div className="relative w-full h-full group">
                      <img src={resultUrl} alt="Upscaled" className="w-full h-full object-contain" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                          <a 
                             href={resultUrl}
                             target="_blank"
                             rel="noreferrer"
                             className="bg-white text-black px-8 py-3 font-medium hover:bg-gray-100 transition-colors text-sm uppercase tracking-widest rounded shadow-lg"
                          >
                             Download 4K
                          </a>
                      </div>
                  </div>
              ) : (
                  <div className="text-gray-300 flex flex-col items-center">
                      <Maximize2 strokeWidth={1} size={48} className="mb-6 opacity-50" />
                      <span className="text-xs uppercase tracking-widest opacity-60 font-medium">4x Result</span>
                  </div>
              )}
          </div>

       </div>
    </div>
  );
};

export default ImageUpscaler;