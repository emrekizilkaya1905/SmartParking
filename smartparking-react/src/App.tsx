import './App.css'

function App() {
  return (
    <main className="container py-5">
      <h1 className="h3 mb-3">SmartParking Admin</h1>
      {/* Test Bootstrap before adding the dashboard. */}
      <button
        type="button"
        className="btn btn-primary"
        data-bs-toggle="collapse"
        data-bs-target="#bootstrap-test"
        aria-expanded="false"
        aria-controls="bootstrap-test"
      >
        Testa Bootstrap
      </button>
      <div className="collapse" id="bootstrap-test">
        <p className="alert alert-success mt-3">Bootstrap fungerar!</p>
      </div>
    </main>
  )
}

export default App
