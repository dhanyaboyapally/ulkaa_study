import Navbar from '../components/Navbar';

export default function AstroStrike() {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '100px', color: '#fff' }}>
      <Navbar variant="tracking" />
      <div className="profile-container">
        <h1 style={{ fontFamily: 'Orbitron, sans-serif', color: '#00d4ff', marginBottom: '2rem' }}>
          Astro Strike
        </h1>
        <p>Astro Strike game coming soon...</p>
      </div>
    </div>
  );
}

