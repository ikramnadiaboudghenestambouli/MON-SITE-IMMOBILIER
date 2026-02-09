import { useState } from 'react';
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('login');

  return (
    <div className="App">
      <nav style={{ 
        padding: '15px', 
        backgroundColor: '#f8f9fa', 
        borderBottom: '1px solid #ddd',
        display: 'flex',
        gap: '10px'
      }}>
        <button 
          onClick={() => setCurrentPage('login')}
          style={{
            padding: '8px 15px',
            backgroundColor: currentPage === 'login' ? '#007bff' : '#e9ecef',
            color: currentPage === 'login' ? 'white' : 'black',
            border: 'none',
            cursor: 'pointer',
            borderRadius: '4px'
          }}
        >
          Connexion
        </button>
        <button 
          onClick={() => setCurrentPage('register')}
          style={{
            padding: '8px 15px',
            backgroundColor: currentPage === 'register' ? '#007bff' : '#e9ecef',
            color: currentPage === 'register' ? 'white' : 'black',
            border: 'none',
            cursor: 'pointer',
            borderRadius: '4px'
          }}
        >
          Inscription
        </button>
      </nav>

      <div>
        {currentPage === 'login' && <Login />}
        {currentPage === 'register' && <Register />}
      </div>
    </div>
  );
}

export default App;