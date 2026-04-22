import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';

import Home from './pages/Home.tsx';
import Services from './pages/Services';
import Products from './pages/Products';
import Contact from './pages/Contact';

import './App.css';

function App() {
  const [petType, setPetType] = useState('todos');

  return (
    <Router>
      <div className="App">
        {/* HEADER com Navegação */}
        <header className="header">
          <div className="logo">
            <h1>🐾 PetLovers Shop</h1>
          </div>
          <nav className="nav">
            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              🏠 Home
            </NavLink>

            <NavLink to="/services" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              🛁 Serviços
            </NavLink>

            <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              🛒 Produtos
            </NavLink>

            <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              📞 Contato
            </NavLink>
          </nav>
        </header>

        {/* Rotas */}
        <main className="main">
          <Routes>
            <Route path="/" element={<Home petType={petType} setPetType={setPetType} />} />
            <Route path="/services" element={<Services />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>🐶 PetLovers Shop © 2024 - Amor em 4 patas!</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;