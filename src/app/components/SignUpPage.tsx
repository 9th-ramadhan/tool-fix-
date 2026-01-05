import { useState } from 'react';
import { Mail, Lock, User } from 'lucide-react';
import { registerUser } from '../../utils/storage';

interface SignUpPageProps {
  onSignUp: (email: string, password: string, name: string) => void;
  onBackToLogin: () => void;
}

export function SignUpPage({ onSignUp, onBackToLogin }: SignUpPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string) => {
    // Strict email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string) => {
    return password.length >= 6;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    // Validate name
    if (!formData.name.trim()) {
      newErrors.name = '⚠️ Name is required';
    }

    // Validate email
    if (!formData.email) {
      newErrors.email = '⚠️ Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = '⚠️ Invalid email format. Use: name@domain.com';
    }

    // Validate password
    if (!formData.password) {
      newErrors.password = '⚠️ Password is required';
    } else if (!validatePassword(formData.password)) {
      newErrors.password = '⚠️ Password must be at least 6 characters';
    }

    // Validate confirm password
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = '⚠️ Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    
    // Register user to localStorage
    const newUser = registerUser(formData.name, formData.email, formData.password);
    
    if (!newUser) {
      setErrors({ email: '⚠️ Email already registered. Please login instead.' });
      setIsLoading(false);
      return;
    }
    
    // Success - redirect to login
    setTimeout(() => {
      onSignUp(formData.email, formData.password, formData.name);
      setIsLoading(false);
    }, 500);
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#9EDA39] via-[#9EDA39] to-[#84CC16] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#0EA5E9] rounded-full blur-3xl animate-pulse-glow" />
      </div>

      {/* Floating Icons Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-6xl animate-float" style={{ animationDelay: '0s' }}>🌟</div>
        <div className="absolute top-40 right-20 text-5xl animate-float" style={{ animationDelay: '0.5s' }}>🚀</div>
        <div className="absolute bottom-20 left-20 text-6xl animate-float" style={{ animationDelay: '1s' }}>🎉</div>
        <div className="absolute bottom-40 right-10 text-5xl animate-float" style={{ animationDelay: '1.5s' }}>💪</div>
        <div className="absolute top-1/2 left-1/4 text-4xl animate-float" style={{ animationDelay: '0.8s' }}>⭐</div>
        <div className="absolute top-1/3 right-1/4 text-5xl animate-float" style={{ animationDelay: '1.2s' }}>🔥</div>
      </div>

      <div className="w-full max-w-md relative z-10 animate-fade-in">
        <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-10 hover-lift">
          {/* Mascot Character */}
          <div className="flex justify-center mb-6">
            <div className="relative animate-scale-in">
              <div className="w-32 h-32 bg-gradient-to-br from-[#9EDA39] to-[#84CC16] rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300">
                <span className="text-6xl">😊</span>
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-[#0EA5E9] rounded-full flex items-center justify-center shadow-lg animate-pulse-glow">
                <span className="text-2xl">👋</span>
              </div>
            </div>
          </div>
          
          <h1 className="text-center mb-2 text-black font-bold">Join TomoTask</h1>
          <p className="text-center text-black/60 mb-8 text-sm">Create your account to get started</p>
            
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-2 text-black font-semibold text-sm">Full Name *</label>
              <div className="relative">
                <User className="w-5 h-5 text-black/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className={`w-full pl-11 pr-4 py-3 bg-[#F3F4F6] text-black placeholder:text-black/40 rounded-xl border-2 ${
                    errors.name ? 'border-red-500' : 'border-transparent'
                  } focus:outline-none focus:border-[#9EDA39] focus:bg-white transition-all font-medium`}
                  placeholder="Enter your full name"
                />
              </div>
              {errors.name && <p className="text-red-500 text-xs mt-1 flex items-center gap-1 font-medium">{errors.name}</p>}
            </div>

            <div>
              <label className="block mb-2 text-black font-semibold text-sm">Email Address *</label>
              <div className="relative">
                <Mail className="w-5 h-5 text-black/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className={`w-full pl-11 pr-4 py-3 bg-[#F3F4F6] text-black placeholder:text-black/40 rounded-xl border-2 ${
                    errors.email ? 'border-red-500' : 'border-transparent'
                  } focus:outline-none focus:border-[#9EDA39] focus:bg-white transition-all font-medium`}
                  placeholder="your.email@university.edu"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1 flex items-center gap-1 font-medium">{errors.email}</p>}
            </div>
            
            <div>
              <label className="block mb-2 text-black font-semibold text-sm">Password *</label>
              <div className="relative">
                <Lock className="w-5 h-5 text-black/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  className={`w-full pl-11 pr-4 py-3 bg-[#F3F4F6] text-black placeholder:text-black/40 rounded-xl border-2 ${
                    errors.password ? 'border-red-500' : 'border-transparent'
                  } focus:outline-none focus:border-[#9EDA39] focus:bg-white transition-all font-medium`}
                  placeholder="Create a strong password"
                />
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1 flex items-center gap-1 font-medium">{errors.password}</p>}
            </div>

            <div>
              <label className="block mb-2 text-black font-semibold text-sm">Confirm Password *</label>
              <div className="relative">
                <Lock className="w-5 h-5 text-black/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  className={`w-full pl-11 pr-4 py-3 bg-[#F3F4F6] text-black placeholder:text-black/40 rounded-xl border-2 ${
                    errors.confirmPassword ? 'border-red-500' : 'border-transparent'
                  } focus:outline-none focus:border-[#9EDA39] focus:bg-white transition-all font-medium`}
                  placeholder="Confirm your password"
                />
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-xs mt-1 flex items-center gap-1 font-medium">{errors.confirmPassword}</p>}
            </div>
            
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#9EDA39] to-[#84CC16] text-white py-3.5 rounded-xl font-bold hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 hover-lift"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="animate-spin">🔄</span>
              ) : (
                <>
                  <span>Create Account</span>
                  <span className="text-xl">🎉</span>
                </>
              )}
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-black/60 text-sm">
              Already have an account?{' '}
              <button
                onClick={onBackToLogin}
                className="text-[#9EDA39] hover:underline font-bold transition-all"
              >
                Login Here
              </button>
            </p>
          </div>
        </div>
        
        <p className="text-center text-white/90 mt-4 text-sm font-medium">
          © 2025 TomoTask - Your Student Task Manager
        </p>
      </div>
    </div>
  );
}