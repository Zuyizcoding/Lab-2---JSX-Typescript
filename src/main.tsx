// src/main.tsx
/** @jsx createElement */

import { createElement, useState, setRootComponent, clearChildState } from './jsx-runtime';
import { Counter } from './counter';
import { TodoApp } from './todo-app';
import { Dashboard } from './dashboard';

// Main App component with navigation
const App = () => {
  const [getCurrentView, setCurrentView] = useState<string>('dashboard');
  
  // Wrap setCurrentView to clear child component state
  const handleViewChange = (viewId: string) => {
    // If the view is different, clear child component state before re-rendering
    if (getCurrentView() !== viewId) {
      clearChildState(1); // Keep the App's own state at index 0
    }
    setCurrentView(viewId);
  };
  
  const views = [
    { id: 'dashboard', label: '📊 Dashboard', component: Dashboard },
    { id: 'counter', label: '🔢 Counter', component: Counter },
    { id: 'todo', label: '✓ Todo List', component: TodoApp }
  ];
  
  const currentView = getCurrentView();
  const CurrentComponent = views.find(v => v.id === currentView)?.component || Dashboard;
  
  return (
    <div className="app-container">
      <nav className="app-nav">
        <div className="app-logo">
          <h2>🚀 JSX Without React</h2>
          <p>Custom JSX Implementation Lab</p>
        </div>
        <div className="nav-buttons">
          {views.map(view => (
            <button
              key={view.id}
              className={`nav-btn ${currentView === view.id ? 'active' : ''}`}
              onClick={() => handleViewChange(view.id)}
            >
              {view.label}
            </button>
          ))}
        </div>
      </nav>
      
      <main className="app-content">
        <CurrentComponent />
      </main>
      
      <footer className="app-footer">
        <p>Built with Custom JSX Runtime | Tran Dinh Duy | Lab 2: JSX & TypeScript</p>
      </footer>
      
      <style>{`
        .app-container {
          max-width: 1600px;
          margin: 0 auto;
        }
        
        .app-nav {
          background: white;
          padding: 20px 30px;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
          margin-bottom: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }
        
        .app-logo h2 {
          margin: 0;
          color: #333;
          font-size: 1.8em;
        }
        
        .app-logo p {
          margin: 5px 0 0 0;
          color: #666;
          font-size: 0.9em;
        }
        
        .nav-buttons {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        
        .nav-btn {
          padding: 12px 24px;
          font-size: 1em;
          border: 2px solid #667eea;
          background: white;
          color: #667eea;
          border-radius: 8px;
          cursor: pointer;
          font-weight: bold;
          transition: all 0.3s ease;
        }
        
        .nav-btn:hover {
          background: #f0f0ff;
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(102, 126, 234, 0.3);
        }
        
        .nav-btn.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-color: #667eea;
        }
        
        .app-content {
          min-height: 500px;
        }
        
        .app-footer {
          margin-top: 40px;
          text-align: center;
          padding: 20px;
          background: rgba(255,255,255,0.9);
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .app-footer p {
          margin: 0;
          color: #666;
          font-size: 0.9em;
        }
        
        @media (max-width: 768px) {
          .app-nav {
            flex-direction: column;
            text-align: center;
          }
          
          .nav-buttons {
            width: 100%;
            justify-content: center;
          }
          
          .nav-btn {
            flex: 1;
            min-width: 120px;
          }
        }
      `}</style>
    </div>
  );
};

// Initialize the application
const root = document.getElementById('root');
if (root) {
  setRootComponent(<App />, root as HTMLElement);
}

// Export for testing
export { App };

