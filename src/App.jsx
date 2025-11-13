import React from 'react';
import Home from './pages/Home';
import Navbar from './components/NavBar';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Home />
    </div>
  );
}
