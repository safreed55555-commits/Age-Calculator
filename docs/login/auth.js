
            const ACCOUNTS_KEY = 'agenovaAccountsV1';
            const SESSION_KEY = 'agenovaMemberSessionV1';
            let authMode = 'signin';
            let anvBirthdayTimer = null;

            const qs = (id) => document.getElementById(id);
            const todayInput = (d = new Date()) => {
                const y = d.getFullYear();
                const m = String(d.getMonth() + 1).padStart(2, '0');
                const day = String(d.getDate()).padStart(2, '0');
                return `${y}-${m}-${day}`;
            };
            const parseLocal = (value) => value ? new Date(value + 'T00:00:00') : null;
            const fmt = (d) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
            const anvSetText = (id, value) => { const el = qs(id); if (el) el.textContent = value; };
            const showAlert = (id, msg) => { const el = qs(id); if (!el) return; el.textContent = msg; el.classList.add('show'); };
            const clearAlert = (id) => { const el = qs(id); if (el) { el.textContent = ''; el.classList.remove('show'); } };
            const toast = (msg) => { const el = qs('anvToast'); el.textContent = msg; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2200); };

            function getAccounts() { try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '{}'); } catch { return {}; } }
            function saveAccounts(a) { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(a)); }

            function hashPassword(password, salt) {
                return hashwasm.argon2id({ password, salt: new TextEncoder().encode(salt), parallelism: 1, iterations: 2, memorySize: 19456, hashLength: 32, outputType: 'hex' });
            }
            async function legacyHash(password, salt) {
                const data = new TextEncoder().encode(salt + ':' + password);
                const buf = await crypto.subtle.digest('SHA-256', data);
                return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
            }
            function randomSalt() {
                const bytes = new Uint8Array(16); crypto.getRandomValues(bytes);
                return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
            }
            function normalizeEmail(e) { return e.trim().toLowerCase(); }

            window.openAuth = () => { qs('anvAuth').style.display = 'grid'; qs('anvAuth').setAttribute('aria-hidden', 'false'); document.body.classList.add('anv-auth-open'); switchAuthMode('signin'); clearAlert('anvAuthError'); setTimeout(() => qs('anvEmail').focus(), 50); };
            window.closeAuth = () => { qs('anvAuth').style.display = 'none'; qs('anvAuth').setAttribute('aria-hidden', 'true'); document.body.classList.remove('anv-auth-open'); clearAlert('anvAuthError'); };
            window.switchAuthMode = (mode) => {
                authMode = mode;
                const signIn = mode === 'signin';
                qs('anvSignInTab').classList.toggle('active', signIn);
                qs('anvSignUpTab').classList.toggle('active', !signIn);
                qs('anvAuthTitle').textContent = signIn ? 'Welcome back' : 'Create your AgeNova account';
                qs('anvAuthSub').textContent = signIn ? 'Sign in to unlock your AgeNova dashboard.' : 'Create an account to unlock the members-only calculators.';
                qs('anvConfirmWrap').classList.toggle('anv-hidden', signIn);
                qs('anvConfirmPassword').required = !signIn;
                qs('anvPassword').autocomplete = signIn ? 'current-password' : 'new-password';
                qs('anvSubmit').textContent = signIn ? '🔐 Sign In' : '✨ Create Account';
                clearAlert('anvAuthError');
            };
            window.toggleAnvPassword = () => { const p = qs('anvPassword'); p.type = p.type === 'password' ? 'text' : 'password'; };
            window.toggleAnvConfirmPassword = () => { const p = qs('anvConfirmPassword'); p.type = p.type === 'password' ? 'text' : 'password'; };

            function writeSession(email, remember) {
                const session = { email, createdAt: Date.now() };
                const target = remember ? localStorage : sessionStorage;
                target.setItem(SESSION_KEY, JSON.stringify(session));
                if (remember) sessionStorage.removeItem(SESSION_KEY); else localStorage.removeItem(SESSION_KEY);
            }
            function readSession() {
                let raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
                if (!raw) return null;
                try {
                    const session = JSON.parse(raw);
                    if (!session.email) return null;
                    // Remembered sessions expire after 30 days.
                    if (localStorage.getItem(SESSION_KEY) && Date.now() - Number(session.createdAt || 0) > 30 * 86400000) { localStorage.removeItem(SESSION_KEY); return null; }
                    return session;
                } catch { return null; }
            }
            function enterDashboard(email) {
                qs('publicHome').style.display = 'none';
                closeAuth();
                qs('anvDashboard').style.display = 'block';
                qs('anvDashboard').setAttribute('aria-hidden', 'false');
                anvSetText('anvUserEmail', email);
                anvSetDefaultDates();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            window.returnToPublicHome = () => { qs('anvDashboard').style.display = 'none'; qs('anvDashboard').setAttribute('aria-hidden', 'true'); qs('publicHome').style.display = 'block'; window.scrollTo({ top: 0, behavior: 'smooth' }); };
            function syncPublicAccessButton() { const btn = document.querySelector('.agenova-login-link'); if (!btn) return; const s = readSession(); btn.textContent = s ? '📊 Dashboard' : '🔐 Login'; btn.onclick = s ? () => enterDashboard(s.email) : openAuth; }
            window.anvLogout = () => { localStorage.removeItem(SESSION_KEY); sessionStorage.removeItem(SESSION_KEY); if (anvBirthdayTimer) clearInterval(anvBirthdayTimer); qs('anvDashboard').style.display = 'none'; qs('anvDashboard').setAttribute('aria-hidden', 'true'); qs('publicHome').style.display = 'block'; syncPublicAccessButton(); toast('Signed out successfully'); };

            qs('anvAuthForm').addEventListener('submit', async (e) => {
                e.preventDefault(); clearAlert('anvAuthError');
                const email = normalizeEmail(qs('anvEmail').value);
                const password = qs('anvPassword').value;
                const remember = qs('anvRemember').checked;
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showAlert('anvAuthError', 'Please enter a valid email address.');
                if (password.length < 8) return showAlert('anvAuthError', 'Password must be at least 8 characters.');
                const accounts = getAccounts();
                try {
                    if (authMode === 'signup') {
                        if (accounts[email]) return showAlert('anvAuthError', 'An account with this email already exists. Please sign in.');
                        if (password !== qs('anvConfirmPassword').value) return showAlert('anvAuthError', 'Passwords do not match.');
                        const salt = randomSalt();
                        const hash = await hashPassword(password, salt);
                        accounts[email] = { salt, hash, alg: 'argon2id', createdAt: Date.now() };
                        saveAccounts(accounts);
                        writeSession(email, remember);
                        toast('Account created');
                        syncPublicAccessButton();
                        enterDashboard(email);
                    } else {
                        const account = accounts[email];
                        if (!account) return showAlert('anvAuthError', 'Incorrect email or password.');
                        const check = account.alg === 'argon2id' ? hashPassword : legacyHash;
                        const hash = await check(password, account.salt);
                        if (hash !== account.hash) return showAlert('anvAuthError', 'Incorrect email or password.');
                        if (!account.alg) { account.hash = await hashPassword(password, account.salt); account.alg = 'argon2id'; saveAccounts(accounts); }
                        writeSession(email, remember);
                        toast('Signed in successfully');
                        syncPublicAccessButton();
                        enterDashboard(email);
                    }
                } catch (err) {
                    showAlert('anvAuthError', 'Authentication could not be completed in this browser.');
                }
            });

            function restoreAuth() { syncPublicAccessButton(); }

            function anvSetDefaultDates() {
                qs('anvCalcDate').value = todayInput();
                qs('anvPregAsOf').value = todayInput();
                qs('anvPregMethod').value = 'lmp';
                anvTogglePregMethod();
            }
