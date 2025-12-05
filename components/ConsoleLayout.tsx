import React from 'react';
import { 
  LayoutDashboard, Image, ScanLine, Layers, Edit, Maximize, MessageSquare, 
  Settings, CreditCard, Key, LogOut, ChevronRight, Plus, Scan
} from 'lucide-react';
import { ConsoleTab } from '../types';
import ImageGenerator from './ImageGenerator';
import PromptReverse from './PromptReverse';
import ProductBlend from './ProductBlend';
import ImageEditor from './ImageEditor';
import ImageExpander from './ImageExpander';
import ImageUpscaler from './ImageUpscaler';
import ChatInterface from './ChatInterface';

interface ConsoleLayoutProps {
  activeTab: ConsoleTab;
  onTabChange: (tab: ConsoleTab) => void;
  onLogout: () => void;
}

const ConsoleLayout: React.FC<ConsoleLayoutProps> = ({ activeTab, onTabChange, onLogout }) => {
  
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={onTabChange} />;
      case 'generate':
        return <ImageGenerator />;
      case 'reverse':
        return <PromptReverse />;
      case 'blend':
        return <ProductBlend />;
      case 'refine':
        return <ImageEditor />;
      case 'expand':
        return <ImageExpander />;
      case 'upscale':
        return <ImageUpscaler />;
      case 'chat':
        return <ChatInterface />;
      case 'jobs':
        return <JobsPlaceholder />;
      case 'keys':
        return <KeysPlaceholder />;
      case 'billing':
        return <BillingPlaceholder />;
      default:
        return <Dashboard onNavigate={onTabChange} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 text-primary font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col flex-shrink-0 z-20">
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
             <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center">
                 <span className="font-bold text-sm">YD</span>
             </div>
             <span className="font-medium tracking-tight">Console</span>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-8 custom-scrollbar">
            <div>
                <h3 className="text-[10px] uppercase tracking-widest text-gray-400 font-medium mb-3 pl-3">Overview</h3>
                <NavItem icon={<LayoutDashboard size={18} />} label="概览" active={activeTab === 'dashboard'} onClick={() => onTabChange('dashboard')} />
                <NavItem icon={<ScanLine size={18} />} label="任务列表" active={activeTab === 'jobs'} onClick={() => onTabChange('jobs')} />
            </div>

            <div>
                <h3 className="text-[10px] uppercase tracking-widest text-gray-400 font-medium mb-3 pl-3">Tools</h3>
                <NavItem icon={<Image size={18} />} label="灵感生图" active={activeTab === 'generate'} onClick={() => onTabChange('generate')} />
                <NavItem icon={<Scan size={18} />} label="提示词反推" active={activeTab === 'reverse'} onClick={() => onTabChange('reverse')} />
                <NavItem icon={<Layers size={18} />} label="产品溶图" active={activeTab === 'blend'} onClick={() => onTabChange('blend')} />
                <NavItem icon={<Edit size={18} />} label="智能精修" active={activeTab === 'refine'} onClick={() => onTabChange('refine')} />
                <NavItem icon={<Maximize size={18} />} label="AI 扩图" active={activeTab === 'expand'} onClick={() => onTabChange('expand')} />
                <NavItem icon={<MessageSquare size={18} />} label="无损放大" active={activeTab === 'upscale'} onClick={() => onTabChange('upscale')} />
                <NavItem icon={<MessageSquare size={18} />} label="智能助手" active={activeTab === 'chat'} onClick={() => onTabChange('chat')} />
            </div>

            <div>
                <h3 className="text-[10px] uppercase tracking-widest text-gray-400 font-medium mb-3 pl-3">Settings</h3>
                <NavItem icon={<Key size={18} />} label="API Keys" active={activeTab === 'keys'} onClick={() => onTabChange('keys')} />
                <NavItem icon={<CreditCard size={18} />} label="账单与套餐" active={activeTab === 'billing'} onClick={() => onTabChange('billing')} />
                <NavItem icon={<Settings size={18} />} label="系统设置" active={false} onClick={() => {}} />
            </div>
        </nav>

        <div className="p-4 border-t border-gray-100">
            <button onClick={onLogout} className="flex items-center gap-3 text-sm text-gray-500 hover:text-red-600 transition-colors w-full px-3 py-2 rounded-lg hover:bg-red-50">
                <LogOut size={18} />
                <span>退出登录</span>
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative custom-scrollbar bg-white">
          <div className="max-w-6xl mx-auto p-8 min-h-full">
            {renderContent()}
          </div>
      </main>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
    <button 
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
            active 
            ? 'bg-black text-white shadow-md' 
            : 'text-gray-500 hover:bg-gray-50 hover:text-black'
        }`}
    >
        {icon}
        <span>{label}</span>
        {active && <ChevronRight size={14} className="ml-auto opacity-50" />}
    </button>
);

const Dashboard: React.FC<{ onNavigate: (tab: ConsoleTab) => void }> = ({ onNavigate }) => (
    <div className="animate-fade-in space-y-8">
        <div>
            <h1 className="text-3xl font-medium tracking-tight mb-2">Welcome back, Creator</h1>
            <p className="text-gray-500 font-light">Here is what's happening with your projects today.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border border-gray-200 rounded-xl bg-white shadow-sm">
                <div className="text-sm uppercase tracking-widest text-gray-400 mb-2">Credits Remaining</div>
                <div className="text-3xl font-medium">8,450</div>
                <div className="text-xs text-green-600 mt-2 flex items-center gap-1">Refills on Nov 1</div>
            </div>
            <div className="p-6 border border-gray-200 rounded-xl bg-white shadow-sm">
                <div className="text-sm uppercase tracking-widest text-gray-400 mb-2">Total Generated</div>
                <div className="text-3xl font-medium">1,248</div>
                <div className="text-xs text-gray-400 mt-2">Images</div>
            </div>
            <div className="p-6 border border-gray-200 rounded-xl bg-white shadow-sm">
                <div className="text-sm uppercase tracking-widest text-gray-400 mb-2">API Usage</div>
                <div className="text-3xl font-medium">452</div>
                <div className="text-xs text-gray-400 mt-2">Requests this month</div>
            </div>
        </div>

        {/* Quick Actions */}
        <div>
            <h2 className="text-lg font-medium mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <QuickAction icon={<Image />} label="New Image" onClick={() => onNavigate('generate')} />
                <QuickAction icon={<Maximize />} label="Upscale" onClick={() => onNavigate('upscale')} />
                <QuickAction icon={<Edit />} label="Refine" onClick={() => onNavigate('refine')} />
                <QuickAction icon={<Plus />} label="New API Key" onClick={() => onNavigate('keys')} />
            </div>
        </div>

        {/* Recent Jobs Mockup */}
        <div>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium">Recent Activity</h2>
                <button onClick={() => onNavigate('jobs')} className="text-sm text-gray-500 hover:text-black">View all</button>
            </div>
            <div className="border border-gray-200 rounded-xl overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase text-xs tracking-wider">
                        <tr>
                            <th className="px-6 py-4 font-medium">Task ID</th>
                            <th className="px-6 py-4 font-medium">Type</th>
                            <th className="px-6 py-4 font-medium">Status</th>
                            <th className="px-6 py-4 font-medium">Time</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-mono text-gray-500">#task_8392</td>
                            <td className="px-6 py-4">Image Upscale (4x)</td>
                            <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">Completed</span></td>
                            <td className="px-6 py-4 text-gray-400">2 mins ago</td>
                        </tr>
                        <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-mono text-gray-500">#task_8391</td>
                            <td className="px-6 py-4">Product Blend</td>
                            <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">Completed</span></td>
                            <td className="px-6 py-4 text-gray-400">1 hour ago</td>
                        </tr>
                         <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-mono text-gray-500">#task_8388</td>
                            <td className="px-6 py-4">Prompt Reverse</td>
                            <td className="px-6 py-4"><span className="bg-red-50 text-red-600 px-2 py-1 rounded text-xs font-bold">Failed</span></td>
                            <td className="px-6 py-4 text-gray-400">3 hours ago</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);

const QuickAction: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void }> = ({ icon, label, onClick }) => (
    <button onClick={onClick} className="flex flex-col items-center justify-center gap-3 p-6 border border-gray-200 rounded-xl hover:border-black hover:shadow-md transition-all group bg-white">
        <div className="text-gray-400 group-hover:text-black transition-colors">{icon}</div>
        <span className="text-sm font-medium">{label}</span>
    </button>
);

// Placeholders for non-functional console pages
const JobsPlaceholder = () => (
    <div className="space-y-6 animate-fade-in">
        <h1 className="text-3xl font-medium tracking-tight">Task History</h1>
        <div className="p-12 text-center border border-dashed border-gray-300 rounded-2xl text-gray-400">
            No active tasks found. Start creating!
        </div>
    </div>
);

const KeysPlaceholder = () => (
    <div className="space-y-6 animate-fade-in">
        <div className="flex justify-between items-center">
             <h1 className="text-3xl font-medium tracking-tight">API Keys</h1>
             <button className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium">Create New Key</button>
        </div>
        <div className="border border-gray-200 rounded-xl overflow-hidden">
             <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                 <div>
                     <div className="font-medium">Default Key</div>
                     <div className="font-mono text-xs text-gray-400 mt-1">pk_live_51M...</div>
                 </div>
                 <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">Active</span>
             </div>
        </div>
    </div>
);

const BillingPlaceholder = () => (
    <div className="space-y-6 animate-fade-in">
        <h1 className="text-3xl font-medium tracking-tight">Billing & Plans</h1>
        <div className="p-8 border border-gray-200 rounded-xl bg-black text-white">
            <div className="text-sm text-gray-400 uppercase tracking-widest mb-2">Current Plan</div>
            <div className="text-4xl font-bold mb-4">Pro Plan</div>
            <div className="flex justify-between items-end">
                <div className="text-sm text-gray-400">Renews on Nov 1, 2024</div>
                <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-medium">Manage Subscription</button>
            </div>
        </div>
    </div>
);


export default ConsoleLayout;