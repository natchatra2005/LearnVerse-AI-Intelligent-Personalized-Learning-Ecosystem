import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Library, FileText, Search, Download, Trash2, ArrowRight } from 'lucide-react';

export const LibraryPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [materials] = useState([
    { id: 'm-1', title: 'NLP_Unit_1_Fundamentals.pdf', courseId: 'c-nlp-101', courseTitle: 'Natural Language Processing', fileSize: '2.4 MB', date: '2026-09-21' },
    { id: 'm-2', title: 'Text_Preprocessing_Morphology.pdf', courseId: 'c-nlp-101', courseTitle: 'Natural Language Processing', fileSize: '1.8 MB', date: '2026-09-22' },
    { id: 'm-3', title: 'Feature_Engineering.pdf', courseId: 'c-ml-202', courseTitle: 'Machine Learning Fundamentals', fileSize: '3.1 MB', date: '2026-09-18' }
  ]);

  const filtered = materials.filter(
    (m) =>
      m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.courseTitle.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Learning Document Library</h1>
          <p className="text-sm text-slate-400">All uploaded PDF course literature across your subjects</p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((mat) => (
          <div key={mat.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-cyan-500/40 transition-all">
            <div>
              <div className="h-10 w-10 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center mb-4">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white truncate">{mat.title}</h3>
              <p className="text-xs text-slate-400 mt-1">Course: {mat.courseTitle}</p>
              <span className="text-xs text-slate-500 mt-2 block">{mat.fileSize} • Uploaded {mat.date}</span>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => navigate(`/courses/${mat.courseId}/materials`)}
                className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1"
              >
                <span>Open in Course</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LibraryPage;
