import { useState, useEffect } from 'react';
import { ApiKeyPrompt } from './components/ApiKeyPrompt';
import { Sidebar } from './components/Sidebar';
import { MockupCanvas } from './components/MockupCanvas';

export default function App() {
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [product, setProduct] = useState<string>('tshirt');
  const [logoScale, setLogoScale] = useState<number>(1);
  const [logoRotation, setLogoRotation] = useState<number>(0);
  const [blendMode, setBlendMode] = useState<string>('multiply');

  useEffect(() => {
    const checkKey = async () => {
      try {
        // @ts-ignore
        const has = await window.aistudio?.hasSelectedApiKey();
        setHasKey(!!has);
      } catch (e) {
        // If not in AI Studio environment, we can just bypass or handle differently
        // For now, assume false if error
        setHasKey(false);
      }
    };
    checkKey();
  }, []);

  if (hasKey === null) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-500">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p>Loading Mockup Studio...</p>
        </div>
      </div>
    );
  }

  if (!hasKey) {
    return <ApiKeyPrompt onKeySelected={() => setHasKey(true)} />;
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex overflow-hidden font-sans">
      <Sidebar 
        logoUrl={logoUrl}
        setLogoUrl={setLogoUrl}
        product={product}
        setProduct={setProduct}
        logoScale={logoScale}
        setLogoScale={setLogoScale}
        logoRotation={logoRotation}
        setLogoRotation={setLogoRotation}
        blendMode={blendMode}
        setBlendMode={setBlendMode}
      />
      <main className="flex-1 relative flex items-center justify-center bg-zinc-900/50">
        <MockupCanvas 
          logoUrl={logoUrl} 
          product={product} 
          logoScale={logoScale}
          logoRotation={logoRotation}
          blendMode={blendMode}
        />
      </main>
    </div>
  );
}
