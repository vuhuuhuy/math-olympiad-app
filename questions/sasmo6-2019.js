addPaper("sasmo6-2019", [
{
 "n": 1,
 "topic": "Algebra & Word Problems",
 "q": "Find the value of $2019 \\times 2019 - 2018 \\times 2020$.",
 "options": [
  "0",
  "1",
  "2018",
  "2019",
  "4037"
 ],
 "answer": "B",
 "solution": "Let $x = 2019$. The expression becomes $x^2 - (x-1)(x+1) = x^2 - (x^2 - 1) = 1$.",
 "idea": "Try small numbers",
 "hints": [
  "Compare $5 \\times 5$ with $4 \\times 6$. What is the difference?",
  "Try another small example of the same kind. Look for a rule.",
  "Does it depend on how big the middle number is?"
 ],
 "steps": [
  "Let $x = 2019$. Rewrite the neighboring numbers $2018$ and $2020$ in terms of $x$: $2018 = x - 1$ and $2020 = x + 1$, turning the expression into $x^2 - (x - 1)(x + 1)$.",
  "Apply the Difference of Squares identity, $(x - 1)(x + 1) = x^2 - 1^2$, and substitute it back into the expression to get $x^2 - (x^2 - 1^2)$.",
  "Distribute the subtraction sign across the parentheses carefully to simplify $x^2 - x^2 + 1^2$, cancel out the $x^2$ terms, and evaluate the remaining constant."
 ],
 "remember": "$n \\times n$ is always 1 more than $(n-1)(n+1)$."
},
{
 "n": 2,
 "topic": "Algebra & Word Problems",
 "q": "An operator $\\otimes$ is defined by $a \\otimes b = a \\times b - a + b$. Find the value of $(3 \\otimes 4) \\otimes 5$.",
 "options": [
  "45",
  "53",
  "61",
  "67",
  "75"
 ],
 "answer": "C",
 "solution": "First calculate $3 \\otimes 4 = 3 \\times 4 - 3 + 4 = 12 - 3 + 4 = 13$. Next calculate $13 \\otimes 5 = 13 \\times 5 - 13 + 5 = 65 - 13 + 5 = 61$.",
 "idea": "Follow the new rule exactly",
 "hints": [
  "The rule has three steps: multiply, take away the first number, add the second.",
  "Do the bracket first. Its result is the new first number.",
  "$3 \\times 4 - 3 + 4 = ?$ Put it in place of the bracket and do the same with 5."
 ],
 "steps": [
  "Evaluate the expression inside the parentheses first, $3 \\otimes 4$, by substituting $a = 3$ and $b = 4$ into the rule $a \\otimes b = a \\times b - a + b$: calculate $3 \\times 4 - 3 + 4 = 13$.",
  "Replace $(3 \\otimes 4)$ with $13$ so the problem becomes $13 \\otimes 5$. Substitute $a = 13$ and $b = 5$ into the same rule: $13 \\times 5 - 13 + 5$.",
  "Multiply $13 \\times 5$ first, then subtract $13$ and add $5$ to find the final value."
 ],
 "remember": "A new symbol is a recipe. Keep first and second in the right order."
},
{
 "n": 3,
 "topic": "Number Theory & Arithmetic",
 "q": "A 3-digit number $ABC$ is divisible by 9. If $A + B = 11$ and $B + C = 14$, find the number $ABC$.",
 "options": [
  "477",
  "386",
  "568",
  "295",
  "387"
 ],
 "answer": "A",
 "solution": "For $ABC$ to be divisible by 9, $A + B + C$ must be a multiple of 9. Adding $A + B = 11$ and $B + C = 14$ gives $A + 2B + C = 25$. Since $(A + B + C) + B = 25$, if $A + B + C = 18$, then $B = 7$. Thus $A = 11 - 7 = 4$ and $C = 14 - 7 = 7$. The number is 477.",
 "idea": "The digit sum helps",
 "hints": [
  "When can a number be divided by 9?",
  "A + B + C must be a multiple of 9. Compare it with $11$ and $14$.",
  "Add the two facts: $25 = $ (A + B + C) + B. B is only one digit. Which multiple of 9 fits?"
 ],
 "steps": [
  "Add the two given equations together: $(A + B) + (B + C) = 11 + 14 = 25$, which can be regrouped as $(A + B + C) + B = 25$.",
  "Because the 3-digit number $ABC$ is divisible by $9$, its digit sum $A + B + C$ must be a multiple of $9$ ($9, 18,$ or $27$). Since $B$ is a single digit from $0$ to $9$, only $A + B + C = 18$ makes $B = 25 - 18 = 7$ a valid digit.",
  "Substitute $B = 7$ into $A + B = 11$ and $B + C = 14$ to solve for $A$ and $C$, then write down the 3-digit number $ABC$."
 ],
 "remember": "Divisible by 9 means the digit sum is a multiple of 9."
},
{
 "n": 4,
 "topic": "Geometry & Spatial",
 "q": "A rectangle with a perimeter of 48 cm is divided into 4 identical smaller rectangles. What is the area of the original rectangle in cm²?",
 "options": [
  "80",
  "96",
  "108",
  "128",
  "144"
 ],
 "answer": "D",
 "solution": "Let the length and width of each smaller rectangle be $L$ and $W$. Arranging them shows that $L = 2W$. The perimeter of the large rectangle is $2(L + 2W) = 2(2W + 2W) = 8W = 48\\text{ cm}$, so $W = 6\\text{ cm}$ and $L = 12\\text{ cm}$. Total area = $4 \\times (12 \\times 6) = 128\\text{ cm}^2$.",
 "idea": "Choose the shape of the pieces",
 "hints": [
  "What do length and width of the big rectangle add up to?",
  "Draw some ways to put four equal rectangles together.",
  "What do you need to know about the small rectangles to find the size?"
 ],
 "hold": "The size cannot be worked out: any rectangle can be cut into 4 identical rectangles, and the working gives 288, not 128.",
 "steps": [
  "Let each identical smaller rectangle have width $W$ and length $L$. Using the perimeter of the original rectangle, find its semi-perimeter: $\\text{Outer Length} + \\text{Outer Width} = \\frac{48}{2} = 24\\text{ cm}$.",
  "When $4$ identical rectangles with $L = 2W$ are fitted together to form a larger rectangle (such as two $W \\times 2W$ pieces stacked horizontally beside two placed vertically), the outer dimensions are $4W$ by $2W$. Set up the semi-perimeter equation $4W + 2W = 24$ (so $6W = 24$) to find $W$, and then calculate the outer length ($4W$) and outer width ($2W$).",
  "Multiply the outer length by the outer width to calculate the area of the original rectangle in $\\text{cm}^2$."
 ],
 "remember": "Check whether a question gives enough facts before you calculate."
},
{
 "n": 5,
 "topic": "Algebra & Word Problems",
 "q": "At a school event, $\\frac{2}{5}$ of the students are boys and the rest are girls. If 30 more girls join, the ratio of boys to girls becomes $1 : 2$. How many students were originally at the event?",
 "options": [
  "120",
  "150",
  "180",
  "210",
  "240"
 ],
 "answer": "B",
 "solution": "Let the total original number of students be $5x$. Originally, there are $2x$ boys and $3x$ girls. After 30 girls join, girls count becomes $3x + 30$. The ratio is $\\frac{2x}{3x + 30} = \\frac{1}{2} \\implies 4x = 3x + 30 \\implies x = 30$. Total original students = $5 \\times 30 = 150$.",
 "idea": "Who stays the same?",
 "hints": [
  "Only girls come. What about the number of boys?",
  "Think in parts: 2 parts boys, 3 parts girls. How many parts must the girls have at the end?",
  "Boys to girls is $1:2$ in the end. With 2 parts boys, how many parts girls? How many parts came with the 30 girls?"
 ],
 "steps": [
  "Since $\\frac{2}{5}$ of the original students are boys, the remaining $\\frac{3}{5}$ are girls. Represent the original number of boys as $2x$ and girls as $3x$, making the original total $5x$.",
  "When $30$ more girls join, the number of boys stays unchanged at $2x$, while the number of girls becomes $3x + 30$. Set up the new ratio equation $\\frac{2x}{3x + 30} = \\frac{1}{2}$, which means the new number of girls is twice the number of boys: $3x + 30 = 4x$.",
  "Solve $3x + 30 = 4x$ to find the value of $x$ (one unit), and then multiply $x$ by $5$ to find the original total number of students."
 ],
 "remember": "Look for the amount that doesn't change and keep its parts equal."
},
{
 "n": 6,
 "topic": "Number Theory & Arithmetic",
 "q": "How many two-digit prime numbers have a units digit of 3 or 7?",
 "options": [
  "8",
  "10",
  "11",
  "12",
  "13"
 ],
 "answer": "C",
 "solution": "Two-digit primes ending in $3$: $13, 23, 43, 53, 73, 83$, which is $6$ numbers.\nTwo-digit primes ending in $7$: $17, 37, 47, 67, 97$, which is $5$ numbers ($27, 57, 87$ are multiples of $3$, and $77 = 7 \\times 11$).\nTotal: $6 + 5 = 11$.",
 "idea": "Two lists",
 "hints": [
  "Write all the two-digit numbers that end in 3. Then those that end in 7.",
  "Cross out those that are not prime. Which small primes must you test?",
  "Test 3 with the digit sum, and test 7. Why not 2 and 5?"
 ],
 "steps": [
  "List all two-digit numbers ending in $3$ ($13, 23, 33, 43, 53, 63, 73, 83, 93$) and all two-digit numbers ending in $7$ ($17, 27, 37, 47, 57, 67, 77, 87, 97$).",
  "None of these numbers are divisible by $2$ or $5$, so eliminate composite numbers by checking divisibility by $3$ and $7$. Cross out every multiple of $3$ (whose digits add up to a multiple of $3$: $33, 63, 93$ and $27, 57, 87$) as well as multiples of $7$ ($63$ and $77$).",
  "Check that none of the remaining numbers have any prime factors up to $7$, then count how many prime numbers remain across both lists combined."
 ],
 "remember": "For numbers below 100 it is enough to test 2, 3, 5 and 7."
},
{
 "n": 7,
 "topic": "Logic & Patterns",
 "q": "Four children A, B, C, and D participated in a race. A said: 'I came in 2nd.' B said: 'I was not last.' C said: 'I won 1st place.' D said: 'I was 4th.' Exactly one person lied. Who won 1st place?",
 "options": [
  "A",
  "B",
  "C",
  "D",
  "Cannot be determined"
 ],
 "answer": "E",
 "solution": "D and B must be telling the truth: if B lied, B would be 4th and D would be lying too; if D lied, nobody could be 4th. So the liar is A or C.\n• **A lies:** C is 1st, D is 4th, A is not 2nd, so B is 2nd and A is 3rd. This works.\n• **C lies:** A is 2nd, D is 4th, C is not 1st, so B is 1st and C is 3rd. This works too.\nThe winner could be C or B, so it cannot be determined.",
 "idea": "Who can be the liar?",
 "hints": [
  "Exactly one lies. Take each child as the liar.",
  "For each case, try to fill all four places. Is it possible?",
  "Two of the cases work. Do they have the same winner?"
 ],
 "steps": [
  "Summarize the four claims: A says 2nd, B says not 4th, C says 1st, and D says 4th. Because exactly one child lied, three statements must be true and one must be false.",
  "Test whether B or D could be the single liar. If B lied (meaning B was 4th), then D also lied (two liars—impossible). If D lied (meaning D was not 4th), then with A in 2nd, C in 1st, and B not in 4th, nobody could be in 4th place (impossible). Therefore, both B and D must be telling the truth, placing D in 4th.",
  "Check the remaining cases for the single liar (testing whether A lied or C lied) by assigning 1st, 2nd, and 3rd places, and see who ends up in 1st place in the consistent ordering."
 ],
 "remember": "If two different solutions fit, the answer can't be decided. Check all the cases."
},
{
 "n": 8,
 "topic": "Algebra & Word Problems",
 "q": "The average mark of a class of 30 students in a math test was 76. Later, it was discovered that a mark of 84 was incorrectly recorded as 48. What is the correct average mark of the class?",
 "options": [
  "77.2",
  "77.5",
  "78.0",
  "78.4",
  "79.0"
 ],
 "answer": "A",
 "solution": "The difference in total marks is $84 - 48 = 36$. The increase in average is $\\frac{36}{30} = 1.2$. The correct average is $76 + 1.2 = 77.2$.",
 "idea": "Only the mistake matters",
 "hints": [
  "How many marks were missing because of the mistake?",
  "You don't need the other marks. Share the missing marks among all the students.",
  "$84 - 48$, shared among 30. Is it more or less than 1?"
 ],
 "steps": [
  "Find how many marks were lost when $84$ was misread as $48$: calculate the difference $84 - 48 = 36$ marks.",
  "Since the class has $30$ students, divide the missing $36$ marks equally among all $30$ students to find how much the average should increase: $\\frac{36}{30}$.",
  "Add the average increase from Step 2 to the original recorded average of $76$ to find the correct class average."
 ],
 "remember": "A change in the total changes the average by change ÷ number."
},
{
 "n": 9,
 "topic": "Geometry & Spatial",
 "q": "In $\\triangle ABC$, $\\angle A = 50^\\circ$. The bisectors of $\\angle B$ and $\\angle C$ meet at point $I$. Find the measure of $\\angle BIC$.",
 "options": [
  "105°",
  "115°",
  "120°",
  "125°",
  "130°"
 ],
 "answer": "B",
 "solution": "In $\\triangle ABC$, $\\angle B + \\angle C = 180^\\circ - 50^\\circ = 130^\\circ$. The angle bisectors give $\\frac{\\angle B}{2} + \\frac{\\angle C}{2} = \\frac{130^\\circ}{2} = 65^\\circ$. Thus $\\angle BIC = 180^\\circ - 65^\\circ = 115^\\circ$.",
 "idea": "Both halves together",
 "hints": [
  "What do angles B and C make together?",
  "You don't need B or C alone. The two halves together are half of that sum.",
  "$180^\\circ - 50^\\circ$, then half. This is what you have in the small triangle BIC."
 ],
 "steps": [
  "Use the angle sum of $\\triangle ABC$ ($180^\\circ$) to find the combined measure of $\\angle B$ and $\\angle C$: $\\angle B + \\angle C = 180^\\circ - 50^\\circ = 130^\\circ$.",
  "Because $BI$ and $CI$ are angle bisectors, $\\angle IBC = \\frac{1}{2}\\angle B$ and $\\angle ICB = \\frac{1}{2}\\angle C$. Add them together inside $\\triangle BIC$: $\\angle IBC + \\angle ICB = \\frac{1}{2}(\\angle B + \\angle C) = \\frac{130^\\circ}{2} = 65^\\circ$.",
  "Apply the angle sum property to $\\triangle BIC$ by subtracting $65^\\circ$ from $180^\\circ$ to find $\\angle BIC$."
 ],
 "remember": "If you can't find two angles alone, use their sum."
},
{
 "n": 10,
 "topic": "Number Theory & Arithmetic",
 "q": "How many integer solutions $(x, y)$ satisfy the equation $x \\times y = 36$ such that $x > y > 0$?",
 "options": [
  "3",
  "4",
  "5",
  "6",
  "9"
 ],
 "answer": "B",
 "solution": "The factor pairs of 36 are $(36,1), (18,2), (12,3), (9,4), (6,6)$. The pairs where $x > y > 0$ are $(36,1), (18,2), (12,3),$ and $(9,4)$. There are 4 pairs.",
 "idea": "List the pairs",
 "hints": [
  "Which numbers multiply to 36?",
  "List the pairs in order: $1 \\times 36$, $2 \\times 18$, and so on.",
  "$x$ must be bigger than $y$. Which pair doesn't count?"
 ],
 "steps": [
  "List all positive integer factor pairs $(x, y)$ with $x \\ge y$ whose product is $36$ by testing divisors from $1$ up to $\\sqrt{36} = 6$: $(36, 1), (18, 2), (12, 3), (9, 4), (6, 6)$.",
  "Apply the strict inequality $x > y > 0$. Notice that $(6, 6)$ must be excluded because $6$ is not strictly greater than $6$, and negative factor pairs are excluded because $y > 0$.",
  "Count how many valid ordered pairs $(x, y)$ remain after removing $(6, 6)$."
 ],
 "remember": "List factor pairs in order. A square number has one pair of equal numbers."
},
{
 "n": 11,
 "topic": "Algebra & Word Problems",
 "q": "A train 200 metres long travels at a constant speed of 72 km/h. How many seconds will it take to completely pass through a tunnel 600 metres long?",
 "options": [
  "30 s",
  "35 s",
  "40 s",
  "45 s",
  "50 s"
 ],
 "answer": "C",
 "solution": "Speed $72\\text{ km/h} = 72 \\times \\frac{5}{18} = 20\\text{ m/s}$. Total distance to travel = length of train + length of tunnel = $200 + 600 = 800\\text{ m}$. Time = $\\frac{800}{20} = 40\\text{ seconds}$.",
 "idea": "How far does the front go?",
 "hints": [
  "When has the whole train left the tunnel?",
  "The front must go through the tunnel and one train length more.",
  "Change 72 km/h into metres per second: 72,000 metres in 3600 seconds. Then divide."
 ],
 "steps": [
  "Convert the train's speed from $\\text{km/h}$ to $\\text{m/s}$ by multiplying by $\\frac{1000}{3600} = \\frac{5}{18}$: $72 \\times \\frac{5}{18} = 20\\text{ m/s}$.",
  "For the train to *completely* pass through the tunnel (from the front entering until the rear exits), the front of the train must travel both the tunnel's length and its own length: $\\text{Total Distance} = 600 + 200 = 800\\text{ m}$.",
  "Calculate $\\text{Time} = \\frac{\\text{Total Distance}}{\\text{Speed}}$ by dividing $800\\text{ m}$ by $20\\text{ m/s}$."
 ],
 "remember": "Through a tunnel: tunnel + train. $72$ km/h ÷ $3.6$ gives metres per second."
},
{
 "n": 12,
 "topic": "Number Theory & Arithmetic",
 "q": "If $2^a \\times 3^b \\times 5^c = 3600$, where $a, b, c$ are positive integers, find $a + b + c$.",
 "options": [
  "7",
  "8",
  "9",
  "10",
  "11"
 ],
 "answer": "B",
 "solution": "Prime factorization of $3600 = 36 \\times 100 = (2^2 \\times 3^2) \\times (2^2 \\times 5^2) = 2^4 \\times 3^2 \\times 5^2$. So $a=4, b=2, c=2$. Sum $a+b+c = 4+2+2 = 8$.",
 "idea": "Break into primes",
 "hints": [
  "3600 is $36 \\times 100$. Can you break these two?",
  "Write each factor as primes and count each prime.",
  "$36 = 2 \\cdot 2 \\cdot 3 \\cdot 3$ and $100 = \\ldots$ How many twos altogether? Threes? Fives?"
 ],
 "steps": [
  "Split $3600$ into two familiar factors first: $3600 = 36 \\times 100$.",
  "Prime factorize each piece separately ($36 = 4 \\times 9 = 2^2 \\times 3^2$ and $100 = 4 \\times 25 = 2^2 \\times 5^2$), then combine the powers of $2$ by adding exponents ($2^2 \\times 2^2 = 2^4$) to write $3600$ in the form $2^a \\times 3^b \\times 5^c$.",
  "Read off the exponents $a$, $b$, and $c$ for bases $2$, $3$, and $5$, and add $a + b + c$."
 ],
 "remember": "Split a big number into easy factors first."
},
{
 "n": 13,
 "topic": "Logic & Patterns",
 "q": "Find the last digit of $3^{2019}$.",
 "options": [
  "1",
  "3",
  "7",
  "9",
  "5"
 ],
 "answer": "C",
 "solution": "The powers of 3 follow a cycle of 4 for units digits: $3^1=3, 3^2=9, 3^3=7, 3^4=1$. $2019 = 4 \\times 504 + 3$. The units digit corresponds to the 3rd item in the pattern, which is 7.",
 "idea": "Watch the last digit",
 "hints": [
  "Write the last digits of 3, 9, 27, 81. What comes next?",
  "They repeat. How long is the cycle?",
  "Divide 2019 by the length of the cycle. The remainder tells you the place."
 ],
 "steps": [
  "Find the units digits of the first few powers of $3$: $3^1 = 3$, $3^2 = 9$, $3^3 = 27$ (ends in $7$), $3^4 = 81$ (ends in $1$), and $3^5 = 243$ (ends in $3$ again).",
  "Notice that the units digits repeat in a cycle of $4$: $\\{3, 9, 7, 1\\}$. Divide the exponent $2019$ by $4$ to find its remainder: $2019 = 4 \\times 504 + 3$, giving a remainder of $3$.",
  "Use the remainder $3$ to pick the $3\\text{rd}$ digit in the repeating cycle $\\{3, 9, 7, 1\\}$."
 ],
 "remember": "Last digits of powers repeat. The remainder gives the place."
},
{
 "n": 14,
 "topic": "Algebra & Word Problems",
 "q": "A shop sells pens in packs of 3 for \\$5 or packs of 8 for \\$12. What is the minimum cost to buy at least 29 pens?",
 "options": [
  "\\$44",
  "\\$45",
  "\\$46",
  "\\$47",
  "\\$48"
 ],
 "answer": "C",
 "solution": "For each number of 8-packs, use the fewest 3-packs that reach $29$ pens:\n• 4 packs of 8: $32$ pens for $\\$48$\n• 3 packs of 8 and 2 packs of 3: $30$ pens for $\\$36 + \\$10 = \\$46$\n• 2 packs of 8 and 5 packs of 3: $31$ pens for $\\$24 + \\$25 = \\$49$\n• 1 pack of 8 and 7 packs of 3: $29$ pens for $\\$12 + \\$35 = \\$47$\n• 10 packs of 3: $30$ pens for $\\$50$\nThe cheapest is $\\$46$.",
 "idea": "Compare the ways",
 "hints": [
  "Which pack is cheaper per pen?",
  "Use many of the cheap packs, but having too many pens is also waste. Compare a few mixtures.",
  "Try 4 big packs, then 3 big and some small, then 2 big and some small. \"At least\" means more is allowed."
 ],
 "steps": [
  "Compare the unit price per pen: a pack of $8$ costs $\\frac{\\$12}{8} = \\$1.50$ per pen, while a pack of $3$ costs $\\frac{\\$5}{3} \\approx \\$1.67$ per pen, so using more packs of $8$ is generally cheaper.",
  "Test the possible numbers of packs of $8$ ($4, 3, 2, 1$) and pair each with the minimum number of packs of $3$ needed to reach *at least* $29$ pens:\n  - $4$ packs of $8$ ($32$ pens)\n  - $3$ packs of $8$ + $2$ packs of $3$ ($24 + 6 = 30$ pens)\n  - $2$ packs of $8$ + $5$ packs of $3$ ($16 + 15 = 31$ pens; note that $4$ packs of $3$ only gives $28$)\n  - $1$ pack of $8$ + $7$ packs of $3$ ($8 + 21 = 29$ pens)",
  "Compute the total cost ($\\text{packs of } 8 \\times \\$12 + \\text{packs of } 3 \\times \\$5$) for each valid combination and select the lowest cost."
 ],
 "remember": "The cheapest pack is not always the best for the last few pieces. Test several mixtures."
},
{
 "n": 15,
 "topic": "Geometry & Spatial",
 "q": "$ABCD$ is a rectangle with $AB = 12$ cm and $BC = 8$ cm. $E$ and $F$ are the midpoints of $AB$ and $BC$. Find the area of quadrilateral $EBFD$ in cm².",
 "options": [
  "36 cm²",
  "42 cm²",
  "48 cm²",
  "54 cm²",
  "60 cm²"
 ],
 "answer": "C",
 "solution": "Total area of rectangle = $12 \\times 8 = 96\\text{ cm}^2$. Unshaded triangles: $\\triangle ADE = \\frac{1}{2} \\times 8 \\times 6 = 24\\text{ cm}^2$ and $\\triangle DCF = \\frac{1}{2} \\times 12 \\times 4 = 24\\text{ cm}^2$. Shaded area = $96 - 24 - 24 = 48\\text{ cm}^2$.",
 "idea": "Take away the corners",
 "hints": [
  "Draw it. Which triangles are not part of EBFD?",
  "Area = rectangle − two right triangles.",
  "Triangle at A: sides 8 and half of 12. Triangle at C: sides 12 and half of 8."
 ],
 "steps": [
  "Find the area of the entire rectangle $ABCD$: $12 \\times 8 = 96\\text{ cm}^2$. Since $E$ is the midpoint of $AB$ ($12\\text{ cm}$) and $F$ is the midpoint of $BC$ ($8\\text{ cm}$), label the half-lengths $AE = EB = 6\\text{ cm}$ and $BF = FC = 4\\text{ cm}$.",
  "Compute the areas of the two unshaded right triangles outside quadrilateral $EBFD$ using $\\text{Area} = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$: $\\triangle DAE$ has legs $DA = 8\\text{ cm}$ and $AE = 6\\text{ cm}$, and $\\triangle DCF$ has legs $DC = 12\\text{ cm}$ and $CF = 4\\text{ cm}$.",
  "Subtract the areas of both unshaded triangles ($\\triangle DAE$ and $\\triangle DCF$) from the total rectangle area of $96\\text{ cm}^2$."
 ],
 "remember": "If a shape is awkward, subtract the easy pieces around it."
},
{
 "n": 16,
 "topic": "Algebra & Word Problems",
 "q": "Find the next number in the sequence: 2, 6, 12, 20, 30, 42, ...",
 "options": [
  "48",
  "52",
  "54",
  "56",
  "60"
 ],
 "answer": "D",
 "solution": "The terms are $1\\times 2, 2\\times 3, 3\\times 4, 4\\times 5, 5\\times 6, 6\\times 7$. The 7th term is $7 \\times 8 = 56$.",
 "idea": "Look at the steps",
 "hints": [
  "What do you add each time?",
  "Write the steps. They have a pattern of their own.",
  "Steps: 4, 6, 8, … What comes after 12? Can you also see $1 \\times 2$, $2 \\times 3$, $3 \\times 4$?"
 ],
 "steps": [
  "Calculate the difference between each pair of consecutive terms: $6 - 2 = 4$, $12 - 6 = 6$, $20 - 12 = 8$, $30 - 20 = 10$, and $42 - 30 = 12$.",
  "Notice two matching patterns: the differences increase by $2$ each step ($+4, +6, +8, +10, +12, \\dots$), and each $n\\text{th}$ term can also be written as $n \\times (n + 1)$ ($1 \\times 2, 2 \\times 3, 3 \\times 4, 4 \\times 5, 5 \\times 6, 6 \\times 7$).",
  "Add the next difference ($14$) to $42$, or compute $7 \\times 8$ for the $7\\text{th}$ term."
 ],
 "remember": "Look at the differences first. Then test products of neighbours."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "A container is $\\frac{1}{3}$ full of water. When 15 litres of water are added, it becomes $\\frac{4}{5}$ full. What is the capacity of the container in litres?",
 "options": [
  "30",
  "32.1",
  "35",
  "37.5",
  "45"
 ],
 "answer": "B",
 "solution": "The $15$ litres filled $\\frac{4}{5} - \\frac{1}{3} = \\frac{12}{15} - \\frac{5}{15} = \\frac{7}{15}$ of the container. So the capacity is $15 \\div \\frac{7}{15} = \\frac{225}{7} \\approx 32.1$ litres.",
 "idea": "What part was added?",
 "hints": [
  "From $\\frac13$ to $\\frac45$: which part is it?",
  "The 15 litres are exactly this part. Then find the whole.",
  "Use fifteenths. If that many fifteenths are 15 litres, how much is one fifteenth? The answer isn't a whole number."
 ],
 "steps": [
  "Find what fraction of the container's capacity was filled by the $15$ litres of added water by subtracting the starting fraction from the ending fraction: $\\frac{4}{5} - \\frac{1}{3}$.",
  "Convert both fractions to a common denominator of $15$ to get $\\frac{12}{15} - \\frac{5}{15} = \\frac{7}{15}$. This means $\\frac{7}{15}$ of the full capacity equals $15$ litres.",
  "Divide $15$ by $\\frac{7}{15}$ (compute $15 \\times \\frac{15}{7}$) to find the total capacity of the container in litres."
 ],
 "remember": "Match the litres with the fraction that changed."
},
{
 "n": 18,
 "topic": "Algebra & Word Problems",
 "q": "A grid is made of $3 \\times 3$ squares. How many paths go from the bottom-left corner to the top-right corner, moving only Right or Up along the grid lines?",
 "options": [
  "10",
  "15",
  "20",
  "25",
  "30"
 ],
 "answer": "C",
 "solution": "A $3 \\times 3$ grid requires 3 Right moves and 3 Up moves. Total paths = $\\binom{3+3}{3} = \\binom{6}{3} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20$.",
 "idea": "Numbers at the corners",
 "hints": [
  "How many ways are there to reach a corner on the bottom line?",
  "Write at each corner how many ways lead there: from the left plus from below.",
  "Put 1 along the bottom and along the left side. Then add your way up to the last corner."
 ],
 "steps": [
  "Count how many Right ($R$) and Up ($U$) steps are required to move from $A$ to $B$ across the $3 \\times 3$ grid: you must take $3$ Right steps and $3$ Up steps, making $6$ steps in total.",
  "Either label each grid corner with the sum of paths arriving from the left and from below (starting with $1$ along the bottom and left edges), or use combinations to count how many ways to choose $3$ positions out of $6$ steps to be Right steps: $\\binom{6}{3} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1}$.",
  "Evaluate $\\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1}$ (or read the final sum at corner $B$) to find the number of paths."
 ],
 "remember": "Count paths by adding: left + below."
},
{
 "n": 19,
 "topic": "Algebra & Word Problems",
 "q": "In a group of 40 students, 25 play basketball, 18 play badminton, and 6 play neither. How many students play both sports?",
 "options": [
  "7",
  "8",
  "9",
  "10",
  "11"
 ],
 "answer": "C",
 "solution": "Number of students playing at least one sport = $40 - 6 = 34$. By inclusion-exclusion, $25 + 18 - \\text{Both} = 34 \\implies 43 - \\text{Both} = 34 \\implies \\text{Both} = 9$.",
 "idea": "Take away \"neither\"",
 "hints": [
  "How many play at least one sport?",
  "Add both groups. Who is counted twice?",
  "$40 - 6$ and $25 + 18$. Compare."
 ],
 "steps": [
  "Subtract the $6$ students who play neither sport from the $40$ total students to find how many play at least one sport: $40 - 6 = 34$ students.",
  "Add the basketball and badminton players together: $25 + 18 = 43$. Because students who play *both* sports are included in both groups, they have been counted twice in $43$.",
  "Subtract the number of students who play at least one sport ($34$) from the double-counted total ($43$) to find how many students play both sports."
 ],
 "remember": "In both = (first + second) − (at least one)."
},
{
 "n": 20,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the sum of all digits of the product $9999 \\times 8888$.",
 "options": [
  "32",
  "36",
  "40",
  "44",
  "48"
 ],
 "answer": "B",
 "solution": "$9999 \\times 8888 = (10000 - 1) \\times 8888 = 88880000 - 8888 = 88871112$. Sum of digits = $8 + 8 + 8 + 7 + 1 + 1 + 1 + 2 = 36$.",
 "idea": "9999 is almost 10,000",
 "hints": [
  "How can you multiply by 9999 easily?",
  "Multiply by 10,000 and take one 8888 away.",
  "$88{,}880{,}000 - 8888$. Subtract carefully and add the digits."
 ],
 "steps": [
  "Rewrite $9999$ as $10000 - 1$ so the product becomes $(10000 - 1) \\times 8888$.",
  "Distribute $8888$ to get $88880000 - 8888$, and perform the subtraction carefully by borrowing from the thousands place ($80000 - 8888 = 71112$) to write down the exact 8-digit product.",
  "Add all $8$ digits of the resulting product together to find the sum of its digits."
 ],
 "remember": "Use a round number nearby and correct it."
},
{
 "n": 21,
 "topic": "Number Theory & Arithmetic",
 "q": "What is the remainder when $1 + 2 + 3 + ... + 100$ is divided by 7?",
 "options": [
  "0",
  "1",
  "2",
  "3",
  "4"
 ],
 "answer": "D",
 "solution": "The sum is $\\frac{100 \\times 101}{2} = 5050$. Since $7 \\times 721 = 5047$, the remainder is $5050 - 5047 = 3$.",
 "idea": "Pairs first, then the remainder",
 "hints": [
  "Add $1 + 100$, $2 + 99$. How many pairs are there?",
  "Find the sum. Then take away easy multiples of 7.",
  "The sum is $50 \\times 101$. Take away 4900. What remainder is left?"
 ],
 "steps": [
  "Find the sum $1 + 2 + 3 + \\dots + 100$ using Gauss's pairing formula $\\frac{n(n + 1)}{2}$ with $n = 100$: $\\frac{100 \\times 101}{2} = 50 \\times 101 = 5050$.",
  "Begin dividing $5050$ by $7$ by subtracting a large multiple of $7$: since $7 \\times 700 = 4900$, subtract $5050 - 4900 = 150$.",
  "Divide $150$ by $7$ (using $7 \\times 21 = 147$) and find the remainder left over."
 ],
 "remember": "For a remainder, take away big easy multiples first."
},
{
 "n": 22,
 "topic": "Algebra & Word Problems",
 "q": "How many 3-digit numbers have at least one digit 5?",
 "options": [
  "225",
  "252",
  "280",
  "300",
  "316"
 ],
 "answer": "B",
 "solution": "Total 3-digit numbers = 900. Numbers with no digit 5: hundreds digit has 8 choices (1-9 except 5), tens has 9 choices (0-9 except 5), units has 9 choices. Total without 5 = $8 \\times 9 \\times 9 = 648$. Numbers with at least one 5 = $900 - 648 = 252$.",
 "idea": "Count those without 5",
 "hints": [
  "\"At least one 5\" has many cases. What is the opposite?",
  "Count all three-digit numbers and those with no 5.",
  "Without 5: how many choices for the first digit, the second and the third?"
 ],
 "steps": [
  "Find the total number of 3-digit numbers from $100$ to $999$: $999 - 100 + 1 = 900$.",
  "Count the opposite case—3-digit numbers that contain *no* digit $5$ at all. The hundreds digit has $8$ choices ($1$–$9$ except $5$), the tens digit has $9$ choices ($0$–$9$ except $5$), and the units digit has $9$ choices ($0$–$9$ except $5$), giving $8 \\times 9 \\times 9 = 648$ numbers without any $5$.",
  "Subtract the count of 3-digit numbers with no digit $5$ ($648$) from the total number of 3-digit numbers ($900$)."
 ],
 "remember": "At least one = all − none."
},
{
 "n": 23,
 "topic": "Number Theory & Arithmetic",
 "q": "The ages of three siblings are consecutive integers. The product of their ages is 504. What is the age of the oldest sibling?",
 "options": [
  "7",
  "8",
  "9",
  "10",
  "11"
 ],
 "answer": "C",
 "solution": "Let the ages be $n-1, n, n+1$. Prime factorize $504 = 7 \\times 8 \\times 9$. The ages are 7, 8, and 9. The oldest sibling is 9 years old.",
 "idea": "Near the cube root",
 "hints": [
  "Three numbers in a row. How big is each, roughly?",
  "Try the middle number: $10 \\times 10 \\times 10$ is 1000. Is that too much? What about $7 \\times 7 \\times 7$?",
  "Which prime do you see in 504? One of the ages must be a multiple of it."
 ],
 "steps": [
  "Break $504$ into its prime factors by dividing repeatedly by small primes: $504 = 2 \\times 252 = 2^2 \\times 126 = 2^3 \\times 63 = 2^3 \\times 3^2 \\times 7$.",
  "Since $7$ is a prime factor, one of the three consecutive ages must be a multiple of $7$ (it must be $7$ itself, because $12 \\times 13 \\times 14$ is far greater than $504$). Group the remaining prime factors ($2^3$ and $3^2$) to form the two consecutive integers adjacent to $7$.",
  "Check that the product of your three consecutive integers equals $504$, and then select the greatest of the three ages."
 ],
 "remember": "For a product of neighbours, guess the middle number from the size."
},
{
 "n": 24,
 "topic": "Geometry & Spatial",
 "q": "A square paper is folded in half twice to form a smaller square, then a corner is cut off. When unfolded, how many holes are in the paper?",
 "options": [
  "1",
  "2",
  "4",
  "8",
  "0"
 ],
 "answer": "A",
 "solution": "Cutting the center corner of the twice-folded square produces a single hole in the center of the unfolded paper.",
 "idea": "Fold real paper",
 "hints": [
  "Take a sheet, fold it twice and look at the four corners.",
  "Which corner is the middle of the sheet? Which ones are on the edge?",
  "Think what happens for each corner if you cut it. Does it matter which one is cut?"
 ],
 "hold": "It does not say which corner is cut, and the answer depends on that.",
 "steps": [
  "Imagine (or fold) a square sheet of paper in half horizontally and then in half vertically to form a smaller square made of $4$ overlapping layers.",
  "Identify where each of the $4$ corners of the folded square sits in the original unfolded sheet: one corner holds the $4$ original corners, two corners lie on the outer edges, and the remaining corner is the folded center point where all $4$ layers meet inside the square.",
  "Trace what happens when that folded center corner is cut off—notice that cutting an outer corner creates edge notches, whereas cutting the center point creates a connected shape around the center—and count how many separate holes appear when you unfold both folds."
 ],
 "remember": "With folding puzzles, find where each corner lies in the open sheet."
},
{
 "n": 25,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the largest 4-digit number that leaves a remainder of 3 when divided by 4, 5, 6, and 7.",
 "options": [
  "9663",
  "9873",
  "9913",
  "9943",
  "9983"
 ],
 "answer": "A",
 "solution": "The number is of the form $LCM(4,5,6,7)k + 3$. $LCM(4,5,6,7) = 420$. The largest 4-digit multiple of 420 is $420 \\times 23 = 9660$. Adding 3 gives $9660 + 3 = 9663$.",
 "idea": "Take away the remainder",
 "hints": [
  "What happens if you take 3 away from the number?",
  "Then 4, 5, 6 and 7 all divide it. Find the least common multiple.",
  "How many times does this number fit into 9999? Take the largest multiple and add 3 again."
 ],
 "steps": [
  "Subtracting the common remainder $3$ from the target number $N$ means $N - 3$ is divisible by $4, 5, 6,$ and $7$. Find $\\text{LCM}(4, 5, 6, 7)$ by multiplying the highest powers of each prime factor: $2^2 \\times 3 \\times 5 \\times 7 = 420$.",
  "Find the largest 4-digit multiple of $420$ by dividing $9999$ by $420$: $9999 \\div 420$ gives a whole-number quotient of $23$ (with a remainder), so the largest 4-digit multiple is $420 \\times 23$.",
  "Multiply $420 \\times 23$, add the remainder $3$ back on, and check that the result is still a 4-digit number ($\\le 9999$)."
 ],
 "remember": "Same remainder: take it off, use common multiples, add it back."
}
]);
