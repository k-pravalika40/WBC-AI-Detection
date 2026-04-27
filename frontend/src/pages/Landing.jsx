import React from 'react';
import { Shield, Microscope, Zap, ArrowLeft, Activity, FileText, Download } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Landing() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // This extracts the data sent from History.jsx
  const historyData = location.state?.data;

  // VIEW 1: Showing a specific result from History
  if (historyData) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-12 animate-in slide-in-from-bottom-4 duration-500">
        <button 
          onClick={() => navigate('/history')}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold mb-8 transition-colors"
        >
          <ArrowLeft size={20} /> Back to History
        </button>

        <div className="bg-white rounded-[40px] shadow-2xl shadow-blue-100/50 border border-slate-100 overflow-hidden">
          {/* Header Section */}
          <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
            <div>
              <p className="text-blue-400 font-black text-xs uppercase tracking-[0.2em] mb-2">Diagnostic Report</p>
              <h2 className="text-3xl font-black">{historyData.disease_prediction}</h2>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-sm font-bold">{historyData.date}</p>
              <p className="text-xs text-slate-500 font-medium italic">Record ID: {historyData.id}</p>
            </div>
          </div>

          <div className="p-10">
            {/* Metric Overview */}
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <Activity className="text-blue-600 mb-3" size={24} />
                <p className="text-slate-500 text-xs font-black uppercase">Diagnosis Status</p>
                <p className={`text-xl font-black ${historyData.disease_prediction?.toLowerCase().includes('normal') ? 'text-green-600' : 'text-red-600'}`}>
                  {historyData.disease_prediction?.toLowerCase().includes('normal') ? 'Normal Distribution' : 'Abnormal Findings'}
                </p>
              </div>
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <Microscope className="text-purple-600 mb-3" size={24} />
                <p className="text-slate-500 text-xs font-black uppercase">Analysis Method</p>
                <p className="text-xl font-black text-slate-800">VGG19 Deep Learning</p>
              </div>
            </div>

            {/* Visualization Placeholder */}
            <div className="bg-blue-50/30 border-2 border-dashed border-blue-100 rounded-[32px] p-12 text-center mb-10">
               <div className="inline-flex p-4 bg-white rounded-2xl shadow-sm mb-4 text-blue-600">
                 <FileText size={32} />
               </div>
               <h3 className="text-lg font-black text-slate-800 mb-2">Visualization Summary</h3>
               <p className="text-slate-500 font-medium max-w-sm mx-auto">
                 The AI has classified this sample as <span className="text-blue-600 font-bold">{historyData.disease_prediction}</span> based on automated cell morphology analysis.
               </p>
            </div>

            <div className="flex gap-4">
               <button className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-blue-700 transition-all">
                 <Download size={20} /> Export Report
               </button>
               <button 
                onClick={() => navigate('/analysis')}
                className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-black hover:bg-slate-200 transition-all"
               >
                 New Analysis
               </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // VIEW 2: Default Diagnostic Home
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 animate-in fade-in duration-700">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tight">
          AI-Powered WBC Classification & Disease Prediction
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">
          Enhancing blood smear analysis using ESRGAN Super-Resolution and VGG19 Deep Learning.
        </p>
        <Link 
          to="/analysis" 
          className="mt-10 inline-block bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-lg hover:shadow-2xl hover:bg-blue-700 transition-all transform hover:-translate-y-1"
        >
          Start New Analysis
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={<Zap size={32} className="text-blue-500" />} 
          title="ESRGAN Enhancement" 
          desc="Upscales low-res smears by 4x to reveal nuclear details for better classification." 
        />
        <FeatureCard 
          icon={<Microscope size={32} className="text-green-500" />} 
          title="VGG19 Classification" 
          desc="Automated identification of Neutrophils, Lymphocytes, Monocytes, and Eosinophils." 
        />
        <FeatureCard 
          icon={<Shield size={32} className="text-red-500" />} 
          title="Clinical Support" 
          desc="Real-time automated cell counting for faster diagnostic decision support." 
        />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-8 bg-white rounded-[32px] shadow-sm border border-slate-100 text-center hover:border-blue-100 transition-all group">
      <div className="flex justify-center mb-6 group-hover:scale-110 transition-transform">{icon}</div>
      <h3 className="font-black text-xl mb-3 text-slate-800">{title}</h3>
      <p className="text-slate-500 font-medium leading-relaxed">{desc}</p>
    </div>
  );
}