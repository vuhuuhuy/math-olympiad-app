addPaper("sasmo7-2015", [
 {
  "n": 1,
  "topic": "Geometry & Spatial",
  "q": "Given that $-3 \\le x \\le 4$, find the least possible value of $x^2$.",
  "options": [
   "16",
   "9",
   "1",
   "0",
   "None of the above"
  ],
  "answer": "D",
  "idea": "Look inside the range",
  "how": "Squaring makes negative numbers positive. So the smallest end of the range doesn't always give the smallest square. Check both ends, and the numbers in between.",
  "steps": [
   "Compute $x^2$ at both ends of the interval $-3 \\le x \\le 4$: $(-3)^2 = 9$ and $4^2 = 16$. Notice that squaring a negative number still gives a positive result.",
   "Remember that the square of any non-zero number is always strictly positive, whereas the single integer right between $-1$ and $1$ has a square that is neither positive nor negative. Check whether that integer lies inside the range $-3 \\le x \\le 4$.",
   "Since that integer is included in the interval, square it to find the least possible value of $x^2$."
  ],
  "remember": "For squares, check whether 0 is in the range.",
  "solution": "Since $x$ can take the value 0 within the interval $[-3, 4]$, the minimum square value is $0^2 = 0$."
 },
 {
  "n": 2,
  "topic": "Number Theory & Arithmetic",
  "q": "Find the largest odd number between 1 and 100 that is divisible by 6 and by 7.",
  "options": [
   "42",
   "54",
   "56",
   "84",
   "None of the above"
  ],
  "answer": "E",
  "idea": "Odd or even?",
  "how": "A number that is divisible by 6 and by 7 is a multiple of 42. List these multiples up to 100 and look whether any of them is odd.",
  "steps": [
   "Find the least common multiple of $6$ and $7$. Since $6$ and $7$ share no common factors other than $1$, any number divisible by both must be a multiple of $6 \\times 7 = 42$.",
   "List all multiples of $42$ between $1$ and $100$: they are $42$ and $84$. Also notice that because $6 = 2 \\times 3$, every multiple of $6$ has $2$ as a factor, making it an even number.",
   "Check whether either $42$ or $84$ is odd; if no odd multiple exists in that range, choose the option stating that no listed number works."
  ],
  "remember": "A number divisible by an even number is even.",
  "solution": "Any number divisible by 6 must be even, so there are no odd numbers divisible by 6."
 },
 {
  "n": 3,
  "topic": "Logic & Patterns",
  "q": "Find the next term of the sequence: $3, 1, 4, 5, 21, \\dots$",
  "options": [
   "45",
   "46",
   "47",
   "106",
   "2015"
  ],
  "answer": "D",
  "idea": "Look at three neighbours",
  "how": "Adding doesn't work for 21. Try multiplying the two numbers before. If a sequence suddenly grows fast, try multiplying neighbours.",
  "steps": [
   "Look at the first three terms $3, 1, 4$ and test how $3$ and $1$ combine to make $4$. Simple addition gives $3 + 1 = 4$ and $1 + 4 = 5$, but $4 + 5 = 9 \\ne 21$, so addition alone does not work.",
   "Try multiplying two consecutive terms and adding $1$: check $3 \\times 1 + 1 = 4$, then $1 \\times 4 + 1 = 5$, and then $4 \\times 5 + 1 = 21$. Every pair follows the rule $\\text{next term} = (\\text{term}_1 \\times \\text{term}_2) + 1$.",
   "Apply this exact rule to the last two given terms, $5$ and $21$, by computing $(5 \\times 21) + 1$."
  ],
  "remember": "If a sequence suddenly grows fast, try multiplying neighbours.",
  "solution": "Pattern: $3 \\times 1 + 1 = 4$, $1 \\times 4 + 1 = 5$, $4 \\times 5 + 1 = 21$. Next term = $5 \\times 21 + 1 = 106$."
 },
 {
  "n": 4,
  "topic": "Number Theory & Arithmetic",
  "q": "If both $n$ and $\\frac{18}{n}$ are positive integers, how many possible values of $n$ are there?",
  "options": [
   "4",
   "5",
   "6",
   "7",
   "None of the above"
  ],
  "answer": "C",
  "idea": "Which numbers divide 18?",
  "how": "List the pairs that multiply to 18, in order. List factors in pairs, so none is missing.",
  "steps": [
   "For $\\frac{18}{n}$ to be a positive integer, $n$ must divide $18$ evenly with no remainder, which means $n$ must be a positive factor of $18$.",
   "Systematically list all positive factor pairs $(a, b)$ that multiply to $18$, starting from $1 \\times 18 = 18$, then $2 \\times 9 = 18$, and finally $3 \\times \\text{?} = 18$.",
   "Fill in the missing factor in the third pair, then count the total number of distinct positive factors of $18$ across all pairs."
  ],
  "remember": "List factors in pairs, so none is missing.",
  "solution": "$n$ must be a factor of 18: $1, 2, 3, 6, 9, 18$ (6 values)."
 },
 {
  "n": 5,
  "topic": "Algebra & Word Problems",
  "q": "A palindromic number reads the same forward and backward. How many 5-digit palindromic numbers are there?",
  "options": [
   "190",
   "900",
   "1000",
   "90000",
   "None of the above"
  ],
  "answer": "B",
  "idea": "Which digits are free?",
  "how": "Choose only the first three. The others are fixed. Count only the free digits. The rest is forced.",
  "steps": [
   "Represent a general $5$-digit palindrome using digit placeholders as $\\overline{abcba}$, where the first and fifth digits are both $a$, the second and fourth digits are both $b$, and the middle digit is $c$.",
   "Count the choices for each independent digit: $a$ cannot be $0$ (otherwise it would not be a $5$-digit number), so $a$ can be $1$ through $9$ ($9$ choices); $b$ can be $0$ through $9$ ($10$ choices); and $c$ can also be $0$ through $9$ ($10$ choices).",
   "Multiply the number of choices for $a$, $b$, and $c$ together to find the total number of $5$-digit palindromic numbers."
  ],
  "remember": "Count only the free digits. The rest is forced.",
  "solution": "Format $abcba$: 9 choices for $a$ (1–9), 10 choices for $b$ (0–9), 10 choices for $c$ (0–9). Total = $9 \\times 10 \\times 10 = 900$."
 },
 {
  "n": 6,
  "topic": "Logic & Patterns",
  "q": "An operator acts on numbers: $3+2=15$, $5+3=28$, $7+6=113$. What is $5+7$ equal to?",
  "options": [
   "122",
   "212",
   "-122",
   "-212",
   "None of the above"
  ],
  "answer": "D",
  "idea": "Two answers side by side",
  "how": "The result is two numbers written side by side. One comes from subtracting and the other from adding. Check this with the examples.",
  "steps": [
   "Compare the inputs $a$ and $b$ with the digits of each output: for $3 + 2 = 15$, notice that $3 - 2 = 1$ and $3 + 2 = 5$, and placing those two results side by side forms $15$.",
   "Verify this concatenation pattern on the other two examples: for $5 + 3$, $5 - 3 = 2$ and $5 + 3 = 8$ form $28$; for $7 + 6$, $7 - 6 = 1$ and $7 + 6 = 13$ form $113$. Thus, the operator places $(a - b)$ in front of $(a + b)$.",
   "Calculate $5 - 7$ for the front part and $5 + 7$ for the back part, then write those two results side by side in order."
  ],
  "remember": "If a \"result\" looks strange, split it into two parts.",
  "solution": "Pattern for $a+b$: prefix is $a-b$, suffix is $a+b$. For $5+7$: $5-7 = -2$ and $5+7 = 12$, yielding $-212$."
 },
 {
  "n": 7,
  "topic": "Logic & Patterns",
  "q": "The Haberdasher's Puzzle cuts an equilateral triangle to form a square. If the square length is $19\\text{ cm}$ and triangle height is $25\\text{ cm}$, find the base length of the triangle to the nearest cm.",
  "options": [
   "27 cm",
   "28 cm",
   "29 cm",
   "30 cm",
   "31 cm"
  ],
  "answer": "C",
  "idea": "The area stays the same",
  "how": "Set the area of the triangle equal to the area of the square. Cutting and moving pieces keeps the area.",
  "steps": [
   "Because the equilateral triangle is cut and rearranged to form the square without losing or adding material, both shapes have the exact same area. Calculate the square's area with side length $19\\text{ cm}$: $\\text{Area} = 19 \\times 19 = 361\\text{ cm}^2$.",
   "Set the triangle area formula equal to the square's area using height $h = 25\\text{ cm}$ and unknown base $b$: $\\frac{1}{2} \\times b \\times 25 = 361$.",
   "Multiply $361$ by $2$, divide that product by $25$ to solve for $b$, and round your result to the nearest whole centimeter."
  ],
  "remember": "Cutting and moving pieces keeps the area.",
  "solution": "Equal areas: $\\text{Area} = 19^2 = 361\\text{ cm}^2$. $\\frac{1}{2} \\times b \\times 25 = 361 \\implies b = 28.88 \\approx 29\\text{ cm}$."
 },
 {
  "n": 8,
  "topic": "Logic & Patterns",
  "q": "People stand equally spaced around a circle numbered clockwise. If person 14 is directly opposite person 40, how many people are there?",
  "options": [
   "48",
   "50",
   "52",
   "54",
   "56"
  ],
  "answer": "C",
  "idea": "Half of the circle",
  "how": "Person 14 and person 40 sit opposite each other, so from one to the other is exactly half of the circle. Count that half and double it.",
  "steps": [
   "Because person $14$ is directly opposite person $40$, moving clockwise from person $14$ to person $40$ covers exactly half of the circle. Subtract to find the number of spaces (steps) in one half-circle: $40 - 14 = 26$.",
   "Since everyone is equally spaced around the circle, the other half of the circle from person $40$ clockwise back to person $14$ must also contain $26$ spaces.",
   "Double the number of spaces in one half-circle ($26 \\times 2$) to find the total number of people standing around the circle."
  ],
  "remember": "Opposite in a circle means half of all the steps.",
  "solution": "Half of the circle has $40 - 14 = 26$ people. Total people = $26 \\times 2 = 52$."
 },
 {
  "n": 9,
  "topic": "Number Theory & Arithmetic",
  "q": "If the 5-digit number $4567N$ is divisible by 8, find $N$.",
  "options": [
   "8",
   "6",
   "4",
   "2",
   "0"
  ],
  "answer": "D",
  "idea": "Only the last three digits",
  "how": "Look for a multiple of 8 between 670 and 679. For 8, test the last three digits. (For 4, the last two.)",
  "steps": [
   "Use the divisibility rule for $8$: since $1000 = 8 \\times 125$ is divisible by $8$, a whole number is divisible by $8$ if and only if its last three digits form a multiple of $8$. Focus only on the $3$-digit ending $\\overline{67N}$.",
   "Divide $670$ by $8$ to find the nearest multiple below it: $8 \\times 83 = 664$, leaving a remainder of $6$.",
   "Add $8$ to $664$ to find the multiple of $8$ in the $670\\text{s}$ and read off its units digit $N$."
  ],
  "remember": "For 8, test the last three digits. (For 4, the last two.)",
  "solution": "The last 3 digits $67N$ must be divisible by 8. $672 / 8 = 84$, so $N = 2$."
 },
 {
  "n": 10,
  "topic": "Geometry & Spatial",
  "q": "A $3 \\times 3 \\times 3$ cube made of 27 small cubes is painted on all exterior faces. How many small cubes have exactly two painted faces?",
  "options": [
   "4",
   "8",
   "12",
   "16",
   "None of the above"
  ],
  "answer": "C",
  "idea": "Where is each small cube?",
  "how": "Sort them: corners, edges, middle of the faces, inside. Corners have 3 painted faces, edge cubes 2, face cubes 1, inside 0.",
  "steps": [
   "Classify the outer small cubes of a $3 \\times 3 \\times 3$ cube by how many faces show on the outside: corner cubes have $3$ painted faces, center cubes on each face have $1$ painted face, and cubes along the edges (excluding corners) have $2$ painted faces.",
   "On each edge of length $3$, there are $3$ small cubes in a row: $2$ of them are corners (with $3$ painted faces), leaving $3 - 2 = 1$ middle-edge cube with exactly $2$ painted faces.",
   "Count how many edges a cube has in total, and multiply that number of edges by $1$ (the number of middle-edge cubes on each edge)."
  ],
  "remember": "Corners have 3 painted faces, edge cubes 2, face cubes 1, inside 0.",
  "solution": "Cubes with exactly 2 painted faces lie on the 12 edges (excluding corners): 1 per edge $\\times 12 = 12$."
 },
 {
  "n": 11,
  "topic": "Geometry & Spatial",
  "q": "Find the maximum number of regions formed inside a circle by joining 5 points on its circumference with straight chords.",
  "options": [
   "14",
   "15",
   "16",
   "17",
   "None of the above"
  ],
  "answer": "C",
  "idea": "Don't trust the pattern",
  "how": "Count the regions for 2, 3, 4 and 5 points. They look like they double, but that stops. So count the next one from the lines and their crossings.",
  "steps": [
   "Test smaller numbers of points first to avoid guessing wrong: $2$ points give $2$ regions, $3$ points give $4$ regions, and $4$ points give $8$ regions, but the pattern does NOT keep doubling for $5$ points!",
   "Place $5$ points so no three chords cross at the same interior point. Count the chords connecting pairs of points: $\\binom{5}{2} = \\frac{5 \\times 4}{2} = 10$ chords. Every group of $4$ points creates $1$ interior crossing point, giving $\\binom{5}{4} = 5$ interior intersections. Use the circle region formula: $\\text{Regions} = 1 + (\\text{chords}) + (\\text{interior intersections})$.",
   "Add $1 + 10 + 5$ together to find the maximum number of regions inside the circle."
  ],
  "remember": "A nice pattern can break. Always check it with a reason.",
  "solution": "Formula for maximum circle regions: $1 + \\binom{n}{2} + \\binom{n}{4}$. For $n = 5$: $1 + 10 + 5 = 16$."
 },
 {
  "n": 12,
  "topic": "Number Theory & Arithmetic",
  "q": "The product of two numbers is 10000. Neither number has 10 as a factor. Find the difference between these two numbers.",
  "options": [
   "45",
   "210",
   "609",
   "1242",
   "Not enough information"
  ],
  "answer": "C",
  "idea": "Keep twos and fives apart",
  "how": "A number ends in 0 if it has a factor 2 and a factor 5 together. So put all the twos in one number and all the fives in the other.",
  "steps": [
   "Write $10000$ in prime-factorized form: $10000 = 10^4 = (2 \\times 5)^4 = 2^4 \\times 5^4$.",
   "A number has $10$ as a factor if and only if it has BOTH $2$ and $5$ in its prime factorization. Therefore, to prevent either number from having $10$ as a factor, all four $2\\text{s}$ must go into one number ($2^4$) and all four $5\\text{s}$ must go into the other number ($5^4$).",
   "Evaluate $2^4$ and $5^4$, then subtract the smaller value from the larger value to find their difference."
  ],
  "remember": "No factor 10 means twos and fives never meet.",
  "solution": "$10000 = 2^4 \\times 5^4 = 16 \\times 625$. Difference = $625 - 16 = 609$."
 },
 {
  "n": 13,
  "topic": "Number Theory & Arithmetic",
  "q": "Find the smallest positive integer $n$ for which $108n$ is a multiple of 360.",
  "options": [
   "3",
   "5",
   "10",
   "30",
   "None of the above"
  ],
  "answer": "C",
  "idea": "What is missing?",
  "how": "Break both numbers into primes. $108n$ needs every prime that 360 has. The smallest $n$ is made of just the missing ones.",
  "steps": [
   "Find the prime factorization of both numbers: $108 = 2^2 \\times 3^3$ and $360 = 2^3 \\times 3^2 \\times 5$.",
   "For $108n$ to be a multiple of $360$, $108n$ must contain at least as many copies of every prime factor as $360$ does. Compare the exponents: $108$ already has enough $3\\text{s}$ ($3^3$ vs. $3^2$), so $n$ only needs to supply one missing factor of $2$ (to raise $2^2$ to $2^3$) and one missing factor of $5$.",
   "Multiply those missing prime factors together to find the smallest positive integer $n$."
  ],
  "remember": "\"Is a multiple of\" means it has at least the same primes.",
  "solution": "$\\frac{108n}{360} = \\frac{3n}{10}$. For this to be an integer, $n$ must be a multiple of 10. Smallest positive $n = 10$."
 },
 {
  "n": 14,
  "topic": "Geometry & Spatial",
  "q": "What is the maximum number of regions that can be formed on a flat surface by drawing a circle and a quadrilateral?",
  "options": [
   "6",
   "8",
   "10",
   "12",
   "14"
  ],
  "answer": "C",
  "idea": "As many crossings as possible",
  "how": "Draw the circle so that it cuts every side twice. Then count the pieces. More crossings give more regions. Don't forget the outside.",
  "steps": [
   "Draw a quadrilateral and a circle overlapping so that the circle crosses every side of the quadrilateral as many times as possible: since a straight segment can cross a circle at most $2$ times, all $4$ sides together can have at most $4 \\times 2 = 8$ intersection points.",
   "Carefully label and count every distinct region on your diagram: include the central overlapping piece, the corner pieces of the quadrilateral that stick outside the circle, the curved cap pieces of the circle that stick outside the quadrilateral, and the single unbounded outside region around the entire figure.",
   "Sum all the labeled non-overlapping regions on the flat surface to determine the total region count."
  ],
  "remember": "More crossings give more regions. Don't forget the outside.",
  "solution": "A straight side can cross a circle at most twice, so $4$ sides give at most $8$ crossing points. In that picture there are:\n• $1$ central region inside both shapes\n• $4$ corners of the quadrilateral sticking out of the circle\n• $4$ caps of the circle sticking out of the quadrilateral\n• $1$ region outside everything\nTotal: $1 + 4 + 4 + 1 = 10$."
 },
 {
  "n": 15,
  "topic": "Algebra & Word Problems",
  "q": "70 cakes are packed into small boxes (capacity 6) and big boxes (capacity 8). If more than 10 boxes are used and all are fully packed, how many small boxes are used?",
  "options": [
   "2",
   "5",
   "7",
   "9",
   "11"
  ],
  "answer": "D",
  "idea": "Try the big boxes",
  "how": "Write cakes in small boxes + cakes in big boxes = 70. Try 0, 1, 2, ... big boxes and keep the cases where the rest fits exactly into small boxes.",
  "steps": [
   "Let $S$ be the number of small boxes and $B$ be the number of big boxes. Write the cake total equation $6S + 8B = 70$, then divide every term by $2$ to simplify it to $3S + 4B = 35$.",
   "Search for non-negative integer values of $B$ such that $35 - 4B$ is divisible by $3$. Testing $B = 0$ ($35$) and $B = 1$ ($31$) fails, while $B = 2$ gives $35 - 8 = 27$ (a multiple of $3$). Increasing $B$ in steps of $3$ and decreasing $S$ in steps of $4$ produces the other two valid pairs: $(S, B) = (5, 5)$ and $(S, B) = (1, 8)$.",
   "Compute $S$ for $B = 2$, calculate the total number of boxes $S + B$ for each of the three valid pairs, pick the pair with more than $10$ boxes, and read off its value of $S$."
  ],
  "remember": "With two sizes, test one size step by step. Use the last clue to choose.",
  "solution": "$6S + 8B = 70 \\implies 3S + 4B = 35$. Valid $(S, B)$ pairs: $(1, 8) \\to 9$ boxes; $(5, 5) \\to 10$ boxes; $(9, 2) \\to 11$ boxes. Since total boxes $> 10$, $S = 9$."
 },
 {
  "n": 16,
  "topic": "Logic & Patterns",
  "q": "Four passersby give directions. Only ONE tells the truth: P1 ('Not Road 1'), P2 ('Moved from Road 2 to 4'), P3 ('Taken Road 2, no houses there'), P4 ('Friend on Road 3'). Which road?",
  "options": [
   "Road 4",
   "Road 1",
   "Road 2",
   "Road 3",
   "Cannot be determined"
  ],
  "answer": "B",
  "idea": "Test every road",
  "how": "Suppose the house is on Road 1. How many statements are true? Do this for each road. In truth puzzles, test each possible answer.",
  "steps": [
   "Notice that **only one** of the four passersby tells the truth, which means the other **three** must all be lying.",
   "Test Roads 2, 3, and 4 one by one to see how many statements become true:\n  • If the house is on Road 2, then both P1 and P3 would be telling the truth ($2$ truth-tellers — impossible).\n  • If it is on Road 3, then both P1 and P4 would be telling the truth ($2$ truth-tellers — impossible).\n  • If it is on Road 4, then both P1 and P2 would be telling the truth ($2$ truth-tellers — impossible).",
   "Test the single remaining road and confirm that P1, P2, and P4 are all lying while only P3 tells the truth."
  ],
  "remember": "In truth puzzles, test each possible answer.",
  "solution": "If on Road 1: P1 lies, P2 lies, P3 tells the truth (not Road 2), P4 lies. Exactly one truth-teller!",
  "hold": "As worded, both Road 1 and Road 2 fit the clues."
 },
 {
  "n": 17,
  "topic": "Algebra & Word Problems",
  "q": "Elsie divides 20 pens into 4 piles, each with a different number of pens. Find the smallest possible number of pens in the largest pile.",
  "options": [
   "7",
   "5",
   "8",
   "6",
   "9"
  ],
  "answer": "A",
  "idea": "Keep them close together",
  "how": "Four different numbers with sum 20, as close together as possible. To make the largest small, put the numbers close together.",
  "steps": [
   "To make the largest pile as small as possible, keep the $4$ different pile sizes as close together as possible, starting near the average size $20 \\div 4 = 5$.",
   "Try the four smallest consecutive numbers near $5$, which are $3, 4, 5, 6$. Their sum is $3 + 4 + 5 + 6 = 18$, leaving $20 - 18 = 2$ extra pens to distribute without making any two piles equal.",
   "Add $1$ pen each to the two largest piles ($5$ and $6$) so all $4$ numbers stay strictly different and sum to $20$, then state the size of the largest pile."
  ],
  "remember": "To make the largest small, put the numbers close together.",
  "solution": "To minimize the maximum pile, make numbers as close as possible: $3, 4, 6, 7$ (sum 20). The largest pile has 7 pens."
 },
 {
  "n": 18,
  "topic": "Number Theory & Arithmetic",
  "q": "Anna thinks of 7 different positive integers, none of which is a multiple of another. What is the least possible sum of these 7 integers?",
  "options": [
   "56",
   "64",
   "48",
   "70",
   "60"
  ],
  "answer": "B",
  "idea": "Stay close together",
  "how": "If all the numbers are less than double the smallest, none is a multiple of another. Small numbers have many multiples. Watch which ones they block.",
  "steps": [
   "You cannot use $1$ (every integer is a multiple of $1$), and choosing small numbers like $2$ or $3$ eliminates too many multiples ($4, 6, 8, \\dots$ or $6, 9, 12, \\dots$). Selecting numbers strictly greater than half of the largest chosen number prevents any number from dividing another.",
   "Test $7$ consecutive integers starting at $6$: $6, 7, 8, 9, 10, 11, 12$. Notice that $12$ is a multiple of $6$ ($12 = 2 \\times 6$), so you must skip $12$ and replace it with $13$, giving the set $\\{6, 7, 8, 9, 10, 11, 13\\}$.",
   "Verify that no number in $\\{6, 7, 8, 9, 10, 11, 13\\}$ is a multiple of another (and that starting at $5$ forces a larger sum), then add those $7$ integers together."
  ],
  "remember": "Small numbers have many multiples. Watch which ones they block.",
  "solution": "Selecting integers in the range $(N, 2N]$ avoids multiples: $6, 7, 8, 9, 10, 11, 13$. Sum = $64$.",
  "hold": "The smallest sum is 55 (4, 5, 6, 7, 9, 11, 13), which is not one of the choices."
 },
 {
  "n": 19,
  "topic": "Geometry & Spatial",
  "q": "A square and an equilateral triangle are placed side by side inside one corner of a regular polygon. Together they fill the corner exactly. How many sides does the regular polygon have?",
  "options": [
   "12",
   "10",
   "8",
   "15",
   "16"
  ],
  "answer": "A",
  "idea": "Fill the corner",
  "how": "One square and one triangle together fill one corner of the polygon. That gives its inside angle. From the angle you can find the number of sides.",
  "steps": [
   "Each corner of a square is $90^\\circ$ and each corner of an equilateral triangle is $60^\\circ$. Together they fill the inside angle of the polygon: $90^\\circ + 60^\\circ = 150^\\circ$.",
   "At each corner of the polygon you turn by $180^\\circ - 150^\\circ = 30^\\circ$.",
   "Going once around is a turn of $360^\\circ$. Divide by $30^\\circ$ to find the number of corners."
  ],
  "remember": "Turning once around a polygon is always $360^\\circ$.",
  "solution": "The corner of the square is $90^\\circ$ and the corner of the triangle is $60^\\circ$, so the inside angle of the polygon is $90^\\circ + 60^\\circ = 150^\\circ$. At each corner you turn by $180^\\circ - 150^\\circ = 30^\\circ$. A full turn is $360^\\circ$, so there are $360 \\div 30 = 12$ corners and 12 sides."
 },
 {
  "n": 20,
  "topic": "Geometry & Spatial",
  "q": "Areas ratio $\\triangle ABC : \\triangle ADE : \\triangle AFG = 7 : 8 : 15$. Given $\\frac{1}{4}$ of $\\triangle ADE$ is shaded, what fraction of the whole figure is shaded?",
  "options": [
   "2/15",
   "4/15",
   "1/5",
   "1/8",
   "3/10"
  ],
  "answer": "A",
  "idea": "Use the ratio as numbers",
  "how": "Take a quarter of the right part and compare it with the whole. Treat a ratio as real numbers. It makes fractions easy.",
  "steps": [
   "Treat the ratio $7 : 8 : 15$ as actual area units, so $\\text{Area}(\\triangle ABC) = 7$ units, $\\text{Area}(\\triangle ADE) = 8$ units, and the whole figure $\\text{Area}(\\triangle AFG) = 15$ units.",
   "Calculate how many units of area are shaded by finding $\\frac{1}{4}$ of $\\triangle ADE$'s area: $\\frac{1}{4} \\times 8$.",
   "Write a fraction with the shaded area units in the numerator and the whole figure's area ($15$ units) in the denominator, simplifying if needed."
  ],
  "remember": "Treat a ratio as real numbers. It makes fractions easy.",
  "solution": "Shaded area = $\\frac{1}{4} \\times 8 = 2$ units. Total area = $15$ units. Fraction = $2/15$.",
  "hold": "The diagram is missing."
 },
 {
  "n": 21,
  "topic": "Geometry & Spatial",
  "q": "A rectangle is divided into 3 smaller rectangles and a square (area $49\\text{ cm}^2$). If the unshaded rectangle perimeter is $42\\text{ cm}$, find the total shaded area.",
  "options": [
   "154 cm²",
   "98 cm²",
   "126 cm²",
   "147 cm²",
   "168 cm²"
  ],
  "answer": "D",
  "idea": "Half of the perimeter",
  "how": "The two shaded rectangles have this side in common. Their other sides are the length and width of the unshaded one.",
  "steps": [
   "Find the side length of the square whose area is $49\\text{ cm}^2$ by taking the square root: $\\sqrt{49} = 7\\text{ cm}$.",
   "Label the length and width of the unshaded rectangle as $x$ and $y$. Its perimeter gives $2(x + y) = 42\\text{ cm}$, so dividing by $2$ gives $x + y = 21\\text{ cm}$. Because the two remaining shaded rectangles each share a side of length $7\\text{ cm}$ with the square and have their other sides equal to $x$ and $y$, their areas are $7x$ and $7y$.",
   "Combine the two shaded areas using the distributive property, $7x + 7y = 7(x + y)$, and substitute $x + y = 21$ to compute the total shaded area."
  ],
  "remember": "Rectangles with an equal side can be joined into one.",
  "solution": "Square side = $7\\text{ cm}$. Unshaded perimeter $2(x+y) = 42 \\implies x+y = 21$. Shaded area = $7 \\times (x+y) = 7 \\times 21 = 147\\text{ cm}^2$.",
  "hold": "The diagram is missing."
 },
 {
  "n": 22,
  "topic": "Number Theory & Arithmetic",
  "q": "Polite numbers are sums of two or more consecutive positive integers. Which set describes all polite numbers that can be expressed as the sum of TWO consecutive positive integers?",
  "options": [
   "All prime numbers",
   "All odd numbers greater than 1",
   "All even numbers",
   "All multiples of 3",
   "All numbers ending in 5"
  ],
  "answer": "B",
  "idea": "Write some down",
  "how": "Call the two numbers $n$ and $n + 1$ and write their sum. It is one odd and one even number, so see what the sum always is.",
  "steps": [
   "Let the smaller of the two consecutive positive integers be $n$ (with $n \\ge 1$), so the next consecutive integer is $n + 1$.",
   "Add the two expressions together to get $n + (n + 1) = 2n + 1$. Plug in the smallest values $n = 1, 2, 3, \\dots$ to generate $1 + 2 = 3$, $2 + 3 = 5$, $3 + 4 = 7$, and so on.",
   "Inspect the pattern of $2n + 1$ for $n \\ge 1$ to state whether all outputs are even or odd and which smallest positive value is excluded."
  ],
  "remember": "Two neighbours: one odd, one even. The sum is always odd.",
  "solution": "Any sum of 2 consecutive integers $n + (n+1) = 2n + 1$, which generates every odd integer greater than 1."
 },
 {
  "n": 23,
  "topic": "Geometry & Spatial",
  "q": "How many rectangles (including squares) are there in a $5 \\times 5$ square grid?",
  "options": [
   "250",
   "225",
   "150",
   "200",
   "100"
  ],
  "answer": "B",
  "idea": "Choose the lines",
  "how": "A rectangle needs two lines across and two lines up. Rectangles = (pairs of lines across) × (pairs of lines up).",
  "steps": [
   "Count the grid lines that form a $5 \\times 5$ grid of unit squares: there are $5 + 1 = 6$ horizontal grid lines and $5 + 1 = 6$ vertical grid lines.",
   "Every rectangle (including squares) is uniquely determined by choosing $2$ horizontal lines (top and bottom) and $2$ vertical lines (left and right). Calculate the number of ways to pick $2$ lines from $6$: $\\binom{6}{2} = \\frac{6 \\times 5}{2} = 15$ horizontal pairs and $15$ vertical pairs.",
   "Multiply the number of horizontal pairs by the number of vertical pairs ($15 \\times 15$) to find the total number of rectangles."
  ],
  "remember": "Rectangles = (pairs of lines across) × (pairs of lines up).",
  "solution": "Choosing 2 lines out of 6 horizontally and vertically: $\\binom{6}{2} \\times \\binom{6}{2} = 15 \\times 15 = 225$."
 },
 {
  "n": 24,
  "topic": "Number Theory & Arithmetic",
  "q": "Find the last digit of $1^{2015} + 2^{2015} + 3^{2015} + \\dots + 10^{2015}$.",
  "options": [
   "9",
   "0",
   "3",
   "7",
   "5"
  ],
  "answer": "E",
  "idea": "The pattern has length 4",
  "how": "Last digits of powers repeat after 4 steps. So divide the exponent by 4 and use only the remainder as a small exponent.",
  "steps": [
   "Notice that the last digit of powers $a^k$ repeats in cycles of length at most $4$. Divide the exponent $2015$ by $4$ to find the remainder: $2015 = 4 \\times 503 + 3$, giving a remainder of $3$.",
   "Because the remainder is $3$, each base $a$ from $1$ to $10$ has the exact same units digit for $a^{2015}$ as it does for $a^3$. Compute the units digits of $1^3$ through $10^3$ (for instance, $1^3 = 1$, $2^3 = 8$, $3^3 = 27$ ends in $7$, $4^3 = 64$ ends in $4$, and continue up to $10^3$).",
   "Add all ten of those units digits together and take the last digit of that sum."
  ],
  "remember": "Last digits repeat after 4 steps for every number.",
  "solution": "Since $2015 \\equiv 3 \\pmod 4$, last digit equals last digit of $1^3 + 2^3 + \\dots + 9^3 + 0^3 = 2025$, ending in 5."
 },
 {
  "n": 25,
  "topic": "Logic & Patterns",
  "q": "In the cryptarithm $ABCD + KEFGB = EFCBH$, find the 5-digit number $EFCBH$.",
  "options": [
   "10978",
   "10897",
   "10987",
   "11987",
   "12987"
  ],
  "answer": "C",
  "idea": "Look at the front",
  "how": "Work through the columns and write down the carries. In letter sums, look for forced digits first.",
  "steps": [
   "Align the addition vertically as $ABCD + KEFGB = EFCBH$. Look at the leftmost columns: a carry enters the ten-thousands column, and $A + E + \\text{carry}$ overflows $10$ to produce $F$ in the thousands digit; test the smallest leading carry digits ($E$ and $F$) suggested by the structure of the choices.",
   "Examine the middle columns when $F = 0$: in the hundreds column, $B + 0 + \\text{carry} = C$. Because $B$ and $C$ cannot be the same digit, there MUST be a carry of $1$ from the tens column ($C + G + \\text{carry} = 10 + B$), which forces $C = B + 1$ (so $C$ is exactly $1$ larger than $B$).",
   "Use the relationship $C = B + 1$ together with the leading digits $E, F$ and the units column carry ($D + B = 10 + H$) to test the given 5-digit candidates and identify the only valid value of $EFCBH$."
  ],
  "remember": "In letter sums, look for forced digits first.",
  "solution": "Deducing column carries: $E=1$, $F=0$, $C=9$, $B=8$, $H=7$. The 5-digit number is 10987.",
  "hold": "The given answer 10987 does not satisfy the sum with different letters as different digits. The sum was probably copied wrongly."
 }
]);
