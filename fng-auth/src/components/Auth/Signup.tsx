import { Phone, Mail, User, Lock, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { useAuth } from '../../contexts/AuthContext';

export default function Signup() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { signup, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.fullName || !formData.phone || !formData.password) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.phone.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    const result = await signup({
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email || undefined,
      password: formData.password
    });

    if (result.success) {
      setSuccess(result.message);
      setTimeout(() => {
        navigate('/', { state: { message: 'Account created successfully! Please sign in.' } });
      }, 1500);
    } else {
      setError(result.message);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="gradient-bg d-flex align-items-center justify-content-center">
      <div className="auth-card">
        <div className="text-center mb-4">
          <h1 className="display-4 fw-bold text-primary">FNG</h1>
          <p className="text-muted small">Fresh Noble Grand</p>
          <h2 className="h4 fw-semibold">Create Your Account</h2>
          <p className="text-muted">Start saving today! 💰✨</p>
        </div>

        <div className="mb-3">
          <div className="progress mb-2" style={{height: '8px'}}>
            <div className="progress-bar bg-primary" style={{width: '100%'}}></div>
          </div>
          <p className="text-center small text-muted">Complete Registration</p>
        </div>

        {error && (
          <div className="alert alert-danger d-flex align-items-center mb-3" role="alert">
            <AlertCircle className="me-2" size={20} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="alert alert-success d-flex align-items-center mb-3" role="alert">
            <CheckCircle className="me-2" size={20} />
            <span>{success}</span>
          </div>
        )}

        <div className="alert alert-info mb-3">
          <strong>Phone Verification:</strong><br />
          SMS code will be shown on-screen (90% of customers use phone verification)
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-medium">Full Name *</label>
            <div className="input-group">
              <span className="input-group-text">
                <User size={20} />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-medium">Phone Number *</label>
            <div className="input-group">
              <span className="input-group-text">
                <Phone size={20} />
              </span>
              <input
                type="tel"
                className="form-control"
                placeholder="08012345678"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div className="form-text">Your primary identifier (e.g. 08012345678 or +2348012345678)</div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-medium">Email Address (Optional)</label>
            <div className="input-group">
              <span className="input-group-text">
                <Mail size={20} />
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="john@example.com (optional)"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div className="form-text">Optional - for account recovery only</div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-medium">Password *</label>
            <div className="input-group">
              <span className="input-group-text">
                <Lock size={20} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                placeholder="Create a secure password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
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
            <div className="form-text">Minimum 6 characters</div>
          </div>

          <button
            type="submit"
            className="btn btn-gradient w-100 py-2 mb-3"
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Create Account →'}
          </button>
        </form>

        <p className="text-center text-muted">
          Already have an account?{' '}
          <Link to="/" className="text-decoration-none fw-medium">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}