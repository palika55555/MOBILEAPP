
import React, { useState, useEffect } from 'react';
import { generateImage } from '../services/geminiService';
import { ImageSize, GeneratedImage } from '../types';
import { Sparkles, Download, Loader2, Info, WifiOff } from 'lucide-react';

interface ImageGeneratorProps {
  isOnline: boolean;
}

const ImageGenerator: React.FC<ImageGeneratorProps> = ({ isOnline }) => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<ImageSize>('1K');
  const [loading, setLoading] = useState(false);
  const [gallery, setGallery] = useState<GeneratedImage[]>([]);
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    const checkKey = async () => {
      if (typeof window.aistudio?.hasSelectedApiKey === 'function') {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
      } else {
        setHasKey(true);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if (typeof window.aistudio?.openSelectKey === 'function') {
      await window.aistudio.openSelectKey();
      setHasKey(true);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || loading || !isOnline) return;
    
    setLoading(true);
    try {
      const imageUrl = await generateImage(prompt, size);
      setGallery(prev => [{ url: imageUrl, prompt, size }, ...prev]);
      setPrompt('');
    } catch (err: any) {
      if (err?.message?.includes('Requested entity was not found')) {
         setHasKey(false);
      }
      alert('Failed to generate image. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  if (!hasKey) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-160px)] p-6 text-center">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-sm">
          <div className="bg-indigo-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Sparkles className="text-indigo-600" size={32} />
          </div>
          <h2 className="text-xl font-bold mb-2">Activation Required</h2>
          <p className="text-slate-500 text-sm mb-6">
            To use the advanced Gemini 3 Pro image generation, you must select a paid API key from your Google AI Studio account.
          </p>
          <button 
            onClick={handleSelectKey}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-colors"
          >
            Select API Key
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 pb-20">
      <header>
        <h1 className="text-2xl font-bold">Image Studio</h1>
        <p className="text-slate-500 text-sm">Create motivational workout visuals with AI.</p>
      </header>

      <div className={`bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-4 ${!isOnline ? 'opacity-70 grayscale-[0.5]' : ''}`}>
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Visual Prompt</label>
          <textarea
            value={prompt}
            disabled={!isOnline}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={isOnline ? "e.g., A minimalist gym scene..." : "Offline - Prompting disabled"}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none min-h-[80px]"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Resolution</label>
          <div className="flex gap-2">
            {(['1K', '2K', '4K'] as ImageSize[]).map((s) => (
              <button
                key={s}
                disabled={!isOnline}
                onClick={() => setSize(s)}
                className={`flex-1 py-2 rounded-lg font-bold text-xs border transition-all ${
                  size === s 
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                    : 'bg-white border-slate-200 text-slate-600'
                } disabled:opacity-50`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={!prompt.trim() || loading || !isOnline}
          className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:bg-slate-400"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              Generating...
            </>
          ) : (
            <>
              {!isOnline && <WifiOff size={18} />}
              {isOnline ? <Sparkles size={18} /> : "Offline"}
              {isOnline ? "Generate Image" : "Reconnect to Generate"}
            </>
          )}
        </button>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Your Creations</h3>
        {gallery.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl">
            <p className="text-slate-400 text-sm">No images generated yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {gallery.map((img, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 group">
                <div className="relative aspect-square">
                  <img src={img.url} alt={img.prompt} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-full font-bold">
                    {img.size}
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div className="flex-1 mr-4">
                    <p className="text-sm text-slate-800 font-medium line-clamp-2">{img.prompt}</p>
                  </div>
                  <button 
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = img.url;
                      link.download = `fitgemini-${i}.png`;
                      link.click();
                    }}
                    className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
                  >
                    <Download size={18} className="text-slate-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageGenerator;
