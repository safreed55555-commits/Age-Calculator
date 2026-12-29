/* =========================================================
           COPY
        ========================================================= */

        function copyResult() {

            const text =
                `AgeNova Result

Exact Age:
${document.getElementById("ageText").textContent}

Date of Birth:
${document.getElementById("displayDOB").textContent}

Born On:
${document.getElementById("birthDay").textContent}

Zodiac:
${document.getElementById("zodiac").textContent}

Total Days:
${document.getElementById("totalDays").textContent}

Total Weeks:
${document.getElementById("totalWeeks").textContent}

Total Months:
${document.getElementById("totalMonths").textContent}

Next Birthday:
${document.getElementById("nextBirthday").textContent}`;


            navigator.clipboard
                .writeText(text)
                .then(() => {

                    showToast(
                        "Result copied successfully!"
                    );

                });

        }


        /* =========================================================
           SHARE
        ========================================================= */

        function shareResult() {

            const text =
                `My exact age is ${document.getElementById("ageText").textContent}.`;

            if (
                navigator.share
            ) {

                navigator.share({

                    title:
                        "My Age Result",

                    text:
                        text,

                    url:
                        window.location.href

                });

            }
            else {

                navigator.clipboard
                    .writeText(text);

                showToast(
                    "Result copied for sharing."
                );

            }

        }
