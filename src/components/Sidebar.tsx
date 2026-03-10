import { useState, useRef } from 'react';
import { Upload, Wand2, Image as ImageIcon, SlidersHorizontal, Loader2 } from 'lucide-react';
import { generateLogo } from '../lib/gemini';
import { PRODUCTS, BLEND_MODES } from '../constants';

export function Sidebar({ 
  logoUrl, setLogoUrl, 
  product, setProduct,
  logoScale, setLogoScale,
  logoRotation, setLogoRotation,
  blendMode, setBlendMode
}: any) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<'1K' | '2K' | '4K'>('1K');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setLogoUrl(url);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    try {
      const url = await generateLogo(prompt, size);
      setLogoUrl(url);
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Failed to generate logo");
      if (error.message?.includes("Requested entity was not found")) {
        // @ts-ignore
        await window.aistudio?.openSelectKey();
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="w-80 bg-zinc-950 border-r border-zinc-800 flex flex-col h-screen overflow-y-auto shrink-0">
      <div className="p-6 border-b border-zinc-800 sticky top-0 bg-zinc-950/90 backdrop-blur-sm z-10">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <ImageIcon className="w-6 h-6 text-indigo-400" />
          Mockup Studio
        </h2>
      </div>

      <div className="p-6 space-y-8">
        {/* Logo Source Section */}
        <section className="space-y-4">
          <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">1. Your Logo</h3>
          
          {/* Upload */}
          <div className="space-y-2">
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileUpload}
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              Upload Image
            </button>
          </div>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-zinc-800"></div>
            <span className="flex-shrink-0 mx-4 text-zinc-600 text-xs uppercase font-medium">OR GENERATE</span>
            <div className="flex-grow border-t border-zinc-800"></div>
          </div>

          {/* Generate */}
          <div className="space-y-3 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50">
            <div className="space-y-1">
              <label className="text-xs text-zinc-400 font-medium">Prompt</label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A minimalist geometric fox logo, vector style, white background..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 resize-none h-24"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-xs text-zinc-400 font-medium">Resolution</label>
              <select 
                value={size}
                onChange={(e) => setSize(e.target.value as any)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="1K">1K (Fastest)</option>
                <option value="2K">2K (High Quality)</option>
                <option value="4K">4K (Ultra HD)</option>
              </select>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/50 disabled:cursor-not-allowed text-white py-2.5 px-4 rounded-xl transition-colors font-medium cursor-pointer"
            >
              {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
              {isGenerating ? 'Generating...' : 'Generate Logo'}
            </button>
          </div>
        </section>

        {/* Product Selection */}
        <section className="space-y-4">
          <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">2. Select Product</h3>
          <div className="grid grid-cols-2 gap-2">
            {PRODUCTS.map(p => (
              <button
                key={p.id}
                onClick={() => setProduct(p.id)}
                className={`p-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                  product === p.id 
                    ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300' 
                    : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </section>

        {/* Adjustments */}
        <section className="space-y-4">
          <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4" />
            3. Adjustments
          </h3>
          
          <div className="space-y-5 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50">
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-xs text-zinc-400 font-medium">Scale</label>
                <span className="text-xs text-zinc-500 font-mono">{Math.round(logoScale * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="0.1" max="3" step="0.05"
                value={logoScale}
                onChange={(e) => setLogoScale(parseFloat(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-xs text-zinc-400 font-medium">Rotation</label>
                <span className="text-xs text-zinc-500 font-mono">{logoRotation}°</span>
              </div>
              <input 
                type="range" 
                min="-180" max="180" step="1"
                value={logoRotation}
                onChange={(e) => setLogoRotation(parseFloat(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs text-zinc-400 font-medium">Blend Mode</label>
              <select 
                value={blendMode}
                onChange={(e) => setBlendMode(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                {BLEND_MODES.map(mode => (
                  <option key={mode.id} value={mode.id}>{mode.name}</option>
                ))}
              </select>
              <p className="text-[10px] text-zinc-500 mt-1">
                Tip: Use "Multiply" to remove white backgrounds on light products.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
