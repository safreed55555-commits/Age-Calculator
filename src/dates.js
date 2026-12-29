export const parse = s => new Date(s + 'T00:00:00');
export const iso = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
const utc = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
export const between = (a, b) => Math.round((utc(b) - utc(a)) / 86400000);
export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const addMonths = (d, n) => {
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
};
export const nextBirthday = (dob, from) => {
  let age = Math.max(1, from.getFullYear() - dob.getFullYear());
  if (addMonths(dob, age * 12) < from) age++;
  return { date: addMonths(dob, age * 12), age };
};
export const nice = d => d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
export const zodiac = d => {
  const names = ['Capricorn','Aquarius','Pisces','Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius'];
  const starts = [20,19,21,20,21,21,23,23,23,23,22,22];
  return names[(d.getMonth() + (d.getDate() >= starts[d.getMonth()] ? 1 : 0)) % 12];
};
