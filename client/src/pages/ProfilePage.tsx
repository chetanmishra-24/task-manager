import { motion } from 'framer-motion';
import { Mail, Shield, Calendar } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

function ProfilePage() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-gray-900 dark:text-white"
      >
        My Profile
      </motion.h1>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden"
      >
        <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>
        <div className="px-6 sm:px-10 pb-10 relative">
          <div className="flex justify-between items-end mb-6">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-gray-800 bg-blue-600 flex items-center justify-center text-white text-4xl sm:text-5xl font-bold -mt-12 sm:-mt-16 z-10 relative shadow-lg">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <button className="bg-white dark:bg-gray-700 text-gray-700 dark:text-white border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 px-4 py-2 rounded-xl text-sm font-medium transition-colors">
              Edit Profile
            </button>
          </div>

          <div className="space-y-1 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{user?.name}</h2>
            <p className="text-gray-500 dark:text-gray-400 capitalize">{user?.role} • TaskPilot AI</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2 border-b dark:border-gray-700 pb-2">Contact Information</h3>
              <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                <Mail className="text-gray-400" size={18} />
                <span>{user?.email}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2 border-b dark:border-gray-700 pb-2">Account Details</h3>
              <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                <Shield className="text-gray-400" size={18} />
                <span className="capitalize">{user?.role} Access</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                <Calendar className="text-gray-400" size={18} />
                <span>Joined May 2026</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default ProfilePage;
