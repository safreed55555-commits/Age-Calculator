import { useState } from 'react';
import Field from './Field.jsx';
import { parse, between, addDays, nice, iso } from './dates.js';

function Bmi() {
  const [age, setAge] = useState(''), [w, setW] = useState(''), [h, setH] = useState(''), [sex, setSex] = useState('male');
  const m = h / 100, bmi = w / (m * m), ok = w > 0 && h > 0 && age >= 20;
  return <section className="card"><h2>BMI, weight range, BMR and water</h2>
    <div className="grid">
      <Field label="Age (20 or over)" value={age} onChange={setAge} />
      <label>Sex<select value={sex} onChange={e => setSex(e.target.value)}><option value="male">Male</option><option value="female">Female</option></select></label>
      <Field label="Weight (kg)" value={w} onChange={setW} />
      <Field label="Height (cm)" value={h} onChange={setH} />
    </div>
    {ok && <ul>
      <li>BMI: {bmi.toFixed(1)} ({bmi < 18.5 ? 'underweight' : bmi < 25 ? 'healthy range' : bmi < 30 ? 'overweight' : 'obesity'})</li>
      <li>Reference weight: {(18.5 * m * m).toFixed(1)} to {(24.9 * m * m).toFixed(1)} kg</li>
      <li>BMR: {Math.round(10 * w + 6.25 * h - 5 * age + (sex === 'male' ? 5 : -161))} kcal per day</li>
      <li>Water: about {(w * 0.033).toFixed(1)} L per day</li>
    </ul>}
  </section>;
}

function Pregnancy() {
  const [lmp, setLmp] = useState('');
  const days = lmp ? between(parse(lmp), parse(iso(new Date()))) : null;
  return <section className="card"><h2>Pregnancy age</h2>
    <Field label="First day of last period" type="date" value={lmp} onChange={setLmp} />
    {lmp && (days < 0 || days > 294 ? <p className="error">Choose a date within the last 42 weeks.</p> :
      <p>{Math.floor(days / 7)} weeks, {days % 7} days. Estimated due date: {nice(addDays(parse(lmp), 280))}. This is an estimate, not medical advice.</p>)}
  </section>;
}

function DateDiff() {
  const [a, setA] = useState(''), [b, setB] = useState('');
  return <section className="card"><h2>Date difference</h2>
    <div className="grid"><Field label="Start date" type="date" value={a} onChange={setA} /><Field label="End date" type="date" value={b} onChange={setB} /></div>
    {a && b && <p>{Math.abs(between(parse(a), parse(b))).toLocaleString()} days</p>}
  </section>;
}

export default function Tools() { return <><Bmi /><Pregnancy /><DateDiff /></>; }
