import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle, Loader } from 'lucide-react';

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setError('');
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload/', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="px-4 md:px-8 py-12 max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-3">Upload Your Data</h1>
        <p className="text-slate-400">Upload your Excel or CSV file to get started</p>
      </div>

      <div className="glass-card p-8">
        <div
          onClick={() => document.getElementById('file-input').click()}
          onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
          onDrop={(e) => {
            e.preventDefault();
            e.stopPropagation();
            const f = e.dataTransfer.files[0];
            if (f) setFile(f);
          }}
          className="border-2 border-dashed border-white/10 hover:border-indigo-500/50 rounded-2xl p-12 text-center cursor-pointer transition-all hover:bg-indigo-500/5"
        >
          <input
            id="file-input"
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={(e) => setFile(e.target.files[0])}
            className="hidden"
          />
          {file ? (
            <div className="flex flex-col items-center gap-3">
              <FileSpreadsheet size={48} className="text-indigo-400" />
              <p className="font-medium text-white text-lg">{file.name}</p>
              <p className="text-sm text-slate-400">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <Upload size={48} className="text-slate-500" />
              <div>
                <p className="font-medium text-white text-lg">Click to browse or drag & drop</p>
                <p className="text-sm text-slate-400 mt-1">Supports .csv, .xlsx, .xls</p>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className="btn-primary w-full mt-6 flex items-center justify-center gap-2 py-3"
        >
          {uploading ? (
            <>
              <Loader size={18} className="animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Upload size={18} />
              Upload & Process
            </>
          )}
        </button>

        {result && (
          <div className="mt-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20">
            <div className="flex items-start gap-3">
              <CheckCircle size={20} className="text-green-400 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-green-300">{result.message}</p>
                <div className="mt-2 flex gap-4 text-sm text-slate-400">
                  <span>Income: <strong className="text-green-400">{result.income_count}</strong></span>
                  <span>Expenses: <strong className="text-red-400">{result.expense_count}</strong></span>
                </div>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="mt-3 text-sm text-indigo-400 hover:text-indigo-300 font-medium"
                >
                  Go to Dashboard →
                </button>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3">
            <AlertCircle size={20} className="text-red-400 mt-0.5" />
            <p className="text-red-300">{error}</p>
          </div>
        )}
      </div>

      <div className="mt-8 glass-card p-6">
        <h3 className="font-semibold text-white mb-3">Expected File Format</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-3 py-2 text-left text-slate-400">Date</th>
                <th className="px-3 py-2 text-left text-slate-400">Salary</th>
                <th className="px-3 py-2 text-left text-slate-400">Expense</th>
                <th className="px-3 py-2 text-left text-slate-400">Amount</th>
                <th className="px-3 py-2 text-left text-slate-400">Note</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-white/5">
                <td className="px-3 py-2 text-slate-300">29-12-2024</td>
                <td className="px-3 py-2 text-green-400">74562</td>
                <td className="px-3 py-2 text-slate-400"></td>
                <td className="px-3 py-2 text-slate-400"></td>
                <td className="px-3 py-2 text-slate-400"></td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="px-3 py-2 text-slate-300">01-01-2025</td>
                <td className="px-3 py-2 text-slate-400"></td>
                <td className="px-3 py-2 text-slate-300">HDFC Credit Card</td>
                <td className="px-3 py-2 text-red-400">2447</td>
                <td className="px-3 py-2 text-slate-400">Bill Payment</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
