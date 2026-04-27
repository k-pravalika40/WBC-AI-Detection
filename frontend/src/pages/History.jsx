import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Eye, Trash2, Calendar, Database, ChevronRight, Activity, Search, Filter, ArrowLeft } from 'lucide-react';

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const navigate = useNavigate();

  const fetchHistory = useCallback(async (isMounted) => {
    if (isMounted) setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/history');
      const data = await response.json();
      if (isMounted) setHistory(data);
    } catch (err) {
      console.error("Error fetching history:", err);
    } finally {
      if (isMounted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    fetchHistory(isMounted);
    return () => { isMounted = false; }; 
  }, [fetchHistory]);

  const deleteReport = (id, e) => {
    e.stopPropagation(); 
    if (window.confirm("Are you sure you want to delete this report?")) {
      fetch(`http://localhost:5000/delete_report/${id}`, { method: 'DELETE' })
        .then(res => res.json())
        .then(() => fetchHistory(true))
        .catch(err => console.error("Error deleting:", err));
    }
  };

  const filteredHistory = history.filter(item => {
    const prediction = item.disease_prediction ? item.disease_prediction.toLowerCase() : "";
    const matchesSearch = prediction.includes(searchTerm.toLowerCase());
    const isNormal = prediction.includes("normal");
    const matchesFilter = filterStatus === "All" || 
                          (filterStatus === "Normal" && isNormal) || 
                          (filterStatus === "Abnormal" && !isNormal);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-6xl mx-auto p-8 animate-in fade-in duration-500">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold mb-6 transition-colors group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back
      </button>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="text-3xl font-black text-slate-800 flex items-center gap-3">
            <Clock className="text-blue-600" size={32} /> Analysis History
          </h2>
          <p className="text-slate-500 font-medium mt-1">Review and manage your past blood cell classifications.</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text"
              placeholder="Search diagnosis..."
              className="pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none w-64 font-bold text-sm shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="px-4 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:ring-2 focus:ring-blue-500 shadow-sm cursor-pointer"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Results</option>
            <option value="Normal">Normal Only</option>
            <option value="Abnormal">Abnormal Only</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-slate-400 font-bold tracking-tight">Updating Records...</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredHistory.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-[40px] border-2 border-dashed border-slate-200">
              <Activity className="mx-auto text-slate-200 mb-4" size={48} />
              <p className="text-slate-400 font-bold text-lg">No matching records found.</p>
            </div>
          ) : (
            filteredHistory.map((item) => (
              <div 
                key={item.id} 
                className="group bg-white p-6 rounded-[32px] flex items-center justify-between border border-slate-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center gap-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    item.disease_prediction?.toLowerCase().includes('normal') ? 'bg-green-50 text-green-500' : 'bg-red-50 text-red-500'
                  }`}>
                    <Activity size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 bg-slate-100 text-slate-500 rounded-md inline-flex items-center gap-1 mb-1">
                      <Calendar size={10} /> {item.date}
                    </div>
                    <p className="font-black text-slate-800 text-lg group-hover:text-blue-600 transition-colors">
                        {item.disease_prediction}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button onClick={(e) => deleteReport(item.id, e)} className="p-3 text-slate-300 hover:text-red-500 transition-all">
                    <Trash2 size={20} />
                  </button>
                  <button 
                    // FIXED: Changed '/dashboard' to '/' to match App.jsx routing
                    onClick={() => navigate('/Dashboard', { state: { data: item } })}
                    className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-black text-sm hover:bg-blue-600 transition-all"
                  >
                    <Eye size={18} /> View Result <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}