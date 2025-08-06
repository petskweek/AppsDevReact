import React from 'react';
import Header from './components/Header';
import Profile from './components/Profile';
import Footer from './components/Footer';
import './styles/App.css'; // Optional: If you want to add global styles

function App() {
  return (
    <div className="App">
      <Header />
      <Profile />
      <Footer />
    </div>
  );
}

export default App;
