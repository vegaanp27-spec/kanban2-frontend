import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Register from './Register';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header className="App-header">
          <nav className="nav">
            <Link to="/">Inicio</Link>
            <Link to="/register">Registro</Link>
          </nav>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </header>
      </div>
    </BrowserRouter>
  );
}

function Home() {
  return (
    <div>
      <h1>Bienvenido</h1>
      <p>Usa la página de Registro para crear una cuenta.</p>
    </div>
  );
}

export default App;
