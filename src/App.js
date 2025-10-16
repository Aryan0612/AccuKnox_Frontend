import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import SearchBar from './components/SearchBar';
import AddCategoryPanel from './components/AddCategoryPanel';

function App() {
  const [search, setSearch] = useState('');

  return (
    <div className="app">
      <header className="topbar">
        <h1>Dynamic Dashboard</h1>
        <SearchBar onSearch={setSearch} />
      </header>

      <main>
        <AddCategoryPanel />
        <Dashboard search={search} />
      </main>
    </div>
  );
}

export default App;
