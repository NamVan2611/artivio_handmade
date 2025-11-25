"use client";
import { useState } from 'react';

type Props = {
  mode: 'login' | 'register';
  onSubmit: (data: any) => void;
}

export default function AuthForm({ mode, onSubmit }: Props) {
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ensure we're sending the right data based on mode
    if (mode === 'register') {
      if (!username.trim() || !email.trim() || !password.trim()) {
        alert('Please fill in all fields');
        return;
      }
      onSubmit({ username: username.trim(), email: email.trim(), password });
    } else {
      if (!usernameOrEmail.trim() || !password.trim()) {
        alert('Please fill in all fields');
        return;
      }
      onSubmit({ usernameOrEmail: usernameOrEmail.trim(), password });
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {mode === 'register' && (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="flex items-center gap-2">
                <span>👤</span> Username
              </span>
            </label>
            <input 
              className="input-clean" 
              placeholder="Enter your username"
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <span className="flex items-center gap-2">
                <span>✉️</span> Email
              </span>
            </label>
            <input 
              type="email" 
              className="input-clean" 
              placeholder="your.email@example.com"
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
          </div>
        </>
      )}
      {mode === 'login' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <span className="flex items-center gap-2">
              <span>👤</span> Username or Email
            </span>
          </label>
          <input 
            className="input-clean" 
            placeholder="Enter your username or email"
            value={usernameOrEmail} 
            onChange={e => setUsernameOrEmail(e.target.value)} 
            required 
          />
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <span className="flex items-center gap-2">
            <span>🔒</span> Password
          </span>
        </label>
        <div className="relative">
          <input 
            type={showPassword ? "text" : "password"} 
            className="input-clean pr-10" 
            placeholder="Enter your password"
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-blue"
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        </div>
      </div>
      <button className="btn-secondary w-full py-3 text-base" type="submit">
        {mode === 'login' ? '✨ Sign In' : '🎉 Create Account'}
      </button>
    </form>
  );
}





