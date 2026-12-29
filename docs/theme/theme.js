/* =========================================================
           DARK MODE
        ========================================================= */

        function toggleTheme() {

            document.body
                .classList
                .toggle("dark");


            const dark =
                document.body
                    .classList
                    .contains("dark");


            document.getElementById(
                "themeButton"
            ).textContent =
                dark ? "☀️" : "🌙";


            localStorage.setItem(
                "agenova-theme",
                dark ? "dark" : "light"
            );

        }


        if (
            localStorage.getItem(
                "agenova-theme"
            ) === "dark"
        ) {

            document.body
                .classList
                .add("dark");

            document.getElementById(
                "themeButton"
            ).textContent =
                "☀️";

        }
