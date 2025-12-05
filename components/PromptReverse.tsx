import React, { useState } from 'react';
import { Upload, Copy, Check, ScanLine, Loader2, Image as ImageIcon } from 'lucide-react';
import { describeImage } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

const PromptReverse: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult('');
    }
  };

  const handleAnalyze = async () => {
    if (!file || isLoading) return;

    setIsLoading(true);
    setResult('');
    try {
      const text = await describeImage(file);
      setResult(text);
    } catch (error) {
      console.error(error);
      setResult('分析失败，请重试。');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 h-full">
      {/* Upload Column */}
      <div className="lg:col-span-5 flex flex-col justify-center animate-slide-up">
        <h2 className="text-4xl font-medium text-primary mb-2 tracking-tight">提示词反推</h2>
        <p className="text-primary-dim mb-10 font-light">上传图片，解析其背后的提示词密码。</p>

        <div className="relative group cursor-pointer">
            <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
            />
            <div className={`aspect-square w-full bg-surface border border-border flex flex-col items-center justify-center transition-all duration-500 overflow-hidden rounded-xl shadow-sm ${!file ? 'hover:border-gray-400' : ''}`}>
                {preview ? (
                    <img src={preview} alt="Preview" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                ) : (
                    <div className="text-gray-400 flex flex-col items-center group-hover:text-gray-600 transition-colors">
                        <Upload size={48} strokeWidth={1} className="mb-4 opacity-50" />
                        <span className="text-xs uppercase tracking-widest font-medium">Click to Upload</span>
                    </div>
                )}
            </div>
            
            {/* Button overlay when file is selected */}
            {file && !isLoading && !result && (
                <div className="absolute bottom-6 left-6 right-6 z-10">
                    <button 
                        onClick={(e) => {
                            e.stopPropagation(); // Prevent re-triggering file input
                            handleAnalyze();
                        }}
                        className="w-full py-4 bg-black text-white font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 rounded shadow-lg"
                    >
                        <ScanLine size={18} />
                        <span className="uppercase text-sm tracking-widest">开始分析</span>
                    </button>
                </div>
            )}
             {/* Change image overlay */}
             {file && (
                <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                     <div className="bg-white/80 backdrop-blur text-xs text-black px-3 py-1 border border-gray-200 rounded font-medium shadow-sm">
                         更换图片
                     </div>
                </div>
             )}
        </div>
      </div>

      {/* Result Column */}
      <div className="lg:col-span-7 flex flex-col justify-center h-full animate-slide-up" style={{animationDelay: '0.2s'}}>
        <div className="h-full max-h-[600px] border-l border-gray-100 pl-12 flex flex-col justify-center">
            {isLoading ? (
                 <div className="flex flex-col items-start gap-4">
                     <Loader2 size={32} className="animate-spin text-black" />
                     <p className="text-2xl font-light text-gray-400 animate-pulse">正在分析画面构成...</p>
                 </div>
            ) : result ? (
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <span className="text-xs uppercase tracking-widest text-gray-400 font-medium">Generated Prompt</span>
                        <button 
                            onClick={handleCopy}
                            className="flex items-center gap-2 text-xs uppercase tracking-widest text-black hover:text-gray-600 transition-colors font-medium"
                        >
                            {copied ? <Check size={14} /> : <Copy size={14} />}
                            {copied ? '已复制' : '复制文本'}
                        </button>
                    </div>
                    <div className="prose prose-lg max-w-none text-gray-700 font-light leading-relaxed">
                        <ReactMarkdown>{result}</ReactMarkdown>
                    </div>
                </div>
            ) : (
                <div className="text-gray-300 flex items-center gap-4">
                    <div className="w-12 h-[1px] bg-gray-200"></div>
                    <p className="font-light text-gray-400">等待分析结果</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default PromptReverse;