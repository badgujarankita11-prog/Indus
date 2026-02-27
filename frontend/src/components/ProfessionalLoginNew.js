import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const ProfessionalLoginNew = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const { login, loading, error, clearError } = useAuth();
  const navigate = useNavigate();

  const { email, password } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
    if (!password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    clearError();
    if (!validateForm()) return;
    const result = await login(formData);
    if (result.success) navigate('/dashboard');
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">

      <div className="lg:w-1/2 w-full flex items-center justify-center p-12 bg-gradient-to-br from-purple-600 to-indigo-600">
        <div className="text-center text-white">
          <h1 className="text-5xl font-bold mb-4">MemberHub Pro</h1>
          <p className="text-xl text-purple-100">Professional Member Management System</p>
        </div>
      </div>

      <div className="lg:w-1/2 w-full flex items-center justify-center p-12">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-white mb-6">Welcome Back</h2>

          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-100">
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-6">

            <input
              name="email"
              type="email"
              value={email}
              onChange={onChange}
              placeholder="Email"
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white border border-purple-400/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}

            <input
              name="password"
              type="password"
              value={password}
              onChange={onChange}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl bg-white/10 text-white border border-purple-400/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            {errors.password && <p className="text-red-400 text-sm">{errors.password}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 transition"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

          </form>

          <p className="mt-6 text-sm text-purple-200">
            Don’t have an account?{' '}
            <Link to="/register" className="text-white font-medium">
              Sign up
            </Link>
          </p>

        </div>
      </div>

    </div>
  );
};

export default ProfessionalLoginNew;