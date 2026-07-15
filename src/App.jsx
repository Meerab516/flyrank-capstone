import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import Settings from './pages/Settings';
import './App.css';

function Home() {
  return (
    <section className="home">
      <h1>FlyRank Capstone</h1>
      <p>Front-End AI Engineering internship project.</p>
      <NavLink to="/settings" className="home__link">
        Go to settings
      </NavLink>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="app-nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Home
          </NavLink>
          <NavLink to="/settings" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Settings
          </NavLink>
        </nav>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
