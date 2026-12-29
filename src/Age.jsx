import { useEffect, useState } from 'react';
import Field from './Field.jsx';
import { parse, iso, between, addMonths, nextBirthday, nice, zodiac } from './dates.js';

export default function Age() {
  const [dob, setDob] = useState('');
  const [on, setOn] = useState(iso(new Date()));
  const [now, setNow] = useState(new Date());
  const [copied, setCopied] = useState('');
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);

  let result = null;
  if (dob && on && dob <= on) {
    const a = parse(dob), b = parse(on);
    let m = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth();
    if (addMonths(a, m) > b) m--;
    const days = between(a, b);
    const next = nextBirthday(a, b);
    const today = parse(iso(now));
    const target = nextBirthday(a, today).date;
    const s = Math.max(0, Math.floor((target - now) / 1000));
    const text = `${Math.floor(m / 12)} years, ${m % 12} months, ${between(addMonths(a, m), b)} days`;
    const rows = [['Total months', m], ['Total weeks', Math.floor(days / 7)], ['Total days', days],
      ['Total hours', days * 24], ['Total minutes', days * 1440], ['Total seconds', days * 86400],
      ['Born on', nice(a)], ['Zodiac sign', zodiac(a)], ['Next birthday', nice(next.date)], ['Turning', next.age]];
    result = <div aria-live="polite">
      <p className="big">{text}</p>
      <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.toLocaleString()}</dd></div>)}</dl>
      <p className="countdown">{+target === +today ? 'Happy birthday! 🎂' :
        `Birthday countdown: ${Math.floor(s / 86400)}d ${Math.floor(s % 86400 / 3600)}h ${Math.floor(s % 3600 / 60)}m ${s % 60}s`}</p>
      <button onClick={() => navigator.clipboard.writeText('My age is ' + text).then(() => setCopied('Copied'), () => setCopied('Copy is not available'))}>Copy result</button> {copied}
    </div>;
  }
  return <section className="card">
    <h2>Calculate your age</h2>
    <div className="grid">
      <Field label="Date of birth" type="date" value={dob} onChange={setDob} />
      <Field label="Calculate age on" type="date" value={on} onChange={setOn} />
    </div>
    {dob && on && dob > on && <p className="error">Date of birth cannot be after the calculation date.</p>}
    {result}
  </section>;
}
