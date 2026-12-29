import { useEffect, useState } from 'react';
import Age from './Age.jsx';
import Tools from './Tools.jsx';
import Login from './Login.jsx';

export default function App() {
  const [page, setPage] = useState('age');
  const [user, setUser] = useState('');
  const [dark, setDark] = useState(() => localStorage.getItem('agenova-theme') === 'dark');
  useEffect(() => { document.body.className = dark ? 'dark' : ''; localStorage.setItem('agenova-theme', dark ? 'dark' : 'light'); }, [dark]);
  return <>
    <header><strong>AgeNova</strong><nav>
      <button onClick={() => setPage('age')}>Age</button>
      <button onClick={() => setPage('tools')}>Health tools</button>
      {user && <button onClick={() => { setUser(''); setPage('age'); }}>Log out</button>}
      <button onClick={() => setDark(!dark)} aria-label="Change theme">{dark ? '☀️' : '🌙'}</button>
    </nav></header>
    <main>
      <h1>{page === 'age' ? 'Know your exact age' : 'Health tools'}</h1>
      {page === 'age' ? <Age /> : user ? <Tools /> : <Login onLogin={setUser} />}
    </main>
    <footer>© 2026 AgeNova</footer>
  </>;
}
