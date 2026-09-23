import React, { useState } from 'react';
import { BookOpen, ArrowLeft, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AdminCoursesPage = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([
    { id: 'c-nlp-101', title: 'Natural Language Processing', owner: 'Alex Mercer', materials: 3, quizzes: 2 },
    { id: 'c-ml-202', title: 'Machine Learning Fundamentals', owner: 'David Chen', materials: 2, quizzes: 1 }
  ]);

  const deleteCourse = (id) => {
    if (!window.confirm('Admin Action: Delete course and remove all associated vectors?')) return;
    setCourses(courses.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/admin')}
        className="flex items-center space-x-2 text-sm font-semibold text-slate-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Admin Panel</span>
      </button>

      <div>
        <h1 className="text-2xl font-bold text-white">System Course Overview</h1>
        <p className="text-sm text-slate-400">Monitor courses created across all student accounts</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="text-xs uppercase bg-slate-950 text-slate-400 border-b border-slate-800">
            <tr>
              <th className="p-4">Course Title</th>
              <th className="p-4">Owner</th>
              <th className="p-4">PDF Materials</th>
              <th className="p-4">Quizzes</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id} className="border-b border-slate-800/80 hover:bg-slate-950/50">
                <td className="p-4 font-semibold text-white">{c.title}</td>
                <td className="p-4 text-slate-400">{c.owner}</td>
                <td className="p-4">{c.materials} PDFs</td>
                <td className="p-4">{c.quizzes} Quizzes</td>
                <td className="p-4 text-right">
                  <button onClick={() => deleteCourse(c.id)} className="p-1.5 text-slate-500 hover:text-red-400 rounded-lg">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCoursesPage;
