import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { Upload, Activity, ArrowLeft, Trash2, Microscope } from 'lucide-react';

export default function Analysis() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    // Allows adding more files without deleting previous ones
    setSelectedFiles(prev => [...prev, ...newFiles]);
  };

  const handleUpload = async () => {
    setLoading(true);
    const formData = new FormData();
    selectedFiles.forEach(file => formData.append('images', file));

    try {
      const response = await axios.post('http://127.0.0.1:5000/batch_predict', formData);
      navigate('/dashboard', { state: { data: response.data } });
    } catch (err) {
      console.error(err);
      alert("Analysis failed. Please check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Redirection Header */}
      <div className="flex justify-between items-center mb-10">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold">
          <ArrowLeft size={20} /> Back
        </button>
        <div className="flex gap-6 text-sm font-black text-slate-400 uppercase tracking-widest">
           <Link to="/" className="hover:text-blue-600">Home</Link>
           <Link to="/about" className="hover:text-blue-600">About</Link>
        </div>
      </div>

      <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-slate-100">
        <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-blue-600 rounded-2xl">
                <Microscope className="text-white" size={32} />
            </div>
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Batch Analysis Lab</h2>
        </div>

        <div className="border-4 border-dashed border-slate-100 rounded-[30px] p-16 bg-slate-50/50 text-center relative mb-8 hover:bg-white hover:border-blue-200 transition-all group">
          <input type="file" multiple onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
          <Upload className="mx-auto text-slate-300 mb-4 group-hover:text-blue-500 transition-colors" size={50} />
          <p className="text-xl font-bold text-slate-700">Drop cell images here</p>
          <p className="text-slate-400 text-sm mt-2">You have selected <span className="text-blue-600 font-black">{selectedFiles.length}</span> images</p>
        </div>

        <div className="flex gap-4">
            <button 
                onClick={() => setSelectedFiles([])}
                className="flex-1 bg-slate-100 text-slate-500 py-5 rounded-2xl font-bold hover:bg-red-50 hover:text-red-500 transition-all flex items-center justify-center gap-2"
            >
                <Trash2 size={20} /> Reset
            </button>
            <button 
                onClick={handleUpload}
                disabled={loading || selectedFiles.length === 0}
                className="flex-[2] bg-blue-600 text-white py-5 rounded-2xl font-bold text-xl shadow-xl shadow-blue-200 hover:bg-blue-700 disabled:bg-slate-200 transition-all flex items-center justify-center gap-3"
            >
                {loading ? <Activity className="animate-spin" /> : "Run AI Diagnostics"}
            </button>
        </div>
      </div>
    </div>
  );
}