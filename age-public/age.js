

        /* =========================================================
           INITIAL DATE
        ========================================================= */

        function inputDate(date) {

            return date.getFullYear() +
                "-" +
                String(
                    date.getMonth() + 1
                ).padStart(2, "0") +
                "-" +
                String(
                    date.getDate()
                ).padStart(2, "0");

        }

        document.getElementById(
            "calculateDate"
        ).value =
            inputDate(new Date());


        /* =========================================================
           GLOBAL
        ========================================================= */

        let birthdayTimer;


        /* =========================================================
           CALCULATE
        ========================================================= */

        function calculateAge() {

            const dobValue =
                document.getElementById(
                    "dob"
                ).value;

            const calculateValue =
                document.getElementById(
                    "calculateDate"
                ).value;

            const error =
                document.getElementById(
                    "error"
                );


            error.style.display =
                "none";


            if (!dobValue || !calculateValue) {

                error.textContent =
                    "Please enter both dates.";

                error.style.display =
                    "block";

                return;
            }


            const dob =
                new Date(
                    dobValue + "T00:00:00"
                );

            const calculateDate =
                new Date(
                    calculateValue + "T00:00:00"
                );


            if (
                isNaN(dob) ||
                isNaN(calculateDate)
            ) {

                error.textContent =
                    "Please enter valid dates.";

                error.style.display =
                    "block";

                return;
            }


            if (dob > calculateDate) {

                error.textContent =
                    "Date of birth cannot be after the calculation date.";

                error.style.display =
                    "block";

                return;
            }


            /* EXACT AGE */

            let years =
                calculateDate.getFullYear()
                -
                dob.getFullYear();

            let months =
                calculateDate.getMonth()
                -
                dob.getMonth();

            let days =
                calculateDate.getDate()
                -
                dob.getDate();


            if (days < 0) {

                months--;

                const previousMonth =
                    new Date(
                        calculateDate.getFullYear(),
                        calculateDate.getMonth(),
                        0
                    );

                days +=
                    previousMonth.getDate();
            }


            if (months < 0) {

                years--;

                months += 12;
            }


            document.getElementById(
                "ageText"
            ).textContent =
                `${years} Years, ${months} Months, ${days} Days`;


            /* STATS */

            const milliseconds =
                calculateDate.getTime()
                -
                dob.getTime();

            const dayMS =
                86400000;

            const totalDays =
                Math.floor(
                    milliseconds / dayMS
                );

            const totalWeeks =
                Math.floor(
                    totalDays / 7
                );

            const totalMonths =
                years * 12 + months;

            const totalHours =
                totalDays * 24;

            const totalMinutes =
                totalHours * 60;

            const totalSeconds =
                totalMinutes * 60;


            setText(
                "years",
                years
            );

            setText(
                "months",
                months
            );

            setText(
                "days",
                days
            );

            setText(
                "totalMonths",
                totalMonths
            );

            setText(
                "totalWeeks",
                totalWeeks
            );

            setText(
                "totalDays",
                totalDays
            );

            setText(
                "totalHours",
                totalHours
            );

            setText(
                "totalMinutes",
                totalMinutes
            );

            setText(
                "totalSeconds",
                totalSeconds
            );


            /* PERSONAL */

            setText(
                "displayDOB",
                formatDate(dob)
            );

            setText(
                "birthDay",
                getWeekday(dob)
            );

            setText(
                "zodiac",
                getZodiac(dob)
            );


            /* NEXT BIRTHDAY */

            let nextBirthday =
                new Date(
                    calculateDate.getFullYear(),
                    dob.getMonth(),
                    dob.getDate()
                );


            if (nextBirthday < calculateDate) {

                nextBirthday =
                    new Date(
                        calculateDate.getFullYear() + 1,
                        dob.getMonth(),
                        dob.getDate()
                    );
            }


            /*
               Leap-year correction
            */

            if (
                dob.getMonth() === 1 &&
                dob.getDate() === 29 &&
                !isLeap(
                    nextBirthday.getFullYear()
                )
            ) {

                nextBirthday =
                    new Date(
                        nextBirthday.getFullYear(),
                        1,
                        28
                    );
            }


            setText(
                "nextBirthday",
                formatDate(nextBirthday)
            );

            setText(
                "birthdayDay",
                getWeekday(nextBirthday)
            );


            const turning =
                nextBirthday.getFullYear()
                -
                dob.getFullYear();


            setText(
                "turningAge",
                turning
            );


            /* COUNTDOWN */

            startCountdown(
                nextBirthday
            );


            document.getElementById(
                "result"
            ).style.display =
                "block";


            document.getElementById(
                "result"
            ).scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }


        /* =========================================================
           HELPERS
        ========================================================= */

        function setText(id, value) {

            document.getElementById(id)
                .textContent =
                Number.isFinite(value)
                    ?
                    Number(value).toLocaleString()
                    :
                    value;

        }


        function formatDate(date) {

            return date.toLocaleDateString(
                "en-US",
                {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                }
            );

        }


        function getWeekday(date) {

            return date.toLocaleDateString(
                "en-US",
                {
                    weekday: "long"
                }
            );

        }


        /* =========================================================
           ZODIAC
        ========================================================= */

        function getZodiac(date) {

            const d =
                date.getDate();

            const m =
                date.getMonth() + 1;


            if (
                (m === 3 && d >= 21) ||
                (m === 4 && d <= 19)
            )
                return "♈ Aries";


            if (
                (m === 4 && d >= 20) ||
                (m === 5 && d <= 20)
            )
                return "♉ Taurus";


            if (
                (m === 5 && d >= 21) ||
                (m === 6 && d <= 20)
            )
                return "♊ Gemini";


            if (
                (m === 6 && d >= 21) ||
                (m === 7 && d <= 22)
            )
                return "♋ Cancer";


            if (
                (m === 7 && d >= 23) ||
                (m === 8 && d <= 22)
            )
                return "♌ Leo";


            if (
                (m === 8 && d >= 23) ||
                (m === 9 && d <= 22)
            )
                return "♍ Virgo";


            if (
                (m === 9 && d >= 23) ||
                (m === 10 && d <= 22)
            )
                return "♎ Libra";


            if (
                (m === 10 && d >= 23) ||
                (m === 11 && d <= 21)
            )
                return "♏ Scorpio";


            if (
                (m === 11 && d >= 22) ||
                (m === 12 && d <= 21)
            )
                return "♐ Sagittarius";


            if (
                (m === 12 && d >= 22) ||
                (m === 1 && d <= 19)
            )
                return "♑ Capricorn";


            if (
                (m === 1 && d >= 20) ||
                (m === 2 && d <= 18)
            )
                return "♒ Aquarius";


            return "♓ Pisces";

        }


        /* =========================================================
           LEAP YEAR
        ========================================================= */

        function isLeap(year) {

            return (
                year % 4 === 0 &&
                (
                    year % 100 !== 0 ||
                    year % 400 === 0
                )
            );

        }


        /* =========================================================
           COUNTDOWN
        ========================================================= */

        function startCountdown(target) {

            if (birthdayTimer) {

                clearInterval(
                    birthdayTimer
                );
            }


            function update() {

                const now =
                    new Date();

                let diff =
                    target.getTime()
                    -
                    now.getTime();


                if (diff < 0)
                    diff = 0;


                const days =
                    Math.floor(
                        diff / 86400000
                    );

                const hours =
                    Math.floor(
                        (diff % 86400000)
                        / 3600000
                    );

                const minutes =
                    Math.floor(
                        (diff % 3600000)
                        / 60000
                    );

                const seconds =
                    Math.floor(
                        (diff % 60000)
                        / 1000
                    );


                setText(
                    "cdDays",
                    days
                );

                document.getElementById(
                    "cdHours"
                ).textContent =
                    String(hours).padStart(2, "0");

                document.getElementById(
                    "cdMinutes"
                ).textContent =
                    String(minutes).padStart(2, "0");

                document.getElementById(
                    "cdSeconds"
                ).textContent =
                    String(seconds).padStart(2, "0");


                document.getElementById(
                    "birthdayMessage"
                ).textContent =
                    `${days} days until your next birthday 🎂`;

            }


            update();

            birthdayTimer =
                setInterval(
                    update,
                    1000
                );

        }


        /* =========================================================
           RESET
        ========================================================= */

        function resetCalculator() {

            document.getElementById(
                "dob"
            ).value = "";

            document.getElementById(
                "calculateDate"
            ).value =
                inputDate(new Date());

            document.getElementById(
                "result"
            ).style.display =
                "none";

            document.getElementById(
                "error"
            ).style.display =
                "none";


            if (birthdayTimer) {

                clearInterval(
                    birthdayTimer
                );
            }

        }
