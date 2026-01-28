import { Link } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { AlertCircle, CheckCircle, Mail } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const { resetPassword, isLoading } = useAuth();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage('');

    if (!email) {
      setMessage('Please enter your email address');
      setIsSuccess(false);
      return;
    }

    const result = await resetPassword(email);
    setMessage(result.message);
    setIsSuccess(result.success);
  };

  return (
    <div className="bg-white d-flex align-items-center justify-content-center">
      <div className="auth-card">
        <div className="mb-4">
          <Link to="/" className="text-decoration-none d-flex align-items-center mb-3">
             Back to Login
          </Link>
          <h1 className="h3 fw-medium">Forgot Password?</h1>
          <p className="text-muted">
            No worries! Enter your email address and we'll send you a link to reset your password.
          </p>
        </div>

        {message && (
          <div className={`alert ${isSuccess ? 'alert-success' : 'alert-danger'} d-flex align-items-center mb-3`} role="alert">
            {isSuccess ? (
              <CheckCircle className="me-2" size={20} />
            ) : (
              <AlertCircle className="me-2" size={20} />
            )}
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-medium">Email Address</label>
            <div className="input-group">
              <span className="input-group-text">
                <Mail size={20} />
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-dark w-100 py-2 mb-3"
            disabled={isLoading}
          >
            {isLoading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>

 <hr />
        <p className="text-center text-muted ">
          Remember your password?{' '}
          <Link to="/" className="btn btn-primary text-decoration-none fw-medium">
            Sign in
          </Link>
        </p>

       
      </div>
    </div>
  );
}