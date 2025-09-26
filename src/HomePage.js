
import React from 'react';
import './cssf/HomePage.css';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', marginTop: '20vh' }}>
      <h1>Welcome to Dementia Screening</h1>
      <button onClick={() => navigate('/chat')} style={{ padding: '10px 20px', fontSize: '18px' }}>
        Start Chat
      </button>
    </div>
  );
}

export default HomePage;
