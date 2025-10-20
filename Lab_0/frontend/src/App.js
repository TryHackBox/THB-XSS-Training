import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Welcome from './pages/Welcome';
import Home from './pages/Home';
import Explain from './pages/Explain';
import Task1 from './pages/Task1';
import Signup from './pages/Signup';
import Login from './pages/Login';
import DavidDashboard from './pages/DavidDashboard';
import ProductPage from './pages/ProductPage';


function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/Home" element={<Home />} />
            <Route path="/Explain" element={<Explain />} />
            <Route path="/task1" element={<Task1 />} />
            <Route path="/Signup" element={<Signup />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/DavidDash" element={<DavidDashboard />} />
            <Route path="/ProductPage" element={<ProductPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;