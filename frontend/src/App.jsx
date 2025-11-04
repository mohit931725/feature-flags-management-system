import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FlagDashboard from "./pages/FlagDashboard";
import "./App.css";

function App() {
  return (
    <Router>
      {/* Header */}
      <header>Feature Flags Dashboard</header>

      {/* Main content */}
      <div className="container">
        <Routes>
          <Route path="/" element={<FlagDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
