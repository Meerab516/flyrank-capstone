import { NavLink, Route, Routes } from 'react-router-dom';
import Settings from './pages/Settings';
import './App.css';

function Home() {
  return (
    <div className="home">
      <h1>FlyRank Capstone</h1>
      <p>Welcome to the settings demo app.</p>
      <NavLink to="/settings" className="home__link">
        Go to Settings
      </NavLink>
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <nav className="app-nav" aria-label="Main">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}
