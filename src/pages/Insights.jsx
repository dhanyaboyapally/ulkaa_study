import Navbar from '../components/Navbar';

export default function Insights() {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '100px', color: '#fff' }}>
      <Navbar variant="tracking" />
      <div className="profile-container">
        <h1 style={{ fontFamily: 'Orbitron, sans-serif', color: '#00d4ff', marginBottom: '2rem' }}>
          Insights
        </h1>
        <p>Space analytics and insights coming soon...</p>
      </div>
    </div>
  );
}

