
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';

function App() {
  return (
    <Router basename="/ORION">
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={
          <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center font-mono p-4 text-center">
            <h1 className="text-4xl text-destructive mb-4">ERR_404 // NODE_NOT_FOUND</h1>
            <p className="text-muted-foreground mb-8">THE REQUESTED SECTOR DOES NOT EXIST IN CURRENT ORBITAL PATH.</p>
            <a href="/" className="border border-primary text-primary px-6 py-2 hover:bg-primary hover:text-background transition-colors uppercase text-sm">
              RETURN_TO_BASE
            </a>
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;
