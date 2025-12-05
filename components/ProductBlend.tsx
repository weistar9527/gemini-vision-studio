import React, { useState } from 'react';
import { Upload, Download, Loader2, Layers, Zap } from 'lucide-react';
import { blendImage } from '../services/geminiService';

const ProductBlend: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResultUrl(null);
    }
  };

  const handleBlend = async () => {
    if (!file || !prompt.trim() || isLoading) return;
    setIsLoading(true);
    setResultUrl(null);

    try {
      const url = await blendImage(file, prompt);
      setResultUrl(url);
    } catch (e) {
      console.error(e);
      alert('溶图失败，请重试');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col animate-slide-up">
       <div className="mb-8">
            <h2 className="text-4xl font-medium text-primary mb-2 tracking-tight">产品溶图</h2>
            <p className="text-primary-dim font-light">上传产品图，智能融合光影与背景。</p>
       </div>

       <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[500px]">
            {/* Input Side */}
            <div className="space-y-8 flex flex-col">
                <div className="relative flex-1 bg-surface border border-border hover:border-gray-400 transition-colors group cursor-pointer overflow-hidden min-h-[300px] rounded-xl shadow-sm">
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
                    />
                    {preview ? (
                        <img src={preview} alt="Product" className="w-full h-full object-contain p-8" />
                    ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                             <Layers size={32} strokeWidth={1} className="mb-4 opacity-50" />
                             <span className="text-xs uppercase tracking-widest font-medium">Upload Product Image</span>
                        </div>
                    )}
                     {preview && (
                        <div className="absolute top-4 right-4 z-10 bg-white/80 text-black text-xs px-2 py-1 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity rounded shadow-sm">
                            更换产品
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-4">
                     <label className="text-xs uppercase tracking-widest text-gray-400 font-medium">Scene Description</label>
                     <div className="flex gap-4">
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="描述产品所在的场景 (例如: 放在高级大理石桌面上，午后阳光，有植物投影)"
                            className="flex-1 bg-transparent border-b border-gray-200 py-3 text-black focus:outline-none focus:border-black transition-colors font-light min-h-[80px] resize-none placeholder-gray-400"
                        />
                     </div>
                     <button
                        onClick={handleBlend}
                        disabled={!file || !prompt.trim() || isLoading}
                        className="w-full py-4 bg-black text-white font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 mt-2 rounded shadow-lg"
                     >
                        {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Zap size={18} />}
                        <span className="text-sm uppercase tracking-widest">开始融合</span>
                     </button>
                </div>
            </div>

            {/* Output Side */}
            <div className="relative bg-surface border border-border flex items-center justify-center overflow-hidden min-h-[400px] rounded-xl shadow-sm">
                 {isLoading ? (
                     <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-1 bg-gray-200 overflow-hidden mb-2 rounded-full">
                            <div className="w-full h-full bg-black animate-[loading_1s_ease-in-out_infinite] origin-left"></div>
                        </div>
                        <p className="text-xs uppercase tracking-widest text-gray-400 font-medium">Blending Light & Shadow...</p>
                     </div>
                 ) : resultUrl ? (
                     <div className="relative w-full h-full group">
                        <img src={resultUrl} alt="Blended Result" className="w-full h-full object-contain" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                            <a 
                                href={resultUrl} 
                                download="blended-product.png"
                                className="bg-white text-black px-8 py-3 font-medium flex items-center gap-2 hover:bg-gray-100 transition-colors text-sm tracking-wide rounded shadow-lg"
                            >
                                <Download size={16} />
                                保存图片
                            </a>
                        </div>
                     </div>
                 ) : (
                     <div className="text-gray-300 flex flex-col items-center">
                        <Layers strokeWidth={1} size={48} className="mb-4 opacity-50" />
                        <span className="text-xs uppercase tracking-widest opacity-60 font-medium">Blended Result</span>
                     </div>
                 )}
            </div>
       </div>
    </div>
  );
};

export default ProductBlend;