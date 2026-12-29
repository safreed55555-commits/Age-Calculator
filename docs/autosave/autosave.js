(() => {
const $ = id => document.getElementById(id);
// Autosave drafts for this tab only
const KEY = 'agenovaDraft';
const fields = ['dob','anvDob','anvBmiUnit','anvBmiAge','anvBmiWeight','anvBmiHeight','anvLmpDate','anvDueDate'];
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(Object.fromEntries(fields.map(id => [id, $(id).value])))); } catch {} };
try {
  Object.entries(JSON.parse(sessionStorage.getItem(KEY) || '{}')).forEach(([id,v]) => { if (v && fields.includes(id)) $(id).value = v; });
  anvUpdateBmiUnits();
} catch {}
document.addEventListener('input', e => { if (fields.includes(e.target.id)) save(); });
document.addEventListener('click', e => {
  const action = e.target.closest('button')?.getAttribute('onclick') || '';
  if (action.includes('anvLogout')) { fields.forEach(id => { if (id !== 'anvBmiUnit') $(id).value = ''; }); sessionStorage.removeItem(KEY); }
  else if (action.includes('Reset')) save();
});


})();
