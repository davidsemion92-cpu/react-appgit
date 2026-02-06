import './App.css'

// A reusable Navigation Component
const Navbar = () => (
  <nav className="navbar">
    <div className="logo">MIKE.DEV</div>
    <div className="links">
      <span>Work</span>
      <span>About</span>
      <button className="cta-btn">Contact</button>
    </div>
  </nav>
);

function App() {
  return (
    <div className="app-container">
      <Navbar />
      
      <main className="hero">
        <h1 className="gradient-text">Building Digital <br/> Experiences.</h1>
        <p className="subtitle">
          Sophisticated React applications built with Vite for maximum performance.
        </p>
        <div className="hero-btns">
          <button className="primary-btn">View Projects</button>
          <button className="secondary-btn">Read Documentation</button>
        </div>
      </main>
    </div>
  )
}

export default App