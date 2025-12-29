
import React, { useState } from 'react';
import { Sparkles, Download, Loader2, Image as ImageIcon } from 'lucide-react';
import { generateMusicalImage } from '../services/gemini';
import { ImageSize } from '../types';

const SIZES: ImageSize[] = [
  { label: '1K', value: '1K' },
  { label: '2K', value: '2K' },
  { label: '4K', value: '4K' }
];

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<ImageSize['value']>('1K');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true);
    setError(null);
    try {
      const url = await generateMusicalImage(prompt, size);
      setImageUrl(url);
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setError("API Key Error: Please re-select your AI Studio API key.");
        // Call the parent handler if passed, or just warn
        window.aistudio.openSelectKey();
      } else {
        setError("Failed to generate image. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="text-amber-400" size={28} />
          <h2 className="text-2xl font-bold text-white">Musical Visionary</h2>
        </div>

        <p className="text-slate-400 mb-6">
          Describe a musical concept, an instrument, or a mood, and our AI will visualize it in high definition.
        </p>

        <div className="space-y-4">
          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder="e.g., A surreal landscape where the clouds are shaped like musical notes, sunset colors, oil painting style..."
            className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 h-32 resize-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-slate-400">Resolution:</span>
              <div className="flex gap-2">
                {SIZES.map(s => (
                  <button
                    key={s.value}
                    onClick={() => setSize(s.value)}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                      size === s.value
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="flex items-center gap-2 px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
              {loading ? 'Generating...' : 'Generate Art'}
            </button>
          </div>
          {error && <p className="text-rose-400 text-sm mt-2">{error}</p>}
        </div>
      </div>

      <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl min-h-[400px] flex items-center justify-center relative">
        {imageUrl ? (
          <>
            <img src={imageUrl} alt="Generated Art" className="w-full h-auto object-contain" />
            <a
              href={imageUrl}
              download="musical-art.png"
              className="absolute top-4 right-4 p-3 bg-black/50 hover:bg-black/80 backdrop-blur-md rounded-full text-white transition-all"
            >
              <Download size={20} />
            </a>
          </>
        ) : (
          <div className="text-center p-12">
            <div className="inline-block p-6 bg-slate-800 rounded-full mb-4 text-slate-600">
              <ImageIcon size={48} />
            </div>
            <p className="text-slate-500 font-medium">Your artistic creation will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageGenerator;
