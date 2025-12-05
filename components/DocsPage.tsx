import React from 'react';
import { Terminal, Copy } from 'lucide-react';

const DocsPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col md:flex-row gap-12 animate-fade-in">
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-8">
            <div>
                <h3 className="font-medium mb-4 text-sm uppercase tracking-widest">Getting Started</h3>
                <ul className="space-y-2 text-sm text-gray-500">
                    <li className="text-black font-medium border-l-2 border-black pl-3 -ml-3">Overview</li>
                    <li className="hover:text-black cursor-pointer">Authentication</li>
                    <li className="hover:text-black cursor-pointer">Rate Limits</li>
                </ul>
            </div>
            <div>
                <h3 className="font-medium mb-4 text-sm uppercase tracking-widest">Endpoints</h3>
                <ul className="space-y-2 text-sm text-gray-500">
                    <li className="hover:text-black cursor-pointer">Generate Image</li>
                    <li className="hover:text-black cursor-pointer">Upscale Image</li>
                    <li className="hover:text-black cursor-pointer">Edit Image</li>
                </ul>
            </div>
        </div>

        {/* Content */}
        <div className="flex-1 max-w-3xl">
            <h1 className="text-4xl font-medium tracking-tight mb-6">API Documentation</h1>
            <p className="text-gray-500 text-lg font-light leading-relaxed mb-12">
                Integrate Yan Dian Visual's powerful AI capabilities directly into your applications. 
                Our API allows you to perform image generation, upscaling, and editing programmatically.
            </p>

            <div className="space-y-12">
                {/* Authentication */}
                <section>
                    <h2 className="text-2xl font-medium mb-4">Authentication</h2>
                    <p className="text-gray-500 font-light mb-4">
                        All API requests must include your API key in the <code>Authorization</code> header.
                    </p>
                    <div className="bg-gray-900 rounded-lg p-4 text-gray-300 font-mono text-sm overflow-x-auto">
                        Authorization: Bearer YOUR_API_KEY
                    </div>
                </section>

                {/* Upscale Endpoint */}
                <section>
                    <h2 className="text-2xl font-medium mb-4 flex items-center gap-3">
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded font-bold">POST</span>
                        /v1/upscale
                    </h2>
                    <p className="text-gray-500 font-light mb-6">
                        Creates an upscale task for a given image. Supports 2x and 4x scaling.
                    </p>

                    <h3 className="font-medium mb-2 text-sm">Request Body</h3>
                    <table className="w-full text-sm text-left mb-6">
                        <thead className="text-gray-400 border-b border-gray-200">
                            <tr>
                                <th className="py-2">Field</th>
                                <th className="py-2">Type</th>
                                <th className="py-2">Description</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-600">
                            <tr className="border-b border-gray-100">
                                <td className="py-3 font-mono text-black">image</td>
                                <td className="py-3">file</td>
                                <td className="py-3">The image file to upscale (multipart/form-data).</td>
                            </tr>
                            <tr className="border-b border-gray-100">
                                <td className="py-3 font-mono text-black">scale</td>
                                <td className="py-3">number</td>
                                <td className="py-3">Upscale factor. 2 or 4. Default is 4.</td>
                            </tr>
                        </tbody>
                    </table>

                    <div className="relative group">
                         <div className="absolute top-4 right-4 text-gray-500 hover:text-white cursor-pointer">
                             <Copy size={16} />
                         </div>
                         <div className="bg-gray-900 rounded-lg p-6 text-gray-300 font-mono text-sm overflow-x-auto">
                            <div className="flex items-center gap-2 mb-4 text-gray-500 border-b border-gray-700 pb-2">
                                <Terminal size={14} />
                                <span>cURL Example</span>
                            </div>
<pre>{`curl -X POST https://api.yandian.visual/v1/upscale \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -F "image=@/path/to/image.jpg" \\
  -F "scale=4"`}</pre>
                         </div>
                    </div>
                </section>
            </div>
        </div>
    </div>
  );
};

export default DocsPage;