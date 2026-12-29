// Age milestones and yearly birthday reminder
(() => {
const $ = id => document.getElementById(id);
const parse = v => new Date(v + 'T00:00:00');
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d, n) => {
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
};
const stamp = d => d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');

function reminder(dob) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let years = Math.max(1, today.getFullYear() - dob.getFullYear());
  if (addMonths(dob, years * 12) < today) years++;
  const start = addMonths(dob, years * 12);
  const leap = dob.getMonth() === 1 && dob.getDate() === 29;
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AgeNova//EN', 'BEGIN:VEVENT',
    `UID:${Date.now()}@agenova`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')}`,
    `DTSTART;VALUE=DATE:${stamp(start)}`, `DTEND;VALUE=DATE:${stamp(addDays(start, 1))}`,
    'RRULE:FREQ=YEARLY' + (leap ? ';BYMONTH=2;BYMONTHDAY=-1' : ''), 'SUMMARY:Birthday',
    'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Birthday tomorrow', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  link.download = 'birthday-reminder.ics';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function show(resultId, dobId, endId) {
  const value = $(dobId).value;
  if (!value || value > $(endId).value) return;
  const dob = parse(value), today = new Date(); today.setHours(0, 0, 0, 0);
  let box = $(resultId).querySelector('.milestones');
  if (!box) {
    box = document.createElement('div');
    box.className = 'milestones';
    box.style.cssText = 'margin-top:18px;padding:20px;border-radius:16px;background:var(--surface2);border:1px solid var(--border);text-align:center;line-height:2';
    $(resultId).append(box);
  }
  const rows = [['10,000 days old', 10000], ['1 billion seconds old', 11574], ['20,000 days old', 20000]].map(([name, n]) => {
    const date = addDays(dob, n);
    return `<div><strong>${name}:</strong> ${date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} (${date < today ? 'reached' : date > today ? 'coming up' : 'today'})</div>`;
  });
  box.innerHTML = '<h3>🏆 Milestones</h3>' + rows.join('') + '<button type="button" class="anv-chip">📅 Add birthday to my calendar</button>';
  box.querySelector('button').onclick = () => reminder(dob);
}

document.addEventListener('click', e => {
  const action = e.target.closest('button')?.getAttribute('onclick') || '';
  if (action === 'calculateAge()') show('result', 'dob', 'calculateDate');
  if (action === 'anvCalculateAge()') show('anvAgeResults', 'anvDob', 'anvCalcDate');
});
})();
