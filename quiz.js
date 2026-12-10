<script>

        // Quiz timer values
        let startTime = Date.now();
        let timeLeft = 600;

        // Timer display element
        const timerDisplay = document.getElementById("timer");

        // Timer countdown that updates by the second 
        const countdown = setInterval(function () {

            let minutes = Math.floor(timeLeft / 60);
            let seconds = timeLeft % 60;

            timerDisplay.textContent =
                "Time Remaining: " +
                minutes + ":" +
                String(seconds).padStart(2, "0");

            timeLeft--;

            if (timeLeft < 0) {
                clearInterval(countdown);
                alert("Time is up! Submitting quiz.");
                gradeQuiz();
            }

        }, 1000);

        // Grades quiz and generates results
        function gradeQuiz() {

            clearInterval(countdown);

            let score = 0;

            let results = "<h2>Quiz Results</h2>";

            // Function that evaluates answers
            function check(correct, userAnswer, questionNum) {

                if (userAnswer === correct) {
                    score++;
                    results +=
                        "<p style='color:green'>Question " +
                        questionNum +
                        ": Correct</p>";
                }
                else {
                    results +=
                        "<p style='color:red'>Question " +
                        questionNum +
                        ": Incorrect. Correct Answer: " +
                        correct +
                        "</p>";
                }
            }

            check(
                "hypertext transfer protocol",
                document.getElementById("q1").value.toLowerCase().trim(),
                1
            );

            check(
                "tim berners-lee",
                document.getElementById("q2").value.toLowerCase().trim(),
                2
            );

            check("GET",
                document.querySelector('input[name="q3"]:checked')?.value,
                3);

            check("HTTP/1.0",
                document.querySelector('input[name="q4"]:checked')?.value,
                4);

            check("HTTPS",
                document.querySelector('input[name="q5"]:checked')?.value,
                5);

            if (
                document.getElementById("get").checked &&
                document.getElementById("post").checked &&
                document.getElementById("put").checked &&
                document.getElementById("delete").checked
            ) {
                score++;
                results += "<p style='color:green'>Question 6: Correct</p>";
            }

            else {
                results +=
                    "<p style='color:red'>Question 6: Incorrect. Correct Answer: GET, POST, PUT, DELETE</p>";
            }

            check("200",
                document.querySelector('input[name="q7"]:checked')?.value,
                7);

            check("404",
                document.querySelector('input[name="q8"]:checked')?.value,
                8);

            check("W3C",
                document.querySelector('input[name="q9"]:checked')?.value,
                9);

            check("TLS",
                document.querySelector('input[name="q10"]:checked')?.value,
                10);

            let endTime = Date.now();

            let secondsUsed =
                Math.floor((endTime - startTime) / 1000);

            results += "<h3>Total Score: " + score + "/10</h3>";

            if (score >= 7) {
                results +=
                    "<h3 style='color:green'>PASS</h3>";
            }

            else {
                results +=
                    "<h3 style='color:red'>FAIL</h3>";
            }

            results +=
                "<p>Time Spent: " +
                secondsUsed +
                " seconds</p>";

            // Display results
            document.getElementById("results").innerHTML =
                results;
            // Jump to results section
            document.getElementById("results").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
        // Reset quiz and clear results 
        function resetQuiz() {
            location.reload();
        }

    </script>