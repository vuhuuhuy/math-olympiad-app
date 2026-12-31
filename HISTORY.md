# History

## 31 December 2026: target line

- The points chart has a dashed line at the target, 15 points per 10 questions. Change it with `target` in `config.js`; 0 hides it.

## 31 December 2026: missed questions rest for 3 days

- A question that was missed, or solved with a hint, comes back in Fix my mistakes on the third day after. Missed again, it rests again.
- It leaves the list only when it is solved without a hint after that rest. Mistakes that were fixed within 3 days before this change come back once more.
- Home shows how many questions are resting and when the first one comes back.

## 31 December 2026: hints that teach the method

- The first hint now explains the method and shows step 1 worked out with the real numbers. The next two show steps 2 and 3. Same cost as before.
- AMC 8 and SASMO use the worked steps of the old app again, with the method in front. All 294 Kangaroo questions got worked steps for the first time.
- After a wrong answer without a hint, the method is open under the solution.
- A question comes back only when all new ones of the chosen level and topic have been used, the one seen longest ago first.

## 28 December 2026: points by level

- Practice points: 1 for a Warm-up question, 2 for Medium, 3 for Hard. Each hint takes off a tenth. Mock tests keep the official scoring.
- The chart shows accuracy as a line and points per 10 questions as bars, coloured by level, so sets of any length can be compared. Old app scores are grey.
- The score table shows Accuracy and Points in place of Session and Score.

## 28 December 2026: clearer Progress page

- The chart shows the date of every practice day.
- The days left until the competition are shown in red.
- Choices that are only shown in a picture now have names, such as "Graph (A)" (60 questions).
- The score table has Topic and Level columns. New sets keep the topic and level that were chosen.

## 27 December 2026: friends can create their own account

- An invitation link opens a sign-up page: nickname, username and password. No email is asked for.
- The invitation code, the link and the largest number of accounts are kept in the score sheet, in the Invite tab.
- The app now always starts with sign-in.

## 27 December 2026: sign-in for each student

- The app can ask for a username and password. It starts doing so by itself once the score sheet has its new script; until then it works as before.
- Each student only gets their own scores. The check is made on Google's side.
- Squares, Fix my mistakes and Look back now follow a student to any device.
- Scores from the first app stay in the same History tab and are linked to the student's username.

## 27 December 2026: first website version

- The app now runs as a plain website, so it opens without a wake-up wait.
- 34 papers, 894 questions: AMC 8, SASMO 6, SASMO 7, and new Kangaroo Grade 5-6 papers (2013 to 2022).
- Hints rewritten to teach the method: each names the idea, guides in steps, and ends with something to remember.
- Six questions with missing or wrong facts corrected: AMC 8 2011 Q10, 2013 Q19, 2013 Q21, 2014 Q23; SASMO 7 2015 Q19, 2020 Q24.
- Scores from the first app (from 15 October 2026) appear in Progress once the student's Gmail is entered in Settings. New scores go to the same Google Sheet.

## Before this

- The Streamlit app, kept on the `main` branch.
