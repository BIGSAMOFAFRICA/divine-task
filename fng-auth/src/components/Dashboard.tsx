import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Phone, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!currentUser) {
    navigate('/');
    return null;
  }

  return (
    <div className="gradient-bg d-flex align-items-center justify-content-center">
      <div className="auth-card" style={{maxWidth: '600px'}}>
        <div className="text-center mb-4">
          <h1 className="display-4 fw-bold text-primary mb-2">FNG</h1>
          <p className="text-muted small">FRESH NOBLE GRAND</p>
        </div>

        <div className="bg-light rounded p-4 mb-4">
          <h2 className="h4 fw-bold d-flex align-items-center mb-3">
            <User className="me-2 text-primary" size={24} />
            Welcome back, {currentUser.fullName} 
          </h2>
          
          <div className="mb-2 d-flex align-items-center">
            <Phone className="me-2 text-primary" size={20} />
            <span className="fw-medium me-2">Phone:</span>
            <span>{currentUser.phone}</span>
          </div>
          
          {currentUser.email && (
            <div className="d-flex align-items-center">
              <Mail className="me-2 text-primary" size={20} />
              <span className="fw-medium me-2">Email:</span>
              <span>{currentUser.email}</span>
            </div>
          )}
        </div>

        <div className="alert alert-success text-center mb-4">
         You're successfully logged in to your FNG account
        </div>

        <div className="row mb-4">
          <div className="col-md-6 mb-3">
            <div className="bg-light rounded p-3 text-center">
              <h5 className="fw-semibold mb-2">Account Status</h5>
              <span className="badge bg-success">Active</span>
            </div>
          </div>
          
          <div className="col-md-6 mb-3">
            <div className="bg-light rounded p-3 text-center">
              <h5 className="fw-semibold mb-2">Member Since</h5>
              <span className="text-muted small">
                {new Date().toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="btn btn-danger w-100 py-2 d-flex align-items-center justify-content-center"
        >
          <LogOut className="me-2" size={20} />
          Logout
        </button>
      </div>
    </div>
  );
}