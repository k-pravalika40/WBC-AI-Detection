import React, { useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { ArrowLeft, Activity, Download, AlertTriangle, CheckCircle, BarChart3, Info } from 'lucide-react';
import html2pdf from 'html2pdf.js/dist/html2pdf.bundle.min.js';

export default function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state?.data;
  const reportRef = useRef(null);

  if (!data) return <div style={{ padding: '80px', textAlign: 'center', fontWeight: 'bold', color: '#94a3b8' }}>No data found.</div>;

  const hasAbnormality = data.summary.some(row => row.status !== 'Normal');
  
  // Standard clinical reference ranges for adult WBC differential [%]
  const NORMAL_RANGES = {
    'NEUTROPHIL': '40% – 60%',
    'LYMPHOCYTE': '20% – 40%',
    'MONOCYTE': '2% – 8%',
    'EOSINOPHIL': '1% – 4%',
    'BASOPHIL': '0.5% – 1%',
    'UNKNOWN': 'N/A'
  };

  const COLORS = { 
    'NEUTROPHIL': '#3b82f6', 
    'LYMPHOCYTE': '#10b981', 
    'MONOCYTE': '#f59e0b', 
    'EOSINOPHIL': '#ef4444', 
    'BASOPHIL': '#8b5cf6',
    'UNKNOWN': '#94a3b8'
  };

  const handleDownload = () => {
    const element = reportRef.current;
    if (!element) return;
    const opt = {
      margin: [0.5, 0.5],
      filename: `WBC_Report_${new Date().getTime()}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false, backgroundColor: '#ffffff' },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <button onClick={() => navigate('/analysis')} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold">
          <ArrowLeft size={18} /> New Analysis
        </button>
        <button onClick={handleDownload} className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg">
          <Download size={18} /> Download Report
        </button>
      </div>

      <div ref={reportRef} style={{ backgroundColor: '#ffffff', padding: '40px', borderRadius: '32px', border: '1px solid #f1f5f9' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #f1f5f9', paddingBottom: '20px', marginBottom: '30px' }}>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '900', color: '#1e293b', margin: 0 }}>WBC DIFFERENTIAL REPORT</h1>
            <p style={{ fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>AI-Powered Diagnostic System</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '10px', fontWeight: '900', color: '#cbd5e1', textTransform: 'uppercase', margin: 0 }}>Date</p>
            <p style={{ fontWeight: '700', color: '#475569' }}>{new Date().toLocaleDateString()}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div style={{ backgroundColor: '#f8fafc', padding: '24px', borderRadius: '24px', border: '1px solid #f1f5f9' }}>
            <Activity style={{ color: '#3b82f6', marginBottom: '8px' }} />
            <p style={{ fontSize: '10px', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase' }}>Total Samples</p>
            <h2 style={{ fontSize: '32px', fontWeight: '900', color: '#1e293b' }}>{data.total_cells}</h2>
          </div>
          
          <div className="col-span-2" style={{ 
            backgroundColor: hasAbnormality ? '#fef2f2' : '#f0fdf4', 
            padding: '24px', borderRadius: '24px', borderLeft: `8px solid ${hasAbnormality ? '#ef4444' : '#22c55e'}` 
          }}>
            <p style={{ fontSize: '10px', fontWeight: '900', color: '#64748b', textTransform: 'uppercase' }}>Clinical Finding</p>
            <h2 style={{ fontSize: '20px', fontWeight: '900', color: hasAbnormality ? '#991b1b' : '#166534' }}>
              {data.disease_prediction}
            </h2>
          </div>
        </div>

        <div style={{ marginBottom: '40px' }}>
          <h3 style={{ fontSize: '12px', fontWeight: '900', color: '#64748b', textTransform: 'uppercase', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart3 size={16} /> Distribution Analysis
          </h3>
          <div style={{ height: '300px', width: '100%', backgroundColor: '#fdfdfd', borderRadius: '24px', padding: '20px' }}>
            <ResponsiveContainer>
              <BarChart data={data.summary}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="cell" tick={{fill: '#64748b', fontSize: 12, fontWeight: 'bold'}} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="percentage" radius={[8, 8, 0, 0]} barSize={50}>
                  {data.summary.map((entry, index) => (
                    <Cell key={index} fill={COLORS[entry.cell.toUpperCase()] || '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Updated Table with Normal Range Column */}
        <div style={{ borderRadius: '24px', overflow: 'hidden', border: '1px solid #f1f5f9' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: '#f8fafc' }}>
              <tr>
                <th style={{ padding: '16px', fontSize: '10px', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase' }}>Cell Type</th>
                <th style={{ padding: '16px', fontSize: '10px', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase' }}>Measured Value</th>
                <th style={{ padding: '16px', fontSize: '10px', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase' }}>Normal Range</th>
                <th style={{ padding: '16px', fontSize: '10px', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase', textAlign: 'right' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.summary.map((row, index) => (
                <tr key={index} style={{ borderTop: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '16px', fontWeight: '800', color: '#334155' }}>{row.cell}</td>
                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                       <span style={{ fontWeight: '900', color: '#1e293b', minWidth: '40px' }}>{row.percentage}%</span>
                       <div style={{ width: '60px', height: '6px', backgroundColor: '#f1f5f9', borderRadius: '10px', overflow: 'hidden' }}>
                          <div style={{ width: `${row.percentage}%`, height: '100%', backgroundColor: COLORS[row.cell.toUpperCase()] }}></div>
                       </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px', color: '#64748b', fontSize: '13px', fontWeight: '600' }}>
                    {NORMAL_RANGES[row.cell.toUpperCase()] || 'N/A'}
                  </td>
                  <td style={{ padding: '16px', textAlign: 'right' }}>
                    <span style={{ 
                      padding: '4px 12px', borderRadius: '12px', fontSize: '10px', fontWeight: '900', 
                      backgroundColor: row.status === 'Normal' ? '#dcfce7' : '#fee2e2',
                      color: row.status === 'Normal' ? '#166534' : '#991b1b'
                    }}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Added medical disclaimer for the report */}
      </div>
    </div>
  );
}