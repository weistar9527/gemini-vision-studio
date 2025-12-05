import React from 'react';
import { ArrowRight, Check, Image, Zap, Shield, Layout, Layers, ScanLine, Maximize2 } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onNavigate: (page: 'pricing' | 'docs') => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onNavigate }) => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h1 className="text-6xl md:text-7xl font-semibold tracking-tighter leading-[1.1] text-primary">
              一键 AI 高清<br/>
              放大图片
            </h1>
            <p className="text-xl text-primary-dim font-light leading-relaxed max-w-md">
              适配电商、设计、印刷场景。上传一张图，即刻调用 Liblib 顶级工作流，输出 2x/4x 影院级高清画质。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={onGetStarted}
                className="bg-primary text-white px-8 py-4 text-sm font-medium uppercase tracking-widest hover:bg-black/90 transition-all flex items-center justify-center gap-2 rounded-full"
              >
                立即免费试用 <ArrowRight size={16} />
              </button>
              <button 
                onClick={() => onNavigate('docs')}
                className="bg-surface text-primary px-8 py-4 text-sm font-medium uppercase tracking-widest hover:bg-surface-hover transition-all flex items-center justify-center rounded-full"
              >
                查看 API 文档
              </button>
            </div>
            <div className="flex items-center gap-6 pt-4 text-xs text-gray-400 uppercase tracking-widest">
                <span className="flex items-center gap-1"><Check size={12} /> 无需信用卡</span>
                <span className="flex items-center gap-1"><Check size={12} /> 10张免费额度</span>
                <span className="flex items-center gap-1"><Check size={12} /> API 接入支持</span>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-gray-100 to-transparent rounded-3xl transform rotate-3 scale-105 -z-10"></div>
            <div className="bg-white p-2 rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
                <img 
                    src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2670&auto=format&fit=crop" 
                    alt="Demo Interface" 
                    className="w-full h-auto rounded-xl"
                />
                <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur p-4 rounded-xl flex items-center justify-between border border-gray-200 shadow-lg">
                    <div>
                        <div className="text-xs uppercase tracking-widest text-gray-500 mb-1">Status</div>
                        <div className="flex items-center gap-2 text-green-600 font-medium text-sm">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            Upscaling Complete
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-xs uppercase tracking-widest text-gray-500 mb-1">Resolution</div>
                        <div className="text-primary font-medium text-sm">1024px → 4096px</div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-surface px-6">
        <div className="max-w-7xl mx-auto">
           <div className="mb-16">
               <h2 className="text-3xl font-medium tracking-tight mb-4">全链路视觉解决方案</h2>
               <p className="text-gray-500 max-w-2xl font-light">不仅仅是放大。从提示词反推到画面精修，我们提供完整的 AI 图像处理能力。</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               <FeatureBox 
                  icon={<ScanLine />} 
                  title="提示词反推" 
                  desc="上传参考图，AI 自动解析画面构成、光影与风格，一键生成专业的 Prompt。" 
               />
               <FeatureBox 
                  icon={<Maximize2 />} 
                  title="无损放大" 
                  desc="基于深度学习的超分辨率技术，最高支持 8K 输出，保留真实纹理细节。" 
               />
               <FeatureBox 
                  icon={<Layers />} 
                  title="智能溶图" 
                  desc="电商神器。将产品无缝融入任意背景，自动匹配透视与环境光。" 
               />
               <FeatureBox 
                  icon={<Layout />} 
                  title="AI 扩图" 
                  desc="打破构图局限。智能填充画面边缘，自然延伸场景，支持多种比例。" 
               />
               <FeatureBox 
                  icon={<Zap />} 
                  title="像素级精修" 
                  desc="通过自然语言指令修改局部细节。'把红衣服改成蓝色'，即刻实现。" 
               />
               <FeatureBox 
                  icon={<Shield />} 
                  title="企业级 API" 
                  desc="稳定、高并发的 API 接口，支持 Webhook 回调，轻松集成到您的 SaaS 中。" 
               />
           </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
              <h2 className="text-3xl font-medium tracking-tight">简单三步，即刻出图</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
               <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[1px] bg-gray-200 -z-10"></div>
               <Step 
                  num="01" 
                  title="上传图片" 
                  desc="支持 JPG, PNG, WebP 等主流格式，最大支持 50MB 文件。" 
               />
               <Step 
                  num="02" 
                  title="选择参数" 
                  desc="设置放大倍数 (2x/4x) 或输入编辑指令，选择输出风格。" 
               />
               <Step 
                  num="03" 
                  title="下载结果" 
                  desc="云端极速处理，通常仅需 3-5 秒。直接下载或通过 API 获取 URL。" 
               />
          </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-24 bg-primary text-white px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="space-y-6">
                  <h2 className="text-4xl font-medium tracking-tight">开始您的创作之旅</h2>
                  <p className="text-gray-400 font-light max-w-lg">
                      注册即送 10 积分。无需绑定支付方式。体验最先进的 Gemini 3 Pro 视觉能力。
                  </p>
                  <div className="flex gap-8 text-sm pt-4">
                       <div>
                           <div className="text-2xl font-bold mb-1">Free</div>
                           <div className="text-gray-400">10 Credits / Mon</div>
                       </div>
                       <div>
                           <div className="text-2xl font-bold mb-1">Pro</div>
                           <div className="text-gray-400">Unlimited Gen</div>
                       </div>
                       <div>
                           <div className="text-2xl font-bold mb-1">API</div>
                           <div className="text-gray-400">Pay as you go</div>
                       </div>
                  </div>
              </div>
              <div>
                  <button 
                    onClick={() => onNavigate('pricing')}
                    className="bg-white text-black px-8 py-4 rounded-full font-medium uppercase tracking-widest hover:bg-gray-100 transition-colors"
                  >
                      查看详细价格
                  </button>
              </div>
          </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 max-w-7xl mx-auto border-t border-gray-100">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-sm text-gray-400">
                  © 2024 Yan Dian Visual Tech. All rights reserved.
              </div>
              <div className="flex gap-8 text-sm font-medium text-gray-600">
                  <button onClick={() => onNavigate('docs')} className="hover:text-black">文档</button>
                  <button onClick={() => onNavigate('pricing')} className="hover:text-black">价格</button>
                  <a href="#" className="hover:text-black">关于我们</a>
                  <a href="#" className="hover:text-black">联系支持</a>
              </div>
          </div>
      </footer>
    </div>
  );
};

const FeatureBox: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
    <div className="p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-xl transition-all duration-300 group">
        <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
            {React.cloneElement(icon as React.ReactElement, { size: 24, strokeWidth: 1.5 })}
        </div>
        <h3 className="text-xl font-medium mb-3">{title}</h3>
        <p className="text-gray-500 font-light leading-relaxed text-sm">{desc}</p>
    </div>
);

const Step: React.FC<{ num: string; title: string; desc: string }> = ({ num, title, desc }) => (
    <div className="text-center bg-white p-6 relative">
        <div className="text-4xl font-bold text-gray-100 mb-6">{num}</div>
        <h3 className="text-xl font-medium mb-3">{title}</h3>
        <p className="text-gray-500 font-light leading-relaxed text-sm max-w-xs mx-auto">{desc}</p>
    </div>
);

export default LandingPage;