(() => {
const $ = id => document.getElementById(id);
// Onboarding tour, first visit only
try { if (localStorage.getItem('agenovaTour')) return; } catch { return; }
const steps = [['#dob','Enter your date of birth here.'], ['.calculate-btn','Press this to see your exact age.'], ['.agenova-login-link','Sign in to open the health tools.']];
const box = document.createElement('div');
box.id = 'tour'; box.setAttribute('role','dialog'); box.setAttribute('aria-label','Quick tour');
box.innerHTML = '<p></p><button type="button" class="anv-chip">Next</button><button type="button" class="anv-chip">Skip</button>';
$('publicHome').append(box);
const [next, skip] = box.querySelectorAll('button');
let i = 0, mark;
const end = () => { mark?.classList.remove('tour-mark'); box.remove(); try { localStorage.setItem('agenovaTour','1'); } catch {} };
const show = () => {
  mark?.classList.remove('tour-mark');
  mark = document.querySelector(steps[i][0]); mark.classList.add('tour-mark');
  box.querySelector('p').textContent = steps[i][1];
  next.textContent = i === steps.length - 1 ? 'Done' : 'Next';
};
next.onclick = () => ++i < steps.length ? show() : end();
skip.onclick = end;
show();
})();
