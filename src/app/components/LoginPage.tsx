import { useState } from 'react';
import { Mail, Lock } from 'lucide-react';
import { validateLogin } from '../../utils/storage';

interface LoginPageProps {
  onLogin: (email: string, password: string) => void;
  onSignUp: () => void;
}

export function LoginPage({ onLogin, onSignUp }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string) => {
    // Strict email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!email || !password) {
      setError('⚠️ Please fill in all fields');
      setIsLoading(false);
      return;
    }

    if (!validateEmail(email)) {
      setError('⚠️ Invalid email format. Use: name@domain.com');
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('⚠️ Password must be at least 6 characters');
      setIsLoading(false);
      return;
    }

    // Validate user from localStorage
    const user = validateLogin(email, password);
    
    if (!user) {
      setError('⚠️ Invalid email or password. Please sign up if you don\'t have an account.');
      setIsLoading(false);
      return;
    }

    // Success - login
    setTimeout(() => {
      onLogin(email, password);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0EA5E9] via-[#0EA5E9] to-[#0284C7] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#9EDA39] rounded-full blur-3xl animate-pulse-glow" />
      </div>

      {/* Floating Icons Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-6xl animate-float" style={{ animationDelay: '0s' }}>📚</div>
        <div className="absolute top-40 right-20 text-5xl animate-float" style={{ animationDelay: '0.5s' }}>✏️</div>
        <div className="absolute bottom-20 left-20 text-6xl animate-float" style={{ animationDelay: '1s' }}>📝</div>
        <div className="absolute bottom-40 right-10 text-5xl animate-float" style={{ animationDelay: '1.5s' }}>🎓</div>
        <div className="absolute top-1/2 left-1/4 text-4xl animate-float" style={{ animationDelay: '0.8s' }}>💡</div>
        <div className="absolute top-1/3 right-1/4 text-5xl animate-float" style={{ animationDelay: '1.2s' }}>🎯</div>
      </div>

      <div className="w-full max-w-md relative z-10 animate-fade-in">
        <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-10 hover-lift">
          {/* Mascot Character */}
          <div className="flex justify-center mb-6">
            <div className="relative animate-scale-in">
              <div className="w-32 h-32 bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300">
                <span className="text-6xl">🎓</span>
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-[#9EDA39] rounded-full flex items-center justify-center shadow-lg animate-pulse-glow">
                <span className="text-2xl">✨</span>
              </div>
            </div>
          </div>
          
          <h1 className="text-center mb-2 text-black font-bold">TomoTask</h1>
          <p className="text-center text-black/60 mb-8 text-sm">Your Student Task Manager</p>
          
          {error && (
            <div className="bg-red-50 border-2 border-red-500 text-red-700 px-4 py-3 rounded-xl mb-4 flex items-center gap-2 animate-scale-in">
              <span className="text-xl">⚠️</span>
              <p className="text-sm flex-1 font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block mb-2 text-black font-semibold text-sm">Email Address</label>
              <div className="relative">
                <Mail className="w-5 h-5 text-black/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-[#F3F4F6] text-black placeholder:text-black/40 rounded-xl border-2 border-transparent focus:outline-none focus:border-[#0EA5E9] focus:bg-white transition-all font-medium"
                  placeholder="your.email@university.edu"
                />
              </div>
            </div>
            
            <div>
              <label className="block mb-2 text-black font-semibold text-sm">Password</label>
              <div className="relative">
                <Lock className="w-5 h-5 text-black/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-[#F3F4F6] text-black placeholder:text-black/40 rounded-xl border-2 border-transparent focus:outline-none focus:border-[#0EA5E9] focus:bg-white transition-all font-medium"
                  placeholder="Enter your password"
                />
              </div>
            </div>
            
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] text-white py-3.5 rounded-xl font-bold hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 hover-lift"
            >
              <span>Login to Dashboard</span>
              <span className="text-xl">🚀</span>
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-black/60 text-sm">
              Don't have an account?{' '}
              <button
                onClick={onSignUp}
                className="text-[#0EA5E9] hover:underline font-bold transition-all"
              >
                Sign Up Free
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