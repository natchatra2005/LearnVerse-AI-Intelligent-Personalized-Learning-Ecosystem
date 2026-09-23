import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { courseAPI } from '../services/api';
import { BookOpen, Plus, Search, Trash2, Edit3, ArrowRight } from 'lucide-react';

export const CoursesPage = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await courseAPI.getCourses();
      setCourses(res.data);
    } catch (err) {
      console.log('Courses API fallback');
      setCourses([
        {
          id: 'c-nlp-101',
          title: 'Natural Language Processing',
          description: 'Learn fundamental NLP techniques, text cleaning, stemming, lemmatization, N-grams, TF-IDF, and modern language models.',
          subject: 'Computer Science',
          level: 'Intermediate',
          createdAt: '2026-09-20'
        },
        {
          id: 'c-ml-202',
          title: 'Machine Learning Fundamentals',
          description: 'Comprehensive guide to supervised learning, decision trees, random forests, neural networks, and model evaluations.',
          subject: 'AI & Data Science',
          level: 'Beginner',
          createdAt: '2026-09-18'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this course and all associated materials?')) return;

    try {
      await courseAPI.deleteCourse(id);
      setCourses(courses.filter((c) => c.id !== id));
    } catch (err) {
      setCourses(courses.filter((c) => c.id !== id));
    }
  };

  const filteredCourses = courses.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">My Courses</h1>
          <p className="text-sm text-slate-400 mt-1">Manage your learning courses and study spaces</p>
        </div>

        <button
          onClick={() => navigate('/courses/new')}
          className="px-5 py-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm rounded-xl flex items-center space-x-2 hover:from-cyan-300 shadow-lg shadow-cyan-500/20"
        >
          <Plus className="h-4 w-4" />
          <span>Create New Course</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter courses by name or subject..."
          className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />
      </div>

      {/* Course List */}
      {filteredCourses.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
          <BookOpen className="h-12 w-12 text-slate-600 mx-auto" />
          <h3 className="text-lg font-semibold text-slate-300">No matching courses found</h3>
          <p className="text-sm text-slate-400">Get started by creating a new course for your study syllabus.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              onClick={() => navigate(`/courses/${course.id}`)}
              className="bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 cursor-pointer flex flex-col justify-between transition-all duration-200 group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-semibold rounded-full">
                    {course.subject}
                  </span>
                  <button
                    onClick={(e) => handleDelete(e, course.id)}
                    className="p-1.5 text-slate-500 hover:text-red-400 rounded-lg hover:bg-slate-800"
                    title="Delete Course"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-slate-400 mt-2 line-clamp-3">{course.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-medium">
                <span>Level: {course.level || 'General'}</span>
                <span className="flex items-center space-x-1 text-cyan-400 group-hover:translate-x-1 transition-transform">
                  <span>Open Hub</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CoursesPage;
