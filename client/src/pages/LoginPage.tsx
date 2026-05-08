import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import api from '../api/api';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';
import { LogIn, Shield, User as UserIcon } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const response = await api.post('/auth/login', data);
      setAuth(response.data.token, response.data.user);
      toast.success('Logged in successfully!');
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  const handleDemoLogin = async (role: 'admin' | 'member') => {
    const email = role === 'admin' ? 'admin@taskpilot.com' : 'member@taskpilot.com';
    const password = 'password123';
    
    try {
      const response = await api.post('/auth/login', { email, password });
      setAuth(response.data.token, response.data.user);
      toast.success(`Logged in as ${role} successfully!`);
      navigate('/dashboard');
    } catch (error: any) {
      try {
        const response = await api.post('/auth/register', { 
          name: role === 'admin' ? 'Admin User' : 'Member User', 
          email, 
          password,
          role
        });
        setAuth(response.data.token, response.data.user);
        toast.success(`Registered and logged in as ${role}!`);
        navigate('/dashboard');
      } catch (regError) {
        toast.error(`Demo ${role} login failed.`);
      }
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4'>
      <div className='w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden'>
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400">
              <LogIn size={32} />
            </div>
          </div>
          <h1 className='text-3xl font-bold text-center text-gray-900 dark:text-white mb-2'>Welcome Back</h1>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-8">Sign in to continue to TaskPilot AI</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
              <input
                {...register('email')}
                placeholder='you@example.com'
                className={`w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
              <input
                {...register('password')}
                type='password'
                placeholder='••••••••'
                className={`w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-xl transition-colors disabled:opacity-70 flex justify-center items-center'
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 flex flex-col gap-3">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
              <span className="flex-shrink-0 mx-4 text-gray-400 dark:text-gray-500 text-sm">Quick Login</span>
              <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleDemoLogin('admin')}
                type="button"
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-xl hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors font-medium text-sm border border-emerald-200 dark:border-emerald-800"
              >
                <Shield size={16} /> Admin
              </button>
              <button 
                onClick={() => handleDemoLogin('member')}
                type="button"
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors font-medium text-sm border border-blue-200 dark:border-blue-800"
              >
                <UserIcon size={16} /> Member
              </button>
            </div>
          </div>

          <p className="mt-8 text-center text-gray-600 dark:text-gray-400">
            Don't have an account? <Link to="/register" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
