import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { dashboardAPI, courseAPI } from '../services/api';
import {
  BookOpen,
  Plus,
  Flame,
  Award,
  AlertTriangle,
  CheckCircle,
  Clock,
  Sparkles,
  ArrowRight,
  FileText,
  Play
} from 'lucide-react';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    courses: [],
    recentMaterials: [],
    avgQuizScore: null,
    topicsMasteredCount: 0,
    weakTopics: [],
    streakDays: 4,
    recentActivities: [],
    recommendedNextAction: null
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await dashboardAPI.getSummary();
      setData(res.data);
    } catch (err) {
      console.log('Dashboard backend initial fallback loaded');
      setData({
        courses: [
          {
            id: 'c-nlp-101',
            title: 'Natural Language Processing',
            description: 'Tokenization, stemming, lemmatization, N-grams, and transformers.',
            subject: 'Computer Science',
            level: 'Intermediate',
            materialsCount: 3,
            quizzesCount: 2,
            progress: 68
          },
          {
            id: 'c-ml-202',
            title: 'Machine Learning Algorithms',
            description: 'Supervised, unsupervised, regression, classification, and clustering.',
            subject: 'AI & Data Science',
            level: 'Advanced',
            materialsCount: 2,
            quizzesCount: 1,
            progress: 45
          }
        ],
        recentMaterials: [
          { id: 'm-1', title: 'NLP_Unit_1_Fundamentals.pdf', courseId: 'c-nlp-101', courseTitle: 'Natural Language Processing', uploadedAt: '2 hours ago' },
          { id: 'm-2', title: 'Feature_Engineering.pdf', courseId: 'c-ml-202', courseTitle: 'Machine Learning Algorithms', uploadedAt: 'Yesterday' }
        ],
        avgQuizScore: 72,
        topicsMasteredCount: 4,
        weakTopics: [
          { topic: 'Stemming Algorithms', score: 40, courseId: 'c-nlp-101' },
          { topic: 'Lemmatization vs Stemming', score: 48, courseId: 'c-nlp-101' }
        ],
        streakDays: 5,
        recentActivities: [
          { id: 'act-1', text: 'Completed Quiz on NLP Unit 1 (Score: 70%)', time: '1 hour ago' },
          { id: 'act-2', text: 'Generated Detailed Notes for NLP_Unit_1.pdf', time: '3 hours ago' },
          { id: 'act-3', text: 'Uploaded NLP_Unit_1_Fundamentals.pdf', time: '4 hours ago' }
        ],
        recommendedNextAction: {
          title: 'Revise Stemming Algorithms',
          description: 'Your accuracy on Stemming is 40%. Review notes and attempt targeted quiz.',
          link: '/courses/c-nlp-101/recommendations'
        }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 border border-slate-800 rounded-3xl p-6 md:p-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="h-4 w-4" />
              <span>Personalized Student Dashboard</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white">
              Welcome back, {user?.fullName || 'Student'}! 👋
            </h1>
            <p className="text-slate-400 mt-2 text-sm max-w-xl">
              Track your course progress, review weak topics, and continue your AI-guided study plan.
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-slate-950/60 border border-slate-800 px-5 py-3 rounded-2xl">
            <div className="h-10 w-10 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center">
              <Flame className="h-6 w-6" />
            </div>
            <div>
              <span className="text-2xl font-extrabold text-white">{data.streakDays} Days</span>
              <p className="text-xs text-slate-400 font-medium">Learning Streak</p>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Enrolled Courses</p>
            <h3 className="text-3xl font-bold text-white mt-1">{data.courses.length}</h3>
          </div>
          <div className="h-12 w-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
            <BookOpen className="h-6 w-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Average Quiz Score</p>
            <h3 className="text-3xl font-bold text-white mt-1">
              {data.avgQuizScore !== null ? `${data.avgQuizScore}%` : 'N/A'}
            </h3>
          </div>
          <div className="h-12 w-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
            <Award className="h-6 w-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Topics Mastered</p>
            <h3 className="text-3xl font-bold text-emerald-400 mt-1">{data.topicsMasteredCount}</h3>
          </div>
          <div className="h-12 w-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <CheckCircle className="h-6 w-6" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Weak Topics</p>
            <h3 className="text-3xl font-bold text-amber-400 mt-1">{data.weakTopics.length}</h3>
          </div>
          <div className="h-12 w-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
            <AlertTriangle className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Recommended Next Action */}
      {data.recommendedNextAction && (
        <div className="bg-gradient-to-r from-amber-950/30 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start space-x-4">
            <div className="h-10 w-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-1">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">AI Recommended Next Action</span>
              <h3 className="text-lg font-bold text-white mt-0.5">{data.recommendedNextAction.title}</h3>
              <p className="text-sm text-slate-300 mt-1">{data.recommendedNextAction.description}</p>
            </div>
          </div>
          <button
            onClick={() => navigate(data.recommendedNextAction.link)}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-sm flex items-center space-x-2 shrink-0 transition-all"
          >
            <span>Start Practice</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Courses Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">My Active Courses</h2>
          <button
            onClick={() => navigate('/courses/new')}
            className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm rounded-xl flex items-center space-x-2 hover:from-cyan-300 transition-all"
          >
            <Plus className="h-4 w-4" />
            <span>Create Course</span>
          </button>
        </div>

        {data.courses.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-4">
            <BookOpen className="h-12 w-12 text-slate-600 mx-auto" />
            <h3 className="text-lg font-semibold text-slate-300">No courses created yet</h3>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Create your first course to upload study PDFs, generate smart notes, and practice with AI tutors.
            </p>
            <button
              onClick={() => navigate('/courses/new')}
              className="px-5 py-2.5 bg-cyan-500 text-slate-950 font-bold rounded-xl text-sm inline-flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Create Course Now</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.courses.map((course) => (
              <div
                key={course.id}
                onClick={() => navigate(`/courses/${course.id}`)}
                className="bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 cursor-pointer transition-all duration-200 group hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 text-xs font-semibold rounded-full">
                      {course.subject}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-3 group-hover:text-cyan-400 transition-colors">
                      {course.title}
                    </h3>
                  </div>
                  <div className="h-9 w-9 rounded-xl bg-slate-800 text-slate-400 group-hover:text-cyan-400 flex items-center justify-center">
                    <Play className="h-4 w-4" />
                  </div>
                </div>

                <p className="text-sm text-slate-400 mt-2 line-clamp-2">{course.description}</p>

                {/* Progress Bar */}
                <div className="mt-6 space-y-2">
                  <div className="flex justify-between text-xs font-medium text-slate-400">
                    <span>Course Progress</span>
                    <span className="text-cyan-400">{course.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Two-Column Grid: Recent Materials & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Materials */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white">Recent Materials</h3>
            <button onClick={() => navigate('/library')} className="text-xs font-semibold text-cyan-400 hover:underline">
              View All
            </button>
          </div>

          <div className="space-y-3">
            {data.recentMaterials.map((mat) => (
              <div
                key={mat.id}
                onClick={() => navigate(`/courses/${mat.courseId}/materials`)}
                className="p-3 bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 rounded-xl flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center shrink-0">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white truncate max-w-[200px]">{mat.title}</h4>
                    <p className="text-xs text-slate-400">{mat.courseTitle}</p>
                  </div>
                </div>
                <span className="text-xs text-slate-500">{mat.uploadedAt}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {data.recentActivities.map((act) => (
              <div key={act.id} className="flex items-start space-x-3 text-sm">
                <div className="h-2 w-2 rounded-full bg-cyan-400 mt-2 shrink-0" />
                <div className="flex-1">
                  <p className="text-slate-200">{act.text}</p>
                  <span className="text-xs text-slate-500 mt-0.5 block">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
