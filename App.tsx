
import React, { useState, useEffect } from 'react';
import { Music, MessageSquare, Image as ImageIcon, Key, HelpCircle, ChevronRight, Settings } from 'lucide-react';
import { AppTab, MusicalKey, ScaleType } from './types';
import { NOTES, SCALES, CHORDS } from './constants';
import Piano from './components/Piano';
import CircleOfFifths from './components/CircleOfFifths';
import TheoryChat from './components/TheoryChat';
import ImageGenerator from './components/ImageGenerator';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.VISUALIZER);
  const [hasKey, setHasKey] = useState(false);
  const [selectedRoot, setSelectedRoot] = useState<MusicalKey>('C');
  const [selectedScale, setSelectedScale] = useState<ScaleType>('Major');
  const [isChordMode, setIsChordMode] = useState(false);
  const [selectedChord, setSelectedChord] = useState<string>('Major');

  useEffect(() => {
    const checkKey = async () => {
      const exists = await window.aistudio.hasSelectedApiKey();
      setHasKey(exists);
    };
    checkKey();
  }, []);

  const handleKeySelect = async () => {
    await window.aistudio.openSelectKey();
    setHasKey(true); // Assume success per instructions
  };

  const getActiveNotes = (): MusicalKey[] => {
    const rootIndex = NOTES.indexOf(selectedRoot);
    const intervals = isChordMode ? CHORDS[selectedChord] : SCALES[selectedScale];
    if (!intervals) return [selectedRoot];
    
    return intervals.map(interval => {
      const noteIndex = (rootIndex + interval) % 12;
      return NOTES[noteIndex];
    });
  };

  if (!hasKey) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
        <div className="max-w-md w-full bg-slate-900 p-10 rounded-3xl border border-slate-800 shadow-2xl text-center">
          <div className="w-20 h-20 bg-indigo-600/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Key className="text-indigo-400" size={40} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Harmoniq Studio</h1>
          <p className="text-slate-400 mb-8 leading-relaxed">
            To unlock the full potential of AI-powered music theory and high-resolution art generation, please select your Google AI Studio API key.
          </p>
          <button
            onClick={handleKeySelect}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2"
          >
            Connect API Key <ChevronRight size={20} />
          </button>
          <p className="mt-6 text-xs text-slate-500">
            Requires a paid GCP project. <a href="https://ai.google.dev/gemini-api/docs/billing" className="text-indigo-400 underline" target="_blank">View Billing Info</a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-slate-900 border-r border-slate-800 p-6 flex flex-col gap-8">
        <div className="flex items-center gap-3 px-2">
          <div className="p-2 bg-indigo-600 rounded-lg">
            <Music className="text-white" size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white font-serif">Harmoniq</h1>
        </div>

        <nav className="flex flex-col gap-2">
          <button
            onClick={() => setActiveTab(AppTab.VISUALIZER)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
              activeTab === AppTab.VISUALIZER ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800'
            }`}
          >
            <Music size={20} />
            Visualizer
          </button>
          <button
            onClick={() => setActiveTab(AppTab.CHAT)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
              activeTab === AppTab.CHAT ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800'
            }`}
          >
            <MessageSquare size={20} />
            Theory Mentor
          </button>
          <button
            onClick={() => setActiveTab(AppTab.IMAGEN)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
              activeTab === AppTab.IMAGEN ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800'
            }`}
          >
            <ImageIcon size={20} />
            Art Generator
          </button>
        </nav>

        <div className="mt-auto space-y-4">
          <div className="p-4 bg-slate-800 rounded-2xl">
            <div className="flex items-center gap-2 text-slate-400 mb-2">
              <Settings size={16} />
              <span className="text-xs font-bold uppercase">Settings</span>
            </div>
            <button
              onClick={handleKeySelect}
              className="w-full py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs font-semibold transition-colors"
            >
              Update API Key
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">
              {activeTab === AppTab.VISUALIZER && "Scale & Chord Explorer"}
              {activeTab === AppTab.CHAT && "Ask a Theory Expert"}
              {activeTab === AppTab.IMAGEN && "Musical Image Generation"}
            </h2>
            <p className="text-slate-400">
              {activeTab === AppTab.VISUALIZER && "Interact with musical structures and hear their relationships."}
              {activeTab === AppTab.CHAT && "Get deep insights into jazz harmony, composition, and more."}
              {activeTab === AppTab.IMAGEN && "Transform abstract musical concepts into high-quality imagery."}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-400 transition-colors">
              <HelpCircle size={20} />
            </button>
          </div>
        </header>

        {activeTab === AppTab.VISUALIZER && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <div className="space-y-8">
              <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-6">
                <div className="flex gap-4 p-1 bg-slate-800 rounded-xl w-fit">
                  <button
                    onClick={() => setIsChordMode(false)}
                    className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${!isChordMode ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
                  >
                    Scales
                  </button>
                  <button
                    onClick={() => setIsChordMode(true)}
                    className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${isChordMode ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
                  >
                    Chords
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Root Note</label>
                    <select
                      value={selectedRoot}
                      onChange={(e) => setSelectedRoot(e.target.value as MusicalKey)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
                    >
                      {NOTES.map(note => <option key={note} value={note}>{note}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      {isChordMode ? "Chord Type" : "Scale Type"}
                    </label>
                    <select
                      value={isChordMode ? selectedChord : selectedScale}
                      onChange={(e) => isChordMode ? setSelectedChord(e.target.value) : setSelectedScale(e.target.value as ScaleType)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
                    >
                      {isChordMode 
                        ? Object.keys(CHORDS).map(c => <option key={c} value={c}>{c}</option>)
                        : Object.keys(SCALES).map(s => <option key={s} value={s}>{s}</option>)
                      }
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800">
                   <div className="flex flex-wrap gap-2">
                    {getActiveNotes().map((note, i) => (
                      <span key={i} className="px-4 py-2 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg font-bold">
                        {note}
                      </span>
                    ))}
                   </div>
                </div>
              </div>

              <Piano activeNotes={getActiveNotes()} />
            </div>

            <div>
              <CircleOfFifths activeRoot={selectedRoot} />
            </div>
          </div>
        )}

        {activeTab === AppTab.CHAT && (
          <div className="max-w-4xl mx-auto">
            <TheoryChat />
          </div>
        )}

        {activeTab === AppTab.IMAGEN && (
          <ImageGenerator />
        )}
      </main>
    </div>
  );
};

export default App;
