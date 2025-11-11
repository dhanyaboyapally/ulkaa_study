import { useAuth0 } from '@auth0/auth0-react';
import Profile from '../components/Profile';
import Navbar from '../components/Navbar';

export default function Dashboard() {
  const { isAuthenticated } = useAuth0();

  if (!isAuthenticated) {
    return (
      <div className="auth0-login-container">
        <div className="auth0-login-box">
          <h2 className="auth0-login-title">Please log in to access the Dashboard</h2>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', paddingTop: '100px' }}>
      <Navbar variant="simple" />
      <Profile />
    </div>
  );
}

