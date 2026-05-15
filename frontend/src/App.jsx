import { useState, useEffect, useRef } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const [healthStatus, setHealthStatus] = useState('Checking...');
  const [items, setItems] = useState([]);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [userEmail, setUserEmail] = useState(localStorage.getItem('userEmail') || '');
  const [authError, setAuthError] = useState('');

  const checkHealth = async () => {
    try {
      const res = await fetch(`${API_URL}/health`);
      if (res.ok) setHealthStatus('Connected');
      else setHealthStatus('Error');
    } catch (error) {
      setHealthStatus('Disconnected');
    }
  };

  const fetchItems = async () => {
    try {
      const res = await fetch(`${API_URL}/items`);
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } catch (error) {
      console.error('Failed to fetch items', error);
    }
  };

  useEffect(() => {
    checkHealth();
    if (token) fetchItems();
  }, [token]);

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/auth/logout`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
      });
    } catch (error) {
      console.error('Logout error', error);
    } finally {
      setToken('');
      setUserEmail('');
      localStorage.removeItem('token');
      localStorage.removeItem('userEmail');
    }
  };

  if (!token) {
    return (
      <AuthPage 
        setToken={setToken} 
        setUserEmail={setUserEmail} 
        authError={authError} 
        setAuthError={setAuthError} 
      />
    );
  }

  return (
    <DashboardPage 
      token={token}
      userEmail={userEmail}
      healthStatus={healthStatus}
      items={items}
      fetchItems={fetchItems}
      handleLogout={handleLogout}
    />
  );
}

function AuthPage({ setToken, setUserEmail, authError, setAuthError }) {
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    const endpoint = isLoginView ? '/auth/login' : '/auth/register';
    
    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await res.json();
      if (res.ok) {
        setToken(data.token);
        setUserEmail(email);
        localStorage.setItem('token', data.token);
        localStorage.setItem('userEmail', email);
      } else {
        setAuthError(data.error || 'Authentication failed');
      }
    } catch (error) {
      setAuthError('Server error. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-600/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>

      <div className="w-full max-w-md z-10 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl shadow-2xl shadow-indigo-500/20 mb-6">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight uppercase">Dashboard</h1>
          <p className="text-slate-400 mt-2 font-medium italic">Secure your data with ease</p>
        </div>

        <div className="bg-white/10 backdrop-blur-2xl p-1 rounded-[2rem] border border-white/10 shadow-2xl">
          <div className="bg-white rounded-[1.8rem] p-8 md:p-10 shadow-inner">
            <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-10">
              <button 
                onClick={() => setIsLoginView(true)}
                className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${isLoginView ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Sign In
              </button>
              <button 
                onClick={() => setIsLoginView(false)}
                className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${!isLoginView ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-2xl border border-slate-200 px-6 py-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all bg-slate-50/50 font-medium"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-slate-200 px-6 py-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all bg-slate-50/50 font-medium"
                />
              </div>
              
              {authError && (
                <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl animate-shake">
                  <p className="text-xs font-bold text-rose-600 text-center">{authError}</p>
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex justify-center items-center rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-black text-white shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all transform active:scale-[0.98] uppercase tracking-widest mt-4"
              >
                {isLoginView ? 'Access Account' : 'Initialize Profile'}
              </button>
            </form>
          </div>
        </div>
        
        <p className="text-center mt-10 text-slate-500 text-xs font-bold uppercase tracking-widest opacity-60">
          Professional Data Management System
        </p>
      </div>
    </div>
  );
}

function DashboardPage({ token, userEmail, healthStatus, items, fetchItems, handleLogout }) {
  const [newItemName, setNewItemName] = useState('');
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowUserDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    try {
      const res = await fetch(`${API_URL}/items`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name: newItemName }),
      });

      if (res.ok) {
        setNewItemName('');
        fetchItems();
      } else if (res.status === 401) {
        handleLogout();
      }
    } catch (error) {
      console.error('Error adding item', error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
              </div>
              <span className="text-xl font-black tracking-tight text-slate-800">MANAGER</span>
            </div>

            <div className="flex items-center space-x-6">
              <div className="hidden md:flex items-center space-x-2 bg-slate-100 px-4 py-1.5 rounded-full border border-slate-200">
                <div className={`w-2 h-2 rounded-full ${healthStatus === 'Connected' ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`}></div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">System Online</span>
              </div>

              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  className="flex items-center space-x-3 p-1.5 pr-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-200 active:scale-95"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white font-black shadow-md border-2 border-white">
                    {userEmail.charAt(0).toUpperCase()}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-black text-slate-800 leading-tight truncate max-w-[120px]">{userEmail.split('@')[0]}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Verified Account</p>
                  </div>
                  <svg className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${showUserDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                </button>

                {showUserDropdown && (
                  <div className="absolute right-0 mt-3 w-64 bg-white rounded-3xl shadow-2xl border border-slate-100 p-2 animate-in fade-in zoom-in duration-200">
                    <div className="p-4 border-b border-slate-50">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Signed in as</p>
                      <p className="text-sm font-bold text-slate-800 truncate">{userEmail}</p>
                    </div>
                    <div className="py-2">
                      <button className="w-full flex items-center space-x-3 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 rounded-2xl transition-all">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                        <span>Profile Settings</span>
                      </button>
                    </div>
                    <div className="pt-2 border-t border-slate-50">
                      <button 
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 px-4 py-3 text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-2xl transition-all"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-10">
            <section className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8 flex items-center">
                <span className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>
                Input Data
              </h2>
              <form onSubmit={handleAddItem} className="space-y-5">
                <input
                  type="text"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="Enter item name..."
                  className="w-full rounded-2xl border border-slate-200 px-6 py-5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all bg-slate-50/50 font-bold"
                />
                <button
                  type="submit"
                  disabled={!newItemName.trim()}
                  className="w-full group inline-flex justify-center items-center rounded-2xl bg-slate-900 px-6 py-5 text-sm font-black text-white shadow-xl hover:bg-slate-800 transition-all transform active:scale-95 uppercase tracking-widest"
                >
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
                  Add Record
                </button>
              </form>
            </section>

            <div className="bg-indigo-600 p-10 rounded-[2.5rem] shadow-2xl shadow-indigo-200 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-sm font-black uppercase tracking-widest opacity-60 mb-4">Account Information</h3>
                <div className="text-3xl font-black mb-2 truncate">{userEmail.split('@')[0]}</div>
                <div className="text-xs font-medium opacity-60">Status: Fully Verified</div>
              </div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 min-h-[600px]">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Active Records</h2>
                <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100 text-xs font-black text-indigo-600 uppercase tracking-widest">
                  {items.length} Total
                </div>
              </div>

              {items.length === 0 ? (
                <div className="text-center py-32 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No entries found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="p-6 flex items-center justify-between bg-white hover:bg-slate-50/80 border border-slate-100 rounded-3xl transition-all duration-300">
                      <div className="flex items-center space-x-6">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-lg border border-indigo-100">
                          {item.id}
                        </div>
                        <div>
                          <div className="text-lg font-bold text-slate-900">{item.name}</div>
                          <div className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mt-1">Record verified by system</div>
                        </div>
                      </div>
                      <div className="h-10 w-10 rounded-2xl bg-slate-50 text-slate-300 flex items-center justify-center group-hover:text-indigo-500 transition-all">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path></svg>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
