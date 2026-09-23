import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import AppLayout from '../layouts/AppLayout';
import CourseLayout from '../layouts/CourseLayout';

// Public Pages
import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import AboutPage from '../pages/AboutPage';
import FeaturesPage from '../pages/FeaturesPage';
import ContactPage from '../pages/ContactPage';

// Student Pages
import DashboardPage from '../pages/DashboardPage';
import CoursesPage from '../pages/CoursesPage';
import CreateCoursePage from '../pages/CreateCoursePage';
import CourseOverviewPage from '../pages/CourseOverviewPage';
import MaterialsPage from '../pages/MaterialsPage';
import TutorPage from '../pages/TutorPage';
import NotesPage from '../pages/NotesPage';
import FlashcardsPage from '../pages/FlashcardsPage';
import QuizzesPage from '../pages/QuizzesPage';
import QuizAttemptPage from '../pages/QuizAttemptPage';
import QuizResultsPage from '../pages/QuizResultsPage';
import CourseAnalyticsPage from '../pages/CourseAnalyticsPage';
import RecommendationsPage from '../pages/RecommendationsPage';
import LibraryPage from '../pages/LibraryPage';
import OverallAnalyticsPage from '../pages/OverallAnalyticsPage';
import ProgressPage from '../pages/ProgressPage';
import CareerPage from '../pages/CareerPage';
import ResumeAnalyzerPage from '../pages/ResumeAnalyzerPage';
import SkillGapPage from '../pages/SkillGapPage';
import InterviewPage from '../pages/InterviewPage';
import GroupsPage from '../pages/GroupsPage';
import RewardsPage from '../pages/RewardsPage';
import ProfilePage from '../pages/ProfilePage';
import SettingsPage from '../pages/SettingsPage';
import NotificationsPage from '../pages/NotificationsPage';
import HelpPage from '../pages/HelpPage';

// Admin Pages
import AdminDashboardPage from '../pages/AdminDashboardPage';
import AdminUsersPage from '../pages/AdminUsersPage';
import AdminCoursesPage from '../pages/AdminCoursesPage';
import AdminAnalyticsPage from '../pages/AdminAnalyticsPage';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Unauthenticated Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/features" element={<FeaturesPage />} />
      <Route path="/contact" element={<ContactPage />} />

      {/* Student Authenticated Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/new" element={<CreateCoursePage />} />

          {/* Nested Course Hub with Sub-Navigation Layout */}
          <Route path="/courses/:courseId" element={<CourseLayout />}>
            <Route index element={<CourseOverviewPage />} />
            <Route path="materials" element={<MaterialsPage />} />
            <Route path="tutor" element={<TutorPage />} />
            <Route path="notes" element={<NotesPage />} />
            <Route path="flashcards" element={<FlashcardsPage />} />
            <Route path="quizzes" element={<QuizzesPage />} />
            <Route path="quizzes/:quizId" element={<QuizAttemptPage />} />
            <Route path="results" element={<QuizResultsPage />} />
            <Route path="analytics" element={<CourseAnalyticsPage />} />
            <Route path="recommendations" element={<RecommendationsPage />} />
          </Route>

          <Route path="/library" element={<LibraryPage />} />
          <Route path="/analytics" element={<OverallAnalyticsPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/career/resume" element={<ResumeAnalyzerPage />} />
          <Route path="/career/skills" element={<SkillGapPage />} />
          <Route path="/career/interview" element={<InterviewPage />} />
          <Route path="/groups" element={<GroupsPage />} />
          <Route path="/rewards" element={<RewardsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/help" element={<HelpPage />} />
        </Route>
      </Route>

      {/* Admin Protected Routes */}
      <Route element={<ProtectedRoute requireAdmin={true} />}>
        <Route element={<AppLayout />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/courses" element={<AdminCoursesPage />} />
          <Route path="/admin/analytics" element={<AdminAnalyticsPage />} />
        </Route>
      </Route>

      {/* Fallback Catch-all Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
