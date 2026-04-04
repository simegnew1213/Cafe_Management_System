import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { LogIn, User as UserIcon, Lock, GraduationCap, Monitor, ChefHat, CreditCard, BarChart3, UserPlus } from 'lucide-react';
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
  const { setUser, authenticateUser, registerUser } = useStore();
  const [isSignup, setIsSignup] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role>('STUDENT');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const authenticatedUser = await authenticateUser(email, password);
      if (authenticatedUser) {
        setSelectedRole(authenticatedUser.role);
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

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const newUser = await registerUser(email, password, name, selectedRole);
      if (newUser) {
        setUser(newUser);
      }
    } catch (error) {
      console.error('Signup failed:', error);
      toast.error('Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/background.webp')" }} />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="max-w-4xl w-full">
          {/* Page Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl">
              <img src="/cafe.jpg" alt="Cafe logo" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-8 text-white">
            <h1 className="text-4xl font-bold mb-2">uniCenta Cafe</h1>
            <p className="text-xl">Debre Birhan University POS System</p>
            <p className="text-sm mt-2">Open Source Point of Sale Solution</p>
          </div>
        </div>

        <div className="max-w-md w-full">
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              {isSignup ? 'Sign Up' : 'Sign In'}
            </h2>

            <form onSubmit={isSignup ? handleSignup : handleLogin} className="space-y-6">
              {isSignup && (
                <> 
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value as Role)}
                      className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    >
                      <option value="STUDENT">Student</option>
                      <option value="CASHIER">Cashier</option>
                      <option value="KITCHEN">Kitchen</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                    <p className="text-xs text-gray-500 mt-1">Choose your account role. Admin role may require special approval.</p>
                  </div>
                </>
              )}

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
                    {isSignup ? 'Creating Account...' : 'Signing In...'}
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    {isSignup ? <UserPlus size={20} /> : <LogIn size={20} />}
                    {isSignup ? `Sign Up as ${roleConfig[selectedRole].title}` : 'Sign In'}
                  </div>
                )}
              </button>
            </form>

            <div className="mt-6 text-center space-y-2">
              <button
                type="button"
                onClick={() => setIsSignup(!isSignup)}
                className="text-sm text-blue-600 hover:underline"
              >
                {isSignup ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
              </button>
              {!isSignup && (
                <a href="#" className="block text-sm text-blue-600 hover:underline">Forgot your password?</a>
              )}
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