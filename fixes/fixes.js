
        (() => {
            const $ = id => document.getElementById(id);
            const read = id => $(id).value ? new Date($(id).value + 'T00:00:00') : null;
            const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
            const utc = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
            const between = (a, b) => Math.round((utc(b) - utc(a)) / 86400000);
            // Same day of month, or the month's last day if it is shorter
            const addMonths = (d, n) => {
                const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
                return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
            };
            const nextBirthday = (dob, from) => {
                let age = Math.max(1, from.getFullYear() - dob.getFullYear());
                if (addMonths(dob, age * 12) < from) age++;
                return { date: addMonths(dob, age * 12), age };
            };
            const put = (id, v) => $(id).textContent = typeof v === 'number' ? v.toLocaleString() : v;
            const timers = {};

            function age(dobId, endId, errId, ids, show) {
                const dob = read(dobId), end = read(endId), err = $(errId);
                const problem = !dob || !end ? 'Enter both dates.' : dob > end ? 'Date of birth cannot be after the calculation date.' : '';
                err.textContent = problem;
                err.style.display = problem ? 'block' : 'none';
                if (problem) return;
                let m = (end.getFullYear() - dob.getFullYear()) * 12 + end.getMonth() - dob.getMonth();
                if (addMonths(dob, m) > end) m--;
                const y = Math.floor(m / 12), d = between(addMonths(dob, m), end), total = between(dob, end);
                const next = nextBirthday(dob, end);
                const values = [`${y} Years, ${m % 12} Months, ${d} Days`, y, m % 12, d, m, Math.floor(total / 7), total,
                total * 24, total * 1440, total * 86400, formatDate(dob), getWeekday(dob), getZodiac(dob),
                formatDate(next.date), getWeekday(next.date), String(next.age)];
                ids.slice(0, 16).forEach((id, i) => put(id, values[i]));
                const [cd, ch, cm, cs, msg] = ids.slice(16);
                const tick = () => {
                    const target = nextBirthday(dob, today()).date;
                    const isToday = +target === +today();
                    const s = Math.max(0, Math.floor((target - new Date()) / 1000));
                    put(cd, Math.floor(s / 86400));
                    [[ch, s % 86400 / 3600], [cm, s % 3600 / 60], [cs, s % 60]].forEach(([id, v]) => put(id, String(Math.floor(v)).padStart(2, '0')));
                    put(msg, isToday ? 'Happy birthday! 🎂' : `${between(today(), target)} days until your next birthday`);
                };
                clearInterval(timers[dobId]); tick(); timers[dobId] = setInterval(tick, 1000);
                show();
            }

            const list = s => s.split(' ');
            window.calculateAge = () => age('dob', 'calculateDate', 'error',
                list('ageText years months days totalMonths totalWeeks totalDays totalHours totalMinutes totalSeconds displayDOB birthDay zodiac nextBirthday birthdayDay turningAge cdDays cdHours cdMinutes cdSeconds birthdayMessage'),
                () => { $('result').style.display = 'block'; $('result').scrollIntoView({ behavior: 'smooth' }); });
            window.anvCalculateAge = () => age('anvDob', 'anvCalcDate', 'anvAgeError',
                list('anvAgeText anvAgeYears anvAgeMonths anvAgeDays anvTotalMonths anvTotalWeeks anvTotalDays anvTotalHours anvTotalMinutes anvTotalSeconds anvDisplayDob anvBirthDay anvZodiac anvNextBirthday anvBirthdayDay anvTurningAge anvCdDays anvCdHours anvCdMinutes anvCdSeconds anvBirthdayMessage'),
                () => $('anvAgeResults').classList.add('show'));

            // Adult-only health formulas
            const bmi = window.anvCalculateBmi;
            window.anvCalculateBmi = () => {
                if (Number($('anvBmiAge').value) >= 20) return bmi();
                $('anvBmiResults').classList.remove('show');
                put('anvBmiError', 'This BMI calculator is for ages 20 and over.');
                $('anvBmiError').classList.add('show');
            };
            const bmr = window.anvCalcBmr;
            window.anvCalcBmr = () => Number($('anvBmrAge').value) >= 18 ? bmr() : put('anvBmrResult', 'Enter an age of 18 or over.');

            window.anvCalculatePregnancy = () => {
                const byDue = $('anvPregMethod').value === 'due';
                const asOf = read('anvPregAsOf'), entered = read(byDue ? 'anvDueDate' : 'anvLmpDate');
                const shift = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
                const days = asOf && entered ? between(byDue ? shift(entered, -280) : entered, asOf) : null;
                const problem = days === null ? 'Enter both dates.' : days < 0 || days > 294 ? 'These dates fall outside 0 to 42 weeks of pregnancy.' : '';
                put('anvPregError', problem);
                $('anvPregError').classList.toggle('show', !!problem);
                $('anvPregResults').classList.toggle('show', !problem);
                if (problem) return;
                const w = Math.floor(days / 7), tri = w < 14 ? 1 : w < 28 ? 2 : 3;
                put('anvPregAge', `${w} weeks, ${days % 7} days`);
                put('anvPregTrimester', ['1st', '2nd', '3rd'][tri - 1] + ' trimester');
                put('anvPregDue', formatDate(byDue ? entered : shift(entered, 280)));
                put('anvPregDaysLeft', days > 280 ? `${days - 280} days past` : String(280 - days));
                put('anvPregProgress', Math.min(100, Math.round(days / 2.8)) + '%');
                [1, 2, 3].forEach(n => $('anvTri' + n).classList.toggle('active', n === tri));
            };

            const copy = text => navigator.clipboard.writeText(text).then(() => showToast('Copied'), () => showToast('Copy is not available in this browser'));
            window.shareResult = () => {
                const text = `My exact age is ${$('ageText').textContent}.`;
                navigator.share ? navigator.share({ title: 'My Age Result', text }).catch(() => { }) : copy(text);
            };

            // Repair the broken subtitle
            const p = document.createElement('p');
            p.textContent = 'Enter your birth date and choose the date you want to calculate your age on.';
            document.querySelector('.calculator-heading h2').nextElementSibling.replaceWith(p);
        })();
