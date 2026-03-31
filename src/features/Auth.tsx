import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { LogIn, User as UserIcon, Lock, GraduationCap, Monitor, ChefHat, CreditCard, BarChart3 } from 'lucide-react';
import { Role } from '../types';
import { toast } from 'sonner';

const roleConfig = {
  STUDENT: {
    icon: GraduationCap,
    title: 'Student Portal',
    description: 'Order food & track orders',
    color: 'bg-blue-600 hover:bg-blue-700',
    bgColor: 'bg-blue-50'
  },
  CASHIER: {
    icon: CreditCard,
    title: 'Cashier POS',
    description: 'Process payments & receipts',
    color: 'bg-green-600 hover:bg-green-700',
    bgColor: 'bg-green-50'
  },
  KITCHEN: {
    icon: ChefHat,
    title: 'Kitchen Display',
    description: 'Manage order preparation',
    color: 'bg-orange-600 hover:bg-orange-700',
    bgColor: 'bg-orange-50'
  },
  ADMIN: {
    icon: BarChart3,
    title: 'Admin Dashboard',
    description: 'Manage system & analytics',
    color: 'bg-purple-600 hover:bg-purple-700',
    bgColor: 'bg-purple-50'
  }
};

export const Auth: React.FC = () => {
  const { setUser, authenticateUser } = useStore();
  const [selectedRole, setSelectedRole] = useState<Role>('STUDENT');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const authenticatedUser = await authenticateUser(email, password);
      if (authenticatedUser) {
        setUser(authenticatedUser);
      } else {
        toast.error('Invalid email or password');
      }
    } catch (error) {
      console.error('Login failed:', error);
      toast.error('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-600 text-white mb-6 shadow-lg">
            <Monitor size={40} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">uniCenta Cafe</h1>
          <p className="text-xl text-gray-600">Debre Birhan University POS System</p>
          <p className="text-sm text-gray-500 mt-2">Open Source Point of Sale Solution</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Role Selection */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Select Your Role</h2>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(roleConfig).map(([role, config]) => {
                const Icon = config.icon;
                return (
                  <button
                    key={role}
                    onClick={() => setSelectedRole(role as Role)}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      selectedRole === role
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className={`w-8 h-8 mx-auto mb-2 ${
                      selectedRole === role ? 'text-blue-600' : 'text-gray-500'
                    }`} />
                    <h3 className="font-semibold text-sm text-center">{config.title}</h3>
                  </button>
                );
              })}
            </div>

            <div className={`mt-6 p-4 rounded-xl ${roleConfig[selectedRole].bgColor}`}>
              <div className="flex items-center gap-3">
                {React.createElement(roleConfig[selectedRole].icon, {
                  className: 'w-6 h-6 text-current'
                })}
                <div>
                  <h3 className="font-semibold text-gray-900">{roleConfig[selectedRole].title}</h3>
                  <p className="text-sm text-gray-600">{roleConfig[selectedRole].description}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Login Form */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Sign In</h2>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 px-4 rounded-lg text-white font-semibold transition-all duration-200 ${
                  isLoading
                    ? 'bg-gray-400 cursor-not-allowed'
                    : roleConfig[selectedRole].color + ' hover:shadow-lg transform hover:-translate-y-0.5'
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Signing In...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <LogIn size={20} />
                    Sign In as {roleConfig[selectedRole].title}
                  </div>
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <a href="#" className="text-sm text-blue-600 hover:underline">Forgot your password?</a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>uniCenta oPOS - Open Source Point of Sale System</p>
          <p className="mt-1">© 2026 Debre Birhan University Cafe Management</p>
        </div>
      </div>
    </div>
  );
};