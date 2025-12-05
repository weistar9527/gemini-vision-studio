import React, { useState } from 'react';
import { Upload, Download, Loader2, ArrowRight, Edit, Wand2 } from 'lucide-react';
import { editImage } from '../services/geminiService';

const ImageEditor: React.FC = () => {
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

  const handleEdit = async () => {
    if (!file || !prompt.trim() || isLoading) return;
    setIsLoading(true);
    setResultUrl(null);

    try {
      const url = await editImage(file, prompt);
      setResultUrl(url);
    } catch (e) {
      console.error(e);
      alert('编辑失败，请重试');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col animate-slide-up">
       <div className="mb-8">
            <h2 className="text-4xl font-medium text-primary mb-2 tracking-tight">智能精修</h2>
            <p className="text-primary-dim font-light">通过文字指令，精准修改画面细节。</p>
       </div>

       <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[500px]">
            {/* Input Side */}
            <div className="space-y-6">
                <div className="relative aspect-video bg-surface border border-border hover:border-gray-400 transition-colors group cursor-pointer overflow-hidden rounded-xl shadow-sm">
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
                    />
                    {preview ? (
                        <img src={preview} alt="Original" className="w-full h-full object-contain" />
                    ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                             <Upload size={32} strokeWidth={1} className="mb-4 opacity-50" />
                             <span className="text-xs uppercase tracking-widest font-medium">Upload Reference Image</span>
                        </div>
                    )}
                     {preview && (
                        <div className="absolute top-4 right-4 z-10 bg-white/80 text-black text-xs px-2 py-1 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity rounded shadow-sm">
                            更换原图
                        </div>
                    )}
                </div>

                <div className="flex gap-4">
                     <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="请输入修改指令 (例如: 把背景换成雪山)"
                        className="flex-1 bg-transparent border-b border-gray-200 py-3 text-black focus:outline-none focus:border-black transition-colors font-light placeholder-gray-400"
                     />
                     <button
                        onClick={handleEdit}
                        disabled={!file || !prompt.trim() || isLoading}
                        className="bg-black text-white px-6 py-2 disabled:opacity-50 hover:bg-gray-800 transition-colors font-medium flex items-center gap-2 rounded shadow-md"
                     >
                        {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
                        <span className="text-sm uppercase tracking-wider">执行</span>
                     </button>
                </div>
            </div>

            {/* Output Side */}
            <div className="relative bg-surface border border-border flex items-center justify-center overflow-hidden rounded-xl shadow-sm">
                 {isLoading ? (
                     <div className="flex flex-col items-center gap-4">
                        <div className="w-12 h-12 border border-t-black rounded-full animate-spin"></div>
                        <p className="text-xs uppercase tracking-widest text-gray-400 font-medium">Refining...</p>
                     </div>
                 ) : resultUrl ? (
                     <div className="relative w-full h-full group">
                        <img src={resultUrl} alt="Edited" className="w-full h-full object-contain" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                            <a 
                                href={resultUrl} 
                                download="edited-image.png"
                                className="bg-white text-black px-6 py-3 font-medium flex items-center gap-2 hover:bg-gray-100 transition-colors text-sm tracking-wide rounded shadow-lg"
                            >
                                <Download size={16} />
                                保存图片
                            </a>
                        </div>
                     </div>
                 ) : (
                     <div className="text-gray-300 flex flex-col items-center">
                        <Edit strokeWidth={1} size={48} className="mb-4 opacity-50" />
                        <span className="text-xs uppercase tracking-widest opacity-60 font-medium">Modified Result</span>
                     </div>
                 )}
            </div>
       </div>
    </div>
  );
};

export default ImageEditor;