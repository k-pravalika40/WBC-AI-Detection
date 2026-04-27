import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Microscope, ShieldCheck, Zap, BarChart3, ArrowRight } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-24 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full font-bold text-sm mb-6 animate-bounce">
           New: VGG19 Deep Learning Model Active
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">
          Next-Gen WBC <br/> 
          <span className="text-blue-600 italic">Classification AI</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 font-medium leading-relaxed">
          The professional hematology suite for rapid white blood cell analysis. 
          Upload smears, get instant differential counts, and generate clinical reports.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => navigate('/auth')}
            className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-2 hover:bg-blue-600 transition-all"
          >
            Start Analyzing <ArrowRight size={20} />
          </button>
          <button className="bg-white text-slate-600 border border-slate-200 px-8 py-4 rounded-2xl font-black text-lg hover:bg-slate-50 transition-all">
            View Methodology
          </button>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="max-w-6xl mx-auto px-6 pb-24 grid md:grid-cols-3 gap-8">
        <div className="p-8 bg-slate-50 rounded-[40px] border border-transparent hover:border-blue-200 transition-all group">
          <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">
            <Microscope size={28} />
          </div>
          <h3 className="text-2xl font-black text-slate-800 mb-3">VGG19 Accuracy</h3>
          <p className="text-slate-500 font-bold leading-relaxed">High-fidelity classification of Neutrophils, Lymphocytes, and Monocytes with deep neural networks.</p>
        </div>

        <div className="p-8 bg-slate-50 rounded-[40px] border border-transparent hover:border-blue-200 transition-all group">
          <div className="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-emerald-200 group-hover:scale-110 transition-transform">
            <BarChart3 size={28} />
          </div>
          <h3 className="text-2xl font-black text-slate-800 mb-3">Batch Processing</h3>
          <p className="text-slate-500 font-bold leading-relaxed">Analyze entire blood smear folders at once. Instant summary statistics and distribution graphs.</p>
        </div>

        <div className="p-8 bg-slate-50 rounded-[40px] border border-transparent hover:border-blue-200 transition-all group">
          <div className="w-14 h-14 bg-slate-800 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-slate-200 group-hover:scale-110 transition-transform">
            <ShieldCheck size={28} />
          </div>
          <h3 className="text-2xl font-black text-slate-800 mb-3">Clinical Ready</h3>
          <p className="text-slate-500 font-bold leading-relaxed">Generate standardized PDF reports with normal range comparisons for clinical decision support.</p>
        </div>
      </div>
    </div>
  );
}