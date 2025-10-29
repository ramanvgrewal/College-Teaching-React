import './App.css'

function App() {
  return (
    <div className="page">
      <header className="topbar">
        <h1>Welcome to React with Vite</h1>
        <h2>Welcome to my profile page</h2>
      </header>

      <main className="profile-container">
        <div className="profile-card">
          <h3 className="label">Name:</h3>
          <p className="value">Raman Grewal</p>

          <h3 className="label">RollNo:</h3>
          <p className="value">2300321530155</p>

          <h3 className="label">Branch:</h3>
          <p className="value">CSE-AIML</p>

          <h3 className="label">Section:</h3>
          <p className="value">B</p>

          <h3 className="label">College:</h3>
          <p className="value">ABES Engineering College</p>
        </div>
      </main>
    </div>
  )
}

export default App
