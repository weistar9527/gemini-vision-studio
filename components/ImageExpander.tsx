import React, { useState } from 'react';
import { Upload, Download, Loader2, Maximize, Scan } from 'lucide-react';
import { editImage } from '../services/geminiService';

const ImageExpander: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [ratio, setRatio] = useState<string>('16:9');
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

  const handleExpand = async () => {
    if (!file || isLoading) return;
    setIsLoading(true);
    setResultUrl(null);

    try {
      // Using editImage as a proxy for expansion with a specific prompt technique
      // In a real scenario, this might use a specific outpainting endpoint or canvas manipulation
      const prompt = `Zoom out from this image to create a ${ratio} aspect ratio composition. Fill the new surrounding space seamlessly matching the style, lighting, and context of the original image.`;
      const url = await editImage(file, prompt);
      setResultUrl(url);
    } catch (e) {
      console.error(e);
      alert('扩图失败，请重试');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col animate-slide-up">
       <div className="mb-8">
            <h2 className="text-3xl font-medium text-primary mb-2 tracking-tight">AI 智能扩图</h2>
            <p className="text-primary-dim font-light">打破构图限制，自然延伸画面边界。</p>
       </div>

       <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[500px]">
            {/* Input Side */}
            <div className="space-y-6">
                <div className="relative aspect-[4/3] bg-surface border border-border hover:border-gray-400 transition-colors group cursor-pointer overflow-hidden rounded-xl shadow-sm">
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
                    />
                    {preview ? (
                        <div className="w-full h-full flex items-center justify-center p-8">
                             <img src={preview} alt="Original" className="max-w-full max-h-full object-contain shadow-md" />
                        </div>
                    ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                             <Scan size={32} strokeWidth={1} className="mb-4 opacity-50" />
                             <span className="text-xs uppercase tracking-widest font-medium">Upload Image to Expand</span>
                        </div>
                    )}
                </div>

                <div className="space-y-4">
                     <label className="text-xs uppercase tracking-widest text-gray-400 font-medium">Target Ratio</label>
                     <div className="flex gap-3">
                        {['16:9', '9:16', '4:3', '1:1'].map((r) => (
                             <button
                                key={r}
                                onClick={() => setRatio(r)}
                                className={`px-4 py-2 text-sm border transition-all ${
                                    ratio === r 
                                    ? 'border-black bg-black text-white' 
                                    : 'border-gray-200 text-gray-500 hover:border-black'
                                }`}
                             >
                                {r}
                             </button>
                        ))}
                     </div>
                     <button
                        onClick={handleExpand}
                        disabled={!file || isLoading}
                        className="w-full py-4 bg-black text-white font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 rounded shadow-lg disabled:opacity-50"
                     >
                        {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Maximize size={18} />}
                        <span className="text-sm uppercase tracking-widest">开始扩图</span>
                     </button>
                </div>
            </div>

            {/* Output Side */}
            <div className="relative bg-surface border border-border flex items-center justify-center overflow-hidden rounded-xl shadow-sm min-h-[400px]">
                 {isLoading ? (
                     <div className="flex flex-col items-center gap-4">
                        <div className="w-12 h-12 border-2 border-gray-200 border-t-black rounded-full animate-spin"></div>
                        <p className="text-xs uppercase tracking-widest text-gray-400 font-medium">Expanding Canvas...</p>
                     </div>
                 ) : resultUrl ? (
                     <div className="relative w-full h-full group">
                        <img src={resultUrl} alt="Expanded" className="w-full h-full object-contain" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                            <a 
                                href={resultUrl} 
                                download="expanded-image.png"
                                className="bg-white text-black px-8 py-3 font-medium flex items-center gap-2 hover:bg-gray-100 transition-colors text-sm tracking-wide rounded shadow-lg"
                            >
                                <Download size={16} />
                                保存结果
                            </a>
                        </div>
                     </div>
                 ) : (
                     <div className="text-gray-300 flex flex-col items-center">
                        <Maximize strokeWidth={1} size={48} className="mb-4 opacity-50" />
                        <span className="text-xs uppercase tracking-widest opacity-60 font-medium">Expanded Result</span>
                     </div>
                 )}
            </div>
       </div>
    </div>
  );
};

export default ImageExpander;