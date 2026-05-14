import { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const [healthStatus, setHealthStatus] = useState('Checking...');
  const [items, setItems] = useState([]);
  const [newItemName, setNewItemName] = useState('');
  const [loadingItems, setLoadingItems] = useState(true);

  const checkHealth = async () => {
    try {
      const res = await fetch(`${API_URL}/health`);
      if (res.ok) {
        setHealthStatus('Connected');
      } else {
        setHealthStatus('Error');
      }
    } catch (error) {
      setHealthStatus('Disconnected');
    }
  };

  const fetchItems = async () => {
    try {
      setLoadingItems(true);
      const res = await fetch(`${API_URL}/items`);
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } catch (error) {
      console.error('Failed to fetch items', error);
    } finally {
      setLoadingItems(false);
    }
  };

  useEffect(() => {
    checkHealth();
    fetchItems();
  }, []);

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    try {
      const res = await fetch(`${API_URL}/items`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: newItemName }),
      });

      if (res.ok) {
        setNewItemName('');
        fetchItems(); // Refresh list
      } else {
        console.error('Failed to add item');
      }
    } catch (error) {
      console.error('Error adding item', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header & Status */}
        <div className="flex flex-col sm:flex-row items-center justify-between bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Item Manager</h1>
          <div className="mt-4 sm:mt-0 flex items-center space-x-3 bg-gray-50 px-4 py-2 rounded-full border border-gray-200">
            <span className="text-sm font-semibold text-gray-600">Backend Status:</span>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
              healthStatus === 'Connected' ? 'bg-green-100 text-green-700 border border-green-200' :
              healthStatus === 'Checking...' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
              'bg-red-100 text-red-700 border border-red-200'
            }`}>
              {healthStatus === 'Connected' && <span className="w-2 h-2 mr-2 bg-green-500 rounded-full animate-pulse"></span>}
              {healthStatus === 'Disconnected' && <span className="w-2 h-2 mr-2 bg-red-500 rounded-full"></span>}
              {healthStatus}
            </span>
          </div>
        </div>

        {/* Add Item Form */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
            Add New Item
          </h2>
          <form onSubmit={handleAddItem} className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              placeholder="Enter item name..."
              className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
            />
            <button
              type="submit"
              disabled={!newItemName.trim()}
              className="inline-flex justify-center items-center rounded-xl border border-transparent bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-95"
            >
              Add Item
            </button>
          </form>
        </div>

        {/* Items List */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg>
            Items List
          </h2>
          {loadingItems ? (
            <div className="flex justify-center items-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-10 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No items</h3>
              <p className="mt-1 text-sm text-gray-500">Get started by creating a new item above.</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {items.map((item) => (
                <li key={item.id} className="py-4 flex items-center justify-between hover:bg-gray-50 px-4 -mx-4 rounded-xl transition-colors cursor-default">
                  <div className="flex flex-col">
                    <span className="text-base font-semibold text-gray-900">{item.name}</span>
                    <span className="text-xs font-medium text-gray-500 mt-1 uppercase tracking-wider">ID: {item.id}</span>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-indigo-50 flex items-center justify-center">
                    <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;
