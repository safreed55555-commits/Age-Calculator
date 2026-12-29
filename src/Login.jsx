import { useState } from 'react';
import Field from './Field.jsx';

const hash = async text => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))), b => b.toString(16).padStart(2, '0')).join('');

export default function Login({ onLogin }) {
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [error, setError] = useState('');
  async function submit(create) {
    const id = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(id) || pw.length < 8) return setError('Enter a valid email and a password of 8 or more characters.');
    try {
      const all = JSON.parse(localStorage.getItem('agenova-users') || '{}');
      const h = await hash(id + ':' + pw);
      if (create && all[id]) return setError('That account already exists. Sign in instead.');
      if (!create && all[id] !== h) return setError('Incorrect email or password.');
      localStorage.setItem('agenova-users', JSON.stringify({ ...all, [id]: h }));
      onLogin(id);
    } catch { setError('Sign-in is not available in this browser.'); }
  }
  return <section className="card"><h2>Members sign in</h2>
    <Field label="Email" type="email" value={email} onChange={setEmail} />
    <Field label="Password" type="password" value={pw} onChange={setPw} />
    {error && <p className="error">{error}</p>}
    <button onClick={() => submit(false)}>Sign in</button> <button onClick={() => submit(true)}>Create account</button>
    <p>This is a demo login stored only in this browser. It is not secure.</p>
  </section>;
}
