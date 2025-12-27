import { useState } from 'react';
import './App.css';

function App() {
  // Define menu items
  const [menuItems] = useState([
    { title: 'Dashboard', icon: '📊' },
    { title: 'Widgets', icon: '🧩' },
    { title: 'Settings', icon: '⚙️' },
  ]);

  // Define widgets
  const [widgets] = useState([
    { title: 'Widget 1', content: 'This is widget 1' },
    { title: 'Widget 2', content: 'This is widget 2' },
    { title: 'Widget 3', content: 'This is widget 3' },
  ]);

  // Result from backend
  const [result, setResult] = useState(null);
  const [results, setResults] = useState([]);

  // Function to call the backend
  const compute = async () => {
    const response = await fetch('http://localhost:8000/api/compute');
    await response.json();
  };

  const computesingle = async () => {
    const response = await fetch('http://localhost:8000/api/compute-single');
    const data = await response.json();
    setResult(data.result);
  };

  const fetchResults = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/compute/results');
      const data = await response.json();
      // Ensure data.results is an array, even if empty
      setResults(Array.isArray(data.results) ? data.results : []);
    } catch (error) {
      console.error("Error fetching results:", error);
      setResults([]); // Fallback to empty array on error
    }
  };

  return (
    <div className="app-container">
      {/* Left Menu Bar */}
      <div className="menu-bar">
        {menuItems.map((item, index) => (
          <div key={index} className="menu-item">
            {item.icon} {item.title}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h1>Dashboard</h1>
        <button onClick={computesingle} className="compute-button">Compute</button>
        {result !== null && <p className="result">Result: {result}</p>}
        <br />
        <button onClick={compute} className="compute-button">Compute</button>
        <br />
        <button onClick={fetchResults}>Show Compute History</button>
        <ul>
          {/* Only render if results is an array */}
          {results.length > 0 ? (
              results.map((result) => (
                  <li key={result.id}>
                    Result: {result.result}, Computed at: {new Date(result.computed_at).toLocaleString()}
                  </li>
              ))
          ) : (
              <p>No results yet.</p>
          )}
        </ul>
        <div className="widgets">
          {widgets.map((widget, index) => (
            <div key={index} className="widget">
              <h3>{widget.title}</h3>
              <p>{widget.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
