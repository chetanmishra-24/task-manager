import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// Force TS language server to re-evaluate imports
import { Toaster } from 'react-hot-toast';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ProjectsPage from './pages/ProjectsPage';
import TasksPage from './pages/TasksPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ProfilePage from './pages/ProfilePage';
import TeamMembersPage from './pages/TeamMembersPage';
import Layout from './components/Layout';

function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{ className: 'dark:bg-gray-800 dark:text-white' }} />
      <BrowserRouter>
        <Routes>
          <Route path='/login' element={<LoginPage />} />
          <Route path='/register' element={<RegisterPage />} />
          
          <Route element={<Layout />}>
            <Route path='/' element={<Navigate to="/dashboard" replace />} />
            <Route path='/dashboard' element={<DashboardPage />} />
            <Route path='/projects' element={<ProjectsPage />} />
            <Route path='/tasks' element={<TasksPage />} />
            <Route path='/analytics' element={<AnalyticsPage />} />
            <Route path='/team' element={<TeamMembersPage />} />
            <Route path='/profile' element={<ProfilePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
