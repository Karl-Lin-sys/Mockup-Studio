import { useState } from 'react';
import { Key, AlertCircle } from 'lucide-react';

export function ApiKeyPrompt({ onKeySelected }: { onKeySelected: () => void }) {
  const [error, setError] = useState("");

  const handleSelectKey = async () => {
    try {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      onKeySelected();
    } catch (err: any) {
      setError(err.message || "Failed to select API key");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-zinc-900 rounded-2xl p-8 shadow-2xl border border-zinc-800 text-center">
        <div className="w-16 h-16 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <Key className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-4">API Key Required</h1>
        <p className="text-zinc-400 mb-8">
          To generate high-quality logos using Gemini 3 Pro Image, you need to select a Google Cloud API key with billing enabled.
        </p>
        
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-6 flex items-start text-left">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5 mr-3" />
            <p className="text-sm text-red-400">{error}</p>
          </div>
        )}

        <button
          onClick={handleSelectKey}
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-medium py-3 px-4 rounded-xl transition-colors"
        >
          Select API Key
        </button>
        
        <p className="text-xs text-zinc-500 mt-6">
          <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="underline hover:text-zinc-400">
            Learn more about billing
          </a>
        </p>
      </div>
    </div>
  );
}
