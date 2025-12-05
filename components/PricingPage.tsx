import React from 'react';
import { Check, X } from 'lucide-react';

const PricingPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto animate-fade-in">
        <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">选择适合您的方案</h1>
            <p className="text-gray-500 font-light text-lg">灵活的计费方式，满足个人创作者到企业级应用的需求。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Free Tier */}
            <div className="border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-shadow bg-white">
                <div className="text-xs uppercase tracking-widest text-gray-400 font-medium mb-4">Starter</div>
                <div className="text-4xl font-bold mb-2">Free</div>
                <div className="text-gray-400 text-sm mb-8">永久免费，适合体验</div>
                
                <button className="w-full py-3 border border-gray-200 rounded-lg font-medium hover:border-black hover:bg-gray-50 transition-colors mb-8">
                    当前方案
                </button>

                <ul className="space-y-4 text-sm text-gray-600">
                    <li className="flex items-center gap-3"><Check size={16} className="text-green-500" /> 每月 10 积分</li>
                    <li className="flex items-center gap-3"><Check size={16} className="text-green-500" /> 支持标准生成与放大</li>
                    <li className="flex items-center gap-3"><Check size={16} className="text-green-500" /> 社区支持</li>
                    <li className="flex items-center gap-3 text-gray-300"><X size={16} /> API 访问</li>
                    <li className="flex items-center gap-3 text-gray-300"><X size={16} /> 商业授权</li>
                </ul>
            </div>

            {/* Pro Tier */}
            <div className="border border-black rounded-2xl p-8 shadow-2xl bg-black text-white transform md:-translate-y-4">
                <div className="text-xs uppercase tracking-widest text-gray-400 font-medium mb-4 flex justify-between">
                    <span>Professional</span>
                    <span className="text-yellow-500">Most Popular</span>
                </div>
                <div className="text-4xl font-bold mb-2">¥99 <span className="text-lg font-normal text-gray-500">/ 月</span></div>
                <div className="text-gray-400 text-sm mb-8">适合专业设计师与摄影师</div>
                
                <button className="w-full py-3 bg-white text-black rounded-lg font-medium hover:bg-gray-100 transition-colors mb-8">
                    立即订阅
                </button>

                <ul className="space-y-4 text-sm text-gray-300">
                    <li className="flex items-center gap-3"><Check size={16} className="text-white" /> 每月 1000 积分</li>
                    <li className="flex items-center gap-3"><Check size={16} className="text-white" /> 优先队列处理</li>
                    <li className="flex items-center gap-3"><Check size={16} className="text-white" /> 解锁 4K 超清放大</li>
                    <li className="flex items-center gap-3"><Check size={16} className="text-white" /> 商业授权许可</li>
                    <li className="flex items-center gap-3"><Check size={16} className="text-white" /> 基础 API 访问 (1 QPS)</li>
                </ul>
            </div>

            {/* Enterprise Tier */}
            <div className="border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-shadow bg-white">
                <div className="text-xs uppercase tracking-widest text-gray-400 font-medium mb-4">Enterprise</div>
                <div className="text-4xl font-bold mb-2">Custom</div>
                <div className="text-gray-400 text-sm mb-8">针对大规模业务场景</div>
                
                <button className="w-full py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors mb-8">
                    联系销售
                </button>

                <ul className="space-y-4 text-sm text-gray-600">
                    <li className="flex items-center gap-3"><Check size={16} className="text-green-500" /> 自定义积分额度</li>
                    <li className="flex items-center gap-3"><Check size={16} className="text-green-500" /> 专属高并发 API</li>
                    <li className="flex items-center gap-3"><Check size={16} className="text-green-500" /> 私有化部署支持</li>
                    <li className="flex items-center gap-3"><Check size={16} className="text-green-500" /> 24/7 专属技术支持</li>
                    <li className="flex items-center gap-3"><Check size={16} className="text-green-500" /> 团队协作与权限管理</li>
                </ul>
            </div>
        </div>
    </div>
  );
};

export default PricingPage;