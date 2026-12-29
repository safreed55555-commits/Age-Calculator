(() => {
const $ = id => document.getElementById(id);
// Hide advanced options
[['calculateDate'], ['anvBmiUnit'], ['anvPregMethod','anvPregAsOf']].forEach(ids => {
  const boxes = ids.map(id => $(id).parentElement);
  const grid = boxes[0].parentElement;
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'adv-btn';
  const set = hide => { boxes.forEach(b => b.classList.toggle('adv-hidden', hide)); btn.textContent = hide ? 'Show advanced options' : 'Hide advanced options'; btn.setAttribute('aria-expanded', !hide); };
  btn.onclick = () => set(btn.getAttribute('aria-expanded') === 'true');
  set(true); grid.after(btn);
});


})();
