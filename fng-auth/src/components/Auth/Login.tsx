import { Phone, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function Login() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!identifier || !password) {
      setError('Please fill in all fields');
      return;
    }

    const result = await login(identifier, password);
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="gradient-bg d-flex align-items-center justify-content-center">
      <div className="auth-card">
        <div className="text-center mb-4">
          <h1 className="display-4 fw-bold text-primary">FNG</h1>
          <p className="text-muted small">FRESH NOBLE GRAND</p>
          <h2 className="h4 fw-semibold"> 🌟 Welcome back 🌟</h2>
        </div>

        {error && (
          <div className="alert alert-danger d-flex align-items-center mb-3" role="alert">
            <AlertCircle className="me-2" size={20} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-medium">Email or Phone Number</label>
            <div className="input-group">
              <span className="input-group-text">
                <Phone size={20} />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="email@example.com or 08012345678"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-medium">Password</label>
            <div className="input-group">
              <span className="input-group-text">
                <Lock size={20} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" disabled={isLoading} />
              <label className="form-check-label text-muted">Remember me</label>
            </div>
            <Link to="/forgot-password" className="text-decoration-none">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="btn btn-gradient w-100 py-2 mb-3"
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Sign In →'}
          </button>
        </form>

        <p className="text-center text-muted">
          Don't have an account?{' '}
          <Link to="/signup" className="text-decoration-none fw-medium">
            Sign Up
          </Link>
        </p>

        <hr />
        <div className="text-center">
          <p className="fw-medium text-muted mb-2">Demo Credentials</p>
          <div className="small text-muted">
            <p className="mb-1">Test Account:</p>
            <p className="mb-1">user@fng.com or 08012345678</p>
            <p className="mb-0">user123</p>
          </div>
        </div>

        <p className="text-center small text-muted mt-3">
          Need help? Contact{' '}
          <a href="mailto:support@fng.com" className="text-decoration-none">
            support@fng.com
          </a>
        </p>
      </div>
    </div>
  );
}