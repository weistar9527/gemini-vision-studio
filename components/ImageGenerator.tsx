import React, { useState } from 'react';
import { Download, Loader2, Image as ImageIcon, Wand2, Settings2 } from 'lucide-react';
import { generateImage } from '../services/geminiService';
import { IMAGE_SIZES } from '../constants';
import { ImageSize } from '../types';

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<ImageSize>('1K');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const result = await generateImage(prompt, size);
      setImageUrl(result);
    } catch (err) {
      console.error('Image generation error:', err);
      setError('生成失败，请稍后重试。');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (imageUrl) {
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = `gemini-gen-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
      {/* Controls Section */}
      <div className="lg:col-span-4 flex flex-col justify-center animate-slide-up" style={{animationDelay: '0.1s'}}>
        <h2 className="text-4xl font-medium text-primary mb-2 tracking-tight">灵感生图</h2>
        <p className="text-primary-dim mb-10 font-light">输入描述，将想象转化为现实。</p>
        
        <form onSubmit={handleGenerate} className="space-y-8">
          <div className="space-y-4">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="描述你想生成的画面..."
              className="w-full bg-transparent border-b border-gray-200 text-primary text-lg p-0 py-4 min-h-[120px] focus:outline-none focus:border-black transition-colors resize-none placeholder-gray-400 font-light leading-relaxed"
            />
          </div>

          <div className="space-y-4">
             <div className="flex items-center gap-2 text-gray-400 mb-2">
                <Settings2 size={14} />
                <span className="text-xs tracking-widest uppercase font-medium">Resolution</span>
             </div>
             <div className="flex gap-4">
                {IMAGE_SIZES.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setSize(option.value)}
                    className={`px-4 py-2 text-sm border transition-all duration-300 ${
                      size === option.value
                        ? 'border-black text-black font-medium bg-gray-50'
                        : 'border-gray-200 text-gray-400 hover:border-gray-400'
                    }`}
                  >
                    {option.value}
                  </button>
                ))}
             </div>
          </div>

          <button
            type="submit"
            disabled={!prompt.trim() || isLoading}
            className="group w-full py-4 bg-black text-white font-medium hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 mt-8 shadow-lg hover:shadow-xl rounded-lg"
          >
            {isLoading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Wand2 size={18} />
            )}
            <span className="tracking-widest uppercase text-sm">
                {isLoading ? '生成中...' : '开始生成'}
            </span>
          </button>
        </form>

        {error && (
          <div className="mt-6 p-4 border border-red-200 bg-red-50 text-red-600 text-sm rounded">
            {error}
          </div>
        )}
      </div>

      {/* Preview Section */}
      <div className="lg:col-span-8 h-full min-h-[500px] animate-slide-up" style={{animationDelay: '0.2s'}}>
        <div className="w-full h-full bg-surface border border-border relative flex items-center justify-center overflow-hidden group rounded-2xl">
          {isLoading ? (
            <div className="flex flex-col items-center">
                <div className="w-16 h-1 bg-gray-200 overflow-hidden mb-4 rounded-full">
                    <div className="w-full h-full bg-black animate-[loading_1s_ease-in-out_infinite] origin-left"></div>
                </div>
                <p className="text-gray-400 text-xs tracking-widest uppercase animate-pulse font-medium">Processing</p>
            </div>
          ) : imageUrl ? (
            <>
              <img 
                src={imageUrl} 
                alt="Generated" 
                className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                <button
                  onClick={handleDownload}
                  className="bg-white text-black px-8 py-3 font-medium flex items-center gap-2 hover:bg-gray-100 transition-colors tracking-wide text-sm rounded shadow-lg"
                >
                  <Download size={16} />
                  下载图片
                </button>
              </div>
            </>
          ) : (
            <div className="text-gray-300 flex flex-col items-center">
              <ImageIcon strokeWidth={1} size={64} className="mb-4 opacity-50" />
              <p className="text-sm font-medium tracking-widest uppercase opacity-60">Preview Area</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;