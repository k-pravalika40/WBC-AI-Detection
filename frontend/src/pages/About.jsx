import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Cpu, Microscope, Zap, Info, ArrowLeft } from 'lucide-react';

export default function About() {
  const navigate = useNavigate();

  const cellTypes = [
    { name: 'Neutrophils', role: 'Primary bacteria fighters', color: '#3b82f6' },
    { name: 'Lymphocytes', role: 'Virus & antibody production', color: '#10b981' },
    { name: 'Monocytes', role: 'Large scavengers (clean-up)', color: '#f59e0b' },
    { name: 'Eosinophils', role: 'Allergy & parasite response', color: '#ef4444' },
    { name: 'Basophils', role: 'Inflammatory response', color: '#8b5cf6' }
  ];

  return (
    <div className="max-w-4xl mx-auto p-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold mb-8 transition-colors group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back
      </button>

      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-4">
          <Info size={14} /> Technical Overview
        </div>
        <h1 className="text-5xl font-black text-slate-800 mb-4 tracking-tight">How WBC.AI Works</h1>
        <p className="text-slate-500 text-lg font-medium max-w-2xl mx-auto">
          Combining deep learning with hematology to provide rapid, accurate White Blood Cell differential counts.
        </p>
      </div>

      {/* The AI Process Section */}
      <div className="grid md:grid-cols-3 gap-8 mb-20">
        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-shadow">
          <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6">
            <Microscope size={24} />
          </div>
          <h3 className="font-black text-xl text-slate-800 mb-3">Image Analysis</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            The system scans microscopic blood smear images, identifying the nucleus and cytoplasm patterns of individual leukocytes.
          </p>
        </div>

        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-shadow">
          <div className="w-12 h-12 bg-purple-600 text-white rounded-2xl flex items-center justify-center mb-6">
            <Cpu size={24} />
          </div>
          <h3 className="font-black text-xl text-slate-800 mb-3">Feature Extraction</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            A Convolutional Neural Network (CNN) extracts high-level features like granulations, lobicity, and cell size.
          </p>
        </div>

        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-shadow">
          <div className="w-12 h-12 bg-green-600 text-white rounded-2xl flex items-center justify-center mb-6">
            <ShieldCheck size={24} />
          </div>
          <h3 className="font-black text-xl text-slate-800 mb-3">Classification</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            The AI classifies cells into 5 main categories and predicts potential clinical abnormalities based on distribution.
          </p>
        </div>
      </div>

      

      {/* Cell Reference Section */}
      <div className="bg-slate-900 rounded-[48px] p-10 text-white mb-20 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-black mb-8 flex items-center gap-3">
             Morphology Guide
          </h2>
          <div className="grid gap-4">
            {cellTypes.map((cell) => (
              <div key={cell.name} className="flex items-center justify-between p-4 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cell.color }}></div>
                  <span className="font-bold text-lg">{cell.name}</span>
                </div>
                <span className="text-slate-400 text-sm">{cell.role}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[100px] rounded-full"></div>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-3xl">
        <div className="flex gap-4">
          <Zap className="text-amber-500 shrink-0" size={24} />
          <div>
            <h4 className="font-black text-amber-800 uppercase text-xs tracking-widest mb-1">Diagnostic Disclaimer</h4>
            <p className="text-amber-700 text-sm leading-relaxed">
              WBC.AI is a decision-support tool powered by deep learning. It is designed for educational and preliminary research purposes. All clinical findings should be verified by a board-certified hematologist or pathologist.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}