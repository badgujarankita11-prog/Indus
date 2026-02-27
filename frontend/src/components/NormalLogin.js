import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const NormalLogin = () => {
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

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    clearError();

    if (!validateForm()) {
      return;
    }

    const result = await login(formData);

    if (result.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 animate-fadeIn">
      <div className="sm:mx-auto sm:w-full sm:max-w-md animate-slideIn">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 card-hover">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 animate-bounce">
              Member Management
            </h2>
            <p className="mt-2 text-sm text-gray-600 animate-fadeIn">
              Sign in to your account
            </p>
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm alert-error">
              {error}
            </div>
          )}

          <form className="mt-8 space-y-6" onSubmit={onSubmit}>
            <div className="input-group">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={onChange}
                  className={`form-input ${errors.email ? 'form-input-error' : ''}`}
                  placeholder="Enter your email"
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-sm text-red-600 animate-shake">{errors.email}</p>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={onChange}
                  className={`form-input ${errors.password ? 'form-input-error' : ''}`}
                  placeholder="Enter your password"
                />
              </div>
              {errors.password && (
                <p className="mt-2 text-sm text-red-600 animate-shake">{errors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                  Forgot your password?
                </a>
              </div>
            </div>

            <div className="button-group">
              <button
                type="submit"
                disabled={loading}
                className={`btn-primary ${loading ? 'animate-pulse' : ''}`}
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 button-group">
              <button
                type="button"
                className="w-full inline-flex justify-center py-2 px-4 btn-info"
              >
                <span className="sr-only">Sign in with Google</span>
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.126 1.007-2.653 1.553-4.367 1.553-3.38 0-6.233-2.12-7.36-5.106C6.227 11.5 6 9.72 6 7.92c0 1.787.227 3.567.12 4.867 1.127 2.987 3.987 5.107 7.36 5.107 1.713 0 3.24-.547 4.367-1.553.933-.947 1.547-2.293 1.787-4.133H12.48z" fill="#4285F4"/>
                  <path d="M6.48 13.92c-.12-.6-.18-1.227-.18-1.867 0-.64.06-1.267.18-1.867H6.48v3.734z" fill="#34A853"/>
                  <path d="M12.48 10.92V7.587H18.4c.12.4.18.8.18 1.2 0 3.38-2.12 6.233-5.107 7.36-.64.24-1.307.36-2 .36-3.38 0-1.067-.12-2.133-.36-2.133H12.48z" fill="#FBBC05"/>
                  <path d="M6.48 7.587c1.127-2.987 3.987-5.107 7.36-5.107 1.713 0 3.24.547 4.367 1.553.933.947 1.547 2.293 1.787 4.133H12.48V7.587z" fill="#EA4335"/>
                </svg>
              </button>

              <button
                type="button"
                className="w-full inline-flex justify-center py-2 px-4 btn-primary"
              >
                <span className="sr-only">Sign in with Facebook</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </button>

              <button
                type="button"
                className="w-full inline-flex justify-center py-2 px-4 btn-secondary"
              >
                <span className="sr-only">Sign in with GitHub</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-.998-1.485-1.997v-2.62c0-1 .835-1.485 1.485-1.485h3.68c1.912 0 3.52.837 3.52 2.653v6.738c0 1.816-1.608 2.653-3.52 2.653h-3.68c-1.65 0-1.485.485-1.485 1.485v2.62c0 .999.44 1.485 1.485 1.997 0 .316.247.577.793.577 4.033 0 .68-.695 1.416-2.207 1.416v2.234c0 .316.194.466.793.577 8.207-1.587 4.77-6.085 4.77-11.387z"/>
                </svg>
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-gray-600">
            Not a member?{' '}
            <Link
              to="/register"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              Sign up now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NormalLogin;
