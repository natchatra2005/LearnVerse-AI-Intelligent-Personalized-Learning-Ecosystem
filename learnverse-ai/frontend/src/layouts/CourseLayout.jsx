import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useParams, useNavigate, useLocation } from 'react-router-dom';
import { courseAPI } from '../services/api';
import {
  BookOpen,
  FileText,
  Bot,
  StickyNote,
  Layers,
  HelpCircle,
  Award,
  BarChart3,
  Sparkles,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';

export const CourseLayout = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourseDetails();
  }, [courseId]);

  const fetchCourseDetails = async () => {
    try {
      const res = await courseAPI.getCourse(courseId);
      setCourse(res.data);
    } catch (err) {
      console.log('Using default course info fallback');
      setCourse({
        id: courseId,
        title: 'Natural Language Processing',
        description: 'Master core NLP concepts, text pre-processing, stemming, and language models.',
        subject: 'Computer Science',
        level: 'Intermediate'
      });
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { name: 'Overview', path: `/courses/${courseId}`, icon: BookOpen, exact: true },
    { name: 'Materials', path: `/courses/${courseId}/materials`, icon: FileText },
    { name: 'AI Tutor', path: `/courses/${courseId}/tutor`, icon: Bot },
    { name: 'Notes', path: `/courses/${courseId}/notes`, icon: StickyNote },
    { name: 'Flashcards', path: `/courses/${courseId}/flashcards`, icon: Layers },
    { name: 'Quizzes', path: `/courses/${courseId}/quizzes`, icon: HelpCircle },
    { name: 'Results', path: `/courses/${courseId}/results`, icon: Award },
    { name: 'Analytics', path: `/courses/${courseId}/analytics`, icon: BarChart3 },
    { name: 'Recommendations', path: `/courses/${courseId}/recommendations`, icon: Sparkles },
  ];

  const getActiveTabName = () => {
    const active = tabs.find((t) =>
      t.exact ? location.pathname === t.path : location.pathname.startsWith(t.path)
    );
    return active ? active.name : 'Overview';
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumbs & Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-medium text-slate-400 mb-2">
              <span
                onClick={() => navigate('/courses')}
                className="hover:text-cyan-400 cursor-pointer flex items-center gap-1"
              >
                <ArrowLeft className="h-3 w-3" /> My Courses
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
              <span className="text-slate-200 font-semibold">{course?.title || 'Loading...'}</span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
              <span className="text-cyan-400">{getActiveTabName()}</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">{course?.title}</h1>
            <p className="text-sm text-slate-400 mt-1">{course?.description}</p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-full text-xs font-semibold">
              {course?.subject || 'AI & Data Science'}
            </span>
            <span className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-semibold">
              {course?.level || 'Beginner'}
            </span>
          </div>
        </div>

        {/* Course Horizontal Tabs */}
        <div className="flex items-center space-x-1 border-b border-slate-800 mt-6 overflow-x-auto pb-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.exact
              ? location.pathname === tab.path
              : location.pathname.startsWith(tab.path);

            return (
              <NavLink
                key={tab.name}
                to={tab.path}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-t-lg text-sm font-medium whitespace-nowrap transition-all border-b-2 ${
                  isActive
                    ? 'border-cyan-400 text-cyan-400 bg-cyan-500/10'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.name}</span>
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* Course Specific Content */}
      <div className="min-h-[400px]">
        <Outlet context={{ course }} />
      </div>
    </div>
  );
};

export default CourseLayout;
