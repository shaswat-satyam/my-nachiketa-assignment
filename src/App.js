import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Leaderboards from "./Components/Leaderboards";
import Profile from "./Components/Profile";
import Tournaments from "./Components/tournaments";
import Home from "./Components/Home";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="dashboard">
        {/* Sidebar */}
        <aside className="sidebar">
          <h2>Chess Dashboard</h2>
          <nav>
            <ul>
              <li>
                <Link to="/">🏠 Home</Link>
              </li>
              <li>
                <Link to="/leaderboards">🏆 Leaderboards</Link>
              </li>
              <li>
                <Link to="/tournaments"> Tournaments</Link>
              </li>
              <li>
                <Link to="/Profile">️ Profile</Link>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/leaderboards" element={<Leaderboards />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/tournaments" element={<Tournaments />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
