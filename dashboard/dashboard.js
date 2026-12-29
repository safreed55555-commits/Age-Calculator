            // Dashboard tabs.
            document.querySelectorAll('.anv-dash-tab').forEach(btn => btn.addEventListener('click', () => { document.querySelectorAll('.anv-dash-tab').forEach(x => x.classList.remove('active')); document.querySelectorAll('.anv-panel').forEach(x => x.classList.remove('active')); btn.classList.add('active'); qs(btn.dataset.anvPanel).classList.add('active'); }));

            // Keep the shared theme button synced with the original AgeNova theme state.
            const originalToggleTheme = window.toggleTheme;
            window.toggleTheme = () => { originalToggleTheme(); const dark = document.body.classList.contains('dark'); if (qs('anvThemeBtn')) qs('anvThemeBtn').textContent = dark ? '☀️' : '🌙'; };
            const originalLoadTheme = () => { const dark = document.body.classList.contains('dark'); if (qs('anvThemeBtn')) qs('anvThemeBtn').textContent = dark ? '☀️' : '🌙'; };
            setTimeout(originalLoadTheme, 0);

            // Close auth with Escape.
            document.addEventListener('keydown', e => { if (e.key === 'Escape' && qs('anvAuth').style.display === 'grid') closeAuth(); });

            // Restore a remembered session.
            restoreAuth();
