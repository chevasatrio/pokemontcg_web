import React from 'react';
import './app.css';

function App() {
    return (
        <div style={{
            color: 'white',
            padding: '20px',
            background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <div style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '2px solid #fbbf24',
                borderRadius: '10px',
                padding: '30px',
                textAlign: 'center',
                maxWidth: '600px'
            }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>
                    🚀 REACT APP IS WORKING!
                </h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>
                    If you can see this message, React is successfully rendering in your browser.
                </p>
                <div style={{ fontSize: '1.5rem', marginBottom: '20px' }}>
                    ✅ Vite Dev Server: Running<br/>
                    ✅ React Components: Loading<br/>
                    ✅ JSX Compilation: Working<br/>
                    ✅ Hot Reload: Active
                </div>
                <button
                    style={{
                        background: '#fbbf24',
                        color: 'black',
                        border: 'none',
                        padding: '15px 30px',
                        borderRadius: '5px',
                        fontSize: '1.1rem',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}
                    onClick={() => alert('React onClick is working! 🎉')}
                >
                    Test React Interaction
                </button>
            </div>
        </div>
    );
}

export default App;