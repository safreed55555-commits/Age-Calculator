export default function Field({ label, value, onChange, type = 'number' }) {
  return <label>{label}<input type={type} value={value} onChange={e => onChange(e.target.value)} /></label>;
}
