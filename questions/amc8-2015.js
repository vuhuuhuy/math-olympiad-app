addPaper("amc8-2015", [
{
 "n": 1,
 "topic": "Geometry & Spatial",
 "q": "How many square yards of carpet are required to cover a rectangular floor that is 12 feet long and 9 feet wide? (There are 3 feet in a yard.)",
 "options": [
  "12",
  "36",
  "108",
  "324",
  "972"
 ],
 "answer": "A",
 "solution": "The floor is 12 / 3 = 4 yards long and 9 / 3 = 3 yards wide. Thus, it requires 4 x 3 = 12 square yards of carpet.",
 "idea": "Change the unit first",
 "hints": [
  "The floor is in feet, the question is in square yards. When should you change?",
  "Change the two lengths into yards first. Then multiply.",
  "How many yards are 12 feet? And 9 feet?"
 ],
 "steps": [
  "Convert both dimensions of the floor from feet to yards using $1\\text{ yard} = 3\\text{ feet}$: divide the length $12\\text{ feet}$ by $3$ and the width $9\\text{ feet}$ by $3$.",
  "Remember that the area of a rectangle in square yards is $(\\text{length in yards}) \\times (\\text{width in yards})$. (If you computed $12 \\times 9$ in square feet first, you would need to divide by $3 \\times 3 = 9$, not $3$.)",
  "Multiply your converted length in yards by your converted width in yards to find the total area in square yards."
 ],
 "remember": "1 square yard is $3 \\times 3$ square feet. Change lengths before you find the area."
},
{
 "n": 2,
 "topic": "Geometry & Spatial",
 "q": "Point O is the center of the regular octagon ABCDEFGH, and X is the midpoint of side AB. What fraction of the area of the octagon is shaded?",
 "options": [
  "11/32",
  "3/8",
  "13/32",
  "7/16",
  "15/32"
 ],
 "answer": "D",
 "solution": "The regular octagon can be divided into 8 congruent triangles around center O. The shaded region covers 3 full triangles and half of one triangle corresponding to side AB, which equals 3 x (1/8) + (1/2) x (1/8) = 7/16.",
 "idea": "Cut into eight triangles",
 "hints": [
  "What happens if you join O to all the corners?",
  "You get 8 equal triangles. Count how many of them are shaded.",
  "One of the triangles is cut in half by the line to X. Count in halves: how many halves are there in the whole octagon?"
 ],
 "image": "amc8-2015/q2.png",
 "imageWidth": 300,
 "steps": [
  "Draw segments from the center $O$ to all $8$ vertices $A, B, C, D, E, F, G, H$ to slice the regular octagon into $8$ congruent triangles, each having $\\frac{1}{8}$ of the octagon's total area.",
  "Count how many full triangles are shaded ($3$ full triangles), and notice that the segment $OX$ splits $\\triangle OAB$ (whose area is $\\frac{1}{8}$) into two congruent halves, giving an extra $\\frac{1}{2} \\times \\frac{1}{8} = \\frac{1}{16}$ of the octagon.",
  "Add the area of the $3$ full triangles ($3 \\times \\frac{1}{8}$) and the shaded half-triangle ($\\frac{1}{16}$) using a common denominator of $16$ to get the total shaded fraction."
 ],
 "remember": "Cut a regular shape from its centre into equal triangles."
},
{
 "n": 3,
 "topic": "Algebra & Word Problems",
 "q": "Jack and Jill are going swimming at a pool that is one mile from their house. They leave home simultaneously. Jill rides her bicycle to the pool at a constant speed of 10 miles per hour. Jack walks to the pool at a constant speed of 4 miles per hour. How many minutes before Jack does Jill arrive?",
 "options": [
  "5",
  "6",
  "8",
  "9",
  "10"
 ],
 "answer": "D",
 "solution": "Jill takes 1/10 of an hour (6 minutes) to get to the pool, and Jack takes 1/4 of an hour (15 minutes). Jill arrives 15 - 6 = 9 minutes before Jack.",
 "idea": "Minutes for one mile",
 "hints": [
  "How long does Jill need for one mile? And Jack?",
  "If you go 10 miles in 60 minutes, one mile takes a part of that.",
  "Divide 60 by each speed. Then compare."
 ],
 "steps": [
  "Use $\\text{Time} = \\frac{\\text{Distance}}{\\text{Speed}}$ for the $1\\text{-mile}$ trip: Jill takes $\\frac{1}{10}\\text{ hour}$, and Jack takes $\\frac{1}{4}\\text{ hour}$.",
  "Convert both times from hours to minutes by multiplying each fraction by $60\\text{ minutes/hour}$: Jill takes $\\frac{1}{10} \\times 60 = 6\\text{ minutes}$, and Jack takes $\\frac{1}{4} \\times 60 = 15\\text{ minutes}$.",
  "Subtract Jill's travel time in minutes from Jack's travel time in minutes to find how many minutes earlier Jill arrives."
 ],
 "remember": "Minutes for one mile = 60 ÷ speed."
},
{
 "n": 4,
 "topic": "Algebra & Word Problems",
 "q": "The Centerville Middle School chess team consists of two boys and three girls. A photographer wants to take a picture of the team to appear in the local newspaper. She decides to have them sit in a row with a boy at each end and the three girls in the middle. How many such arrangements are possible?",
 "options": [
  "2",
  "4",
  "5",
  "6",
  "12"
 ],
 "answer": "E",
 "solution": "There are 2 ways to seat the boys at the two ends (Boy 1 on left/Boy 2 on right or vice versa), and 3 x 2 x 1 = 6 ways to seat the three girls in the middle. Total arrangements = 2 x 6 = 12.",
 "idea": "Ends first, then the middle",
 "hints": [
  "Which places have a rule?",
  "Seat the boys at the ends, then the girls in the middle. Multiply the ways.",
  "How many ways for two boys on two ends? For the girls: how many choices for the first seat, the second, the third?"
 ],
 "steps": [
  "Draw $5$ seats in a row: $[\\text{Boy}] - [\\text{Girl}] - [\\text{Girl}] - [\\text{Girl}] - [\\text{Boy}]$. Count the ways to place the $2$ boys in the two end seats: there are $2$ choices for the left end and $1$ choice left for the right end, giving $2 \\times 1 = 2$ ways.",
  "Count the ways to arrange the $3$ girls in the three middle seats: $3$ choices for the first middle seat, $2$ choices for the second, and $1$ choice for the third, which gives $3 \\times 2 \\times 1 = 6$ ways.",
  "Multiply the number of ways to seat the boys at the ends by the number of ways to arrange the girls in the middle to get the total number of arrangements."
 ],
 "remember": "Fill the places with a rule first. Then multiply."
},
{
 "n": 5,
 "topic": "Algebra & Word Problems",
 "q": "Billy's basketball team scored the following points over the course of the first 11 games of the season: 42, 47, 53, 53, 58, 58, 58, 61, 64, 65, 73. If his team scores 40 in the 12th game, which of the following statistics will show an increase?",
 "options": [
  "range",
  "median",
  "mean",
  "mode",
  "mid-range"
 ],
 "answer": "A",
 "solution": "The original range is 73 - 42 = 31. With the new score of 40, the range becomes 73 - 40 = 33, which increases. All other options (mean, median, mode, mid-range) either decrease or stay the same.",
 "idea": "What does a low score change?",
 "hints": [
  "40 is lower than all the other scores. Which measures look at the lowest one?",
  "Think about each measure: what does a new smallest number do to it?",
  "Range = highest − lowest: what happens if the lowest gets lower? What happens to the mean?"
 ],
 "steps": [
  "Find the original values from the sorted list of $11$ scores ($42$ to $73$): the minimum is $42$, the maximum is $73$, the $6\\text{th}$ score (median) is $58$, and the most frequent score (mode) is $58$.",
  "Insert the new score of $40$ at the front of the list ($40, 42, 47, \\dots, 73$) and compare each statistic: the **mean** decreases because $40$ is below the old average; the **median** (now the average of the $6\\text{th}$ and $7\\text{th}$ scores, $58$ and $58$) and **mode** ($58$ still appears $3$ times) stay unchanged; only **range** ($\\text{max} - \\text{min}$) and **mid-range** ($\\frac{\\text{max} + \\text{min}}{2}$) change with the new minimum of $40$.",
  "Compute $\\text{max} - \\text{min}$ and $\\frac{\\text{max} + \\text{min}}{2}$ using the old minimum ($42$) versus the new minimum ($40$) while keeping $\\text{max} = 73$ to see which statistic becomes strictly larger."
 ],
 "remember": "A new extreme value changes the range at once. The median and mode hardly move."
},
{
 "n": 6,
 "topic": "Geometry & Spatial",
 "q": "In triangle ABC, AB = BC = 29, and AC = 42. What is the area of triangle ABC?",
 "options": [
  "100",
  "420",
  "500",
  "609",
  "701"
 ],
 "answer": "B",
 "solution": "Let D be the midpoint of side AC. Then BD is the altitude to AC and triangle BDC is a right triangle with BC = 29 and DC = 21. So BD = sqrt(29^2 - 21^2) = 20. The area of triangle ABC = (1/2) * 20 * 42 = 420.",
 "idea": "Halve the triangle",
 "hints": [
  "Two sides are equal. Where does the height meet the base?",
  "The height cuts the triangle into two equal right triangles. Use Pythagoras for the height.",
  "Half of the base is one short side and 29 is the long side. $29^2 - 21^2$ is a known square."
 ],
 "steps": [
  "Since $AB = BC = 29$, $\\triangle ABC$ is isosceles. Draw the altitude from $B$ to the midpoint $D$ of base $AC = 42$, splitting the base into two equal halves of length $AD = DC = 42 \\div 2 = 21$.",
  "Apply the Pythagorean theorem to right triangle $\\triangle BDC$ with hypotenuse $BC = 29$ and leg $DC = 21$ to find the height $BD$: $BD^2 + 21^2 = 29^2$, so $BD = \\sqrt{29^2 - 21^2}$ (tip: factor $29^2 - 21^2 = (29 - 21)(29 + 21)$).",
  "Use $\\text{Area} = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$ with base $AC = 42$ and the height $BD$ you just found."
 ],
 "remember": "Isosceles: draw the height, halve the base, use Pythagoras."
},
{
 "n": 7,
 "topic": "Counting & Probability",
 "q": "Each of two boxes contains three chips numbered 1, 2, 3. A chip is drawn randomly from each box and the numbers on the two chips are multiplied. What is the probability that their product is even?",
 "options": [
  "1/9",
  "2/9",
  "4/9",
  "1/2",
  "5/9"
 ],
 "answer": "E",
 "solution": "The only way the product of the two values could be odd is if an odd number is drawn from each box. The probability that this occurs is (2/3) * (2/3) = 4/9. So the probability that the product is even is 1 - 4/9 = 5/9.",
 "idea": "When is a product odd?",
 "hints": [
  "Is it easier to count the even or the odd products?",
  "A product is odd only if both numbers are odd. Find that chance first.",
  "In each box, how many of the three chips are odd? Multiply the two chances, then subtract from 1."
 ],
 "steps": [
  "A product of two whole numbers is even whenever at least one factor is even, so look at the opposite event instead: the product is **odd** only when *both* drawn chips are odd.",
  "In each box of $\\{1, 2, 3\\}$, there are $2$ odd chips ($1$ and $3$) out of $3$, so the probability of drawing an odd chip from one box is $\\frac{2}{3}$. Multiply $\\frac{2}{3} \\times \\frac{2}{3}$ to find the probability that both chips are odd (an odd product).",
  "Subtract the probability of an odd product from $1$ using $1 - P(\\text{odd product})$ to get the probability that the product is even."
 ],
 "remember": "For \"even product\" count the odd ones and subtract."
},
{
 "n": 8,
 "topic": "Geometry & Spatial",
 "q": "What is the smallest whole number larger than the perimeter of any triangle with a side of length 5 and a side of length 19?",
 "options": [
  "24",
  "29",
  "43",
  "48",
  "57"
 ],
 "answer": "D",
 "solution": "Let t be the length of the third side of the triangle. By the Triangle Inequality, t < 5 + 19 = 24. So the perimeter 5 + 19 + t < 5 + 19 + (5 + 19) = 48.",
 "idea": "How long can the third side be?",
 "hints": [
  "If two sides are 5 and 19, can the third side be 30?",
  "The third side must be shorter than the other two together. So what limit does the perimeter have?",
  "The third side is less than $5 + 19$. Now add all three sides with this limit."
 ],
 "steps": [
  "Let $t$ be the length of the third side. By the Triangle Inequality, the sum of two sides must be strictly greater than the third side, so $t < 5 + 19 = 24$.",
  "Write the perimeter of the triangle as $P = 5 + 19 + t = 24 + t$. Because $t$ must be strictly less than $24$ (though it can be arbitrarily close to $24$), substitute the upper bound $t < 24$ into the perimeter expression.",
  "Compute $24 + 24$, which is the exact upper limit that every possible perimeter stays strictly below, giving the smallest whole number larger than any such perimeter."
 ],
 "remember": "In a triangle, each side is shorter than the sum of the other two."
},
{
 "n": 9,
 "topic": "Algebra & Word Problems",
 "q": "On her first day of work, Janabel sold one widget. On day two, she sold three widgets. On day three, she sold five widgets, and on each succeeding day, she sold two more widgets than she had sold on the previous day. How many widgets in total had Janabel sold after working 20 days?",
 "options": [
  "39",
  "40",
  "210",
  "400",
  "401"
 ],
 "answer": "D",
 "solution": "The sum of the first 20 odd numbers is equal to 20^2 = 400.",
 "idea": "Look at the running total",
 "hints": [
  "How many has she sold after 1 day, after 2 days, after 3 days?",
  "Write the totals in a row. Do you know these numbers?",
  "$1,\\ 1+3,\\ 1+3+5, \\ldots$ What do they have to do with the number of the day?"
 ],
 "steps": [
  "List the first few running totals of widgets sold: Day $1$: $1 = 1^2$; Days $1\\text{–}2$: $1 + 3 = 4 = 2^2$; Days $1\\text{–}3$: $1 + 3 + 5 = 9 = 3^2$; Days $1\\text{–}4$: $1 + 3 + 5 + 7 = 16 = 4^2$.",
  "Notice the pattern: the sum of the first $n$ consecutive odd integers starting from $1$ is always $n^2$. (Alternatively, pair Day $1$'s $1$ with Day $20$'s $2(20) - 1 = 39$ to form $10$ pairs summing to $40$ each.)",
  "Evaluate $n^2$ for $n = 20$ days (or multiply $10 \\times 40$) to find the total number of widgets sold."
 ],
 "remember": "The first $n$ odd numbers add up to $n \\times n$."
},
{
 "n": 10,
 "topic": "Algebra & Word Problems",
 "q": "How many integers between 1000 and 9999 have four distinct digits?",
 "options": [
  "3024",
  "4536",
  "5040",
  "6480",
  "6561"
 ],
 "answer": "B",
 "solution": "The thousands position can be filled by 9 digits (1-9). The hundreds position by 9 remaining digits (including 0), tens position by 8, and ones position by 7. Total integers = 9 * 9 * 8 * 7 = 4536.",
 "idea": "Choices for each place",
 "hints": [
  "Which digit can't be at the front?",
  "Fill the places from left to right. After each digit, there is one choice fewer.",
  "First place: not 0. Second place: 0 is allowed now, but not the digit you used. Go on."
 ],
 "steps": [
  "A $4$-digit integer between $1000$ and $9999$ has four places: thousands, hundreds, tens, and ones. Start with the thousands place: it cannot be $0$, so there are $9$ choices ($1$ through $9$).",
  "Move left to right using distinct digits from $\\{0, 1, \\dots, 9\\}$: for the hundreds place, $0$ is now allowed and $1$ digit is already used, leaving $10 - 1 = 9$ choices; for the tens place, $2$ digits are used, leaving $8$ choices; for the ones place, $3$ digits are used, leaving $7$ choices.",
  "Multiply the number of choices for all four positions together: $9 \\times 9 \\times 8 \\times 7$."
 ],
 "remember": "Begin with the place that has a rule. Count the choices left for each place, then multiply."
},
{
 "n": 11,
 "topic": "Counting & Probability",
 "q": "In the small country of Mathland, all automobile license plates have four symbols. The first must be a vowel (A, E, I, O, or U), the second and third must be two different letters among the 21 non-vowels, and the fourth must be a digit (0 through 9). If the symbols are chosen at random subject to these conditions, what is the probability that the plate will read 'AMC8'?",
 "options": [
  "1/22050",
  "1/21000",
  "1/10500",
  "1/2100",
  "1/1050"
 ],
 "answer": "B",
 "solution": "Total possible plates = 5 (vowels) * 21 (first consonant) * 20 (second consonant) * 10 (digits) = 21,000. Only one plate reads 'AMC8', so the probability is 1/21,000.",
 "idea": "Count all the plates",
 "hints": [
  "How many plates are there in all? How many read AMC8?",
  "Count the choices for each of the four places and multiply.",
  "Vowels: how many? First consonant: 21. How many for the second one, if it must be different? Digits: how many?"
 ],
 "steps": [
  "Count the choices for each of the four symbols on a valid plate: $5$ choices for the first symbol (vowel), $21$ choices for the second symbol (non-vowel), $20$ choices for the third symbol (a *different* non-vowel), and $10$ choices for the fourth symbol (digit $0\\text{–}9$).",
  "Multiply the choices for the four positions ($5 \\times 21 \\times 20 \\times 10$) to find the total number of possible plates. Verify that `'AMC8'` is a valid plate (`A` is a vowel, `M` and `C` are two distinct non-vowels, `8` is a digit), so it counts as $1$ favorable outcome.",
  "Compute $5 \\times 21 \\times 20 \\times 10$ to get the denominator and form the probability fraction $\\frac{1}{\\text{total valid plates}}$."
 ],
 "remember": "Chance of one special result = 1 ÷ number of all results."
},
{
 "n": 12,
 "topic": "Geometry & Spatial",
 "q": "How many pairs of parallel edges does a cube have?",
 "options": [
  "6",
  "12",
  "18",
  "24",
  "36"
 ],
 "answer": "C",
 "solution": "Each of the 12 edges of a cube is parallel to 3 other edges, giving 36 pairs. Dividing by 2 because each pair is counted twice, we get 18 pairs of parallel edges.",
 "idea": "Three directions",
 "hints": [
  "In how many directions do the edges of a cube go?",
  "Edges in the same direction are parallel. Look at one direction and count pairs.",
  "How many edges stand upright? How many pairs can you make from 4? Multiply by the number of directions."
 ],
 "image": "amc8-2015/q12.png",
 "imageWidth": 300,
 "steps": [
  "Group the $12$ edges of a cube by direction: there are $3$ directions (vertical, left-to-right, and front-to-back), with $4$ parallel edges in each group.",
  "Two edges are parallel only if they lie in the same group of $4$. Within a single group of $4$ parallel edges, count how many pairs of edges you can form: $\\frac{4 \\times 3}{2} = 6$ pairs.",
  "Multiply the $6$ pairs in one direction by the $3$ different edge directions on the cube."
 ],
 "remember": "Sort into groups first, then count pairs in each group."
},
{
 "n": 13,
 "topic": "Algebra & Word Problems",
 "q": "How many subsets of two elements can be removed from the set {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11} so that the mean (average) of the nine remaining numbers is 6?",
 "options": [
  "1",
  "2",
  "3",
  "5",
  "6"
 ],
 "answer": "D",
 "solution": "Sum of remaining 9 numbers must be 9 * 6 = 54. Original sum is 66, so the sum of the two removed numbers must be 66 - 54 = 12. The pairs summing to 12 are: {1,11}, {2,10}, {3,9}, {4,8}, and {5,7} (total 5 subsets).",
 "idea": "What do the two have to add up to?",
 "hints": [
  "What is the total of all 11 numbers? What must be left?",
  "Nine numbers with mean 6: what is their total? The rest is what you take away.",
  "Subtract the two totals. Now list the pairs with that sum. May a number be used twice?"
 ],
 "steps": [
  "Find the sum of all $11$ numbers in $\\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11\\}$ using $\\frac{11 \\times (1 + 11)}{2} = 66$.",
  "If the $9$ remaining numbers have a mean of $6$, their sum must be $9 \\times 6 = 54$. Subtract $54$ from the original sum $66$ to find the required sum of the two removed numbers ($66 - 54 = 12$).",
  "List and count all distinct pairs $\\{a, b\\}$ of two different numbers from $\\{1, 2, \\dots, 11\\}$ that satisfy $a + b = 12$ (remembering $\\{6, 6\\}$ is not allowed)."
 ],
 "remember": "Turn a mean into a total, then list pairs in order."
},
{
 "n": 14,
 "topic": "Number Theory & Arithmetic",
 "q": "Which of the following integers cannot be written as the sum of four consecutive odd integers?",
 "options": [
  "16",
  "40",
  "72",
  "100",
  "200"
 ],
 "answer": "D",
 "solution": "The sum of 4 consecutive odd integers is always a multiple of 8: (2n-3) + (2n-1) + (2n+1) + (2n+3) = 8n. Among the choices, only 100 is not divisible by 8.",
 "idea": "Try some sums",
 "hints": [
  "Add $1 + 3 + 5 + 7$. Then add $3 + 5 + 7 + 9$. By how much did it change?",
  "Every step makes the sum bigger by the same amount. Which times table are the sums in?",
  "Find the number that divides all these sums. Then test the choices."
 ],
 "steps": [
  "Write any four consecutive odd integers symmetrically around an even integer $2n$ as $(2n - 3)$, $(2n - 1)$, $(2n + 1)$, and $(2n + 3)$ (for example, $1 + 3 + 5 + 7 = 16$).",
  "Add the four expressions together: $(2n - 3) + (2n - 1) + (2n + 1) + (2n + 3) = 8n$. Since $n$ is an integer, the sum of any four consecutive odd integers must always be divisible by $8$.",
  "Test each of the five options ($16, 40, 72, 100, 200$) by dividing by $8$ to find the single number that is not a multiple of $8$."
 ],
 "remember": "Try the first few cases, find the pattern, then test."
},
{
 "n": 15,
 "topic": "Algebra & Word Problems",
 "q": "At Euler Middle School, 198 students voted on two issues in a school referendum with the following results: 149 voted in favor of the first issue and 119 voted in favor of the second issue. If there were exactly 29 students who voted against both issues, how many students voted in favor of both issues?",
 "options": [
  "49",
  "70",
  "79",
  "99",
  "149"
 ],
 "answer": "D",
 "solution": "Total students voting or against both = 198 - 29 = 169 students voted for at least one issue. By Principle of Inclusion-Exclusion: 149 + 119 - both = 169 => both = 268 - 169 = 99.",
 "idea": "Take away the \"no\" voters",
 "hints": [
  "Who voted for at least one of the two?",
  "Add both yes-groups. Those who are in both are counted twice.",
  "How many said yes to something? By how much is $149 + 119$ more than that?"
 ],
 "steps": [
  "Subtract the $29$ students who voted against both issues from the $198$ total students: $198 - 29 = 169$ students voted in favor of at least one issue.",
  "Add the two individual counts: $149 + 119 = 268$. Since students who voted in favor of *both* issues are counted twice in $268$, apply Inclusion-Exclusion: $149 + 119 - (\\text{both}) = 169$.",
  "Subtract $169$ from $268$ ($268 - 169$) to find the number of students who voted in favor of both issues."
 ],
 "remember": "First remove those in no group. Then sum − total = in both."
},
{
 "n": 16,
 "topic": "Algebra & Word Problems",
 "q": "In a middle-school mentoring program, a number of the sixth graders are paired with a ninth-grade student as a buddy. No ninth grader is assigned more than one sixth-grade buddy. If 2/5 of all the ninth graders are paired with 2/6 of all the sixth graders... What fraction of the total number of sixth and ninth graders have a buddy?",
 "options": [
  "2/15",
  "4/11",
  "1/3",
  "3/8",
  "11/15"
 ],
 "answer": "B",
 "solution": "Let n students be paired. Total sixth graders = (5/2)n, total ninth graders = 3n. Total students = 11/2 n. Paired students = 2n. Ratio = 2n / (11/2 n) = 4/11.",
 "idea": "Same number in every pair",
 "hints": [
  "One 9th grader with one 6th grader: what is equal in number?",
  "Two fifths of one group equal two sixths of the other. Choose easy numbers.",
  "Say 2 of 5 ninth graders have a buddy. How many sixth graders have one then, and out of how many? Now count all."
 ],
 "steps": [
  "Because each ninth grader is paired with at most one sixth grader, the number of paired ninth graders equals the number of paired sixth graders. Since $\\frac{2}{5}$ and $\\frac{2}{6}$ already share the numerator $2$, let $2k$ be the number of buddy pairs (so $2k$ ninth graders and $2k$ sixth graders have a buddy).",
  "If $2k$ equals $\\frac{2}{5}$ of all ninth graders, then there are $5k$ ninth graders in total. Similarly, if $2k$ equals $\\frac{2}{6}$ of all sixth graders, then there are $6k$ sixth graders in total.",
  "Form the fraction $\\frac{\\text{total paired students}}{\\text{total students}} = \\frac{2k + 2k}{5k + 6k}$, add the like terms in the numerator and denominator, and cancel $k$."
 ],
 "remember": "If the parts are equal, choose them equal and build the wholes from them."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "Jeremy's father drives him to school in rush hour traffic in 20 minutes. One day there is no traffic, so his father can drive him 18 miles per hour faster and gets him to school in 12 minutes. How far in miles is it to school?",
 "options": [
  "4",
  "6",
  "8",
  "9",
  "12"
 ],
 "answer": "D",
 "solution": "New time is 12/20 = 3/5 of original time, so speed is 5/3 of original. The increase of 18 mph equals 2/3 of original speed, meaning original speed is 27 mph. Distance = 27 * (20/60) = 9 miles.",
 "idea": "Shorter time, higher speed",
 "hints": [
  "The way is the same. How do the times compare? How do the speeds compare then?",
  "Times are 20 and 12. Simplify the ratio. The speeds have the opposite ratio.",
  "If the speeds are 3 parts and 5 parts, the difference is 2 parts, and that is 18. How far does he go in 12 minutes?"
 ],
 "steps": [
  "Compare the two travel times for the same distance: $12\\text{ minutes}$ compared to $20\\text{ minutes}$ is the fraction $\\frac{12}{20} = \\frac{3}{5}$ of the rush-hour time.",
  "Since $\\text{Distance} = \\text{Speed} \\times \\text{Time}$ stays constant, taking $\\frac{3}{5}$ of the time means the faster speed is $\\frac{5}{3}$ of the rush-hour speed $v$. Thus the $18\\text{ mph}$ increase equals $\\left(\\frac{5}{3} - 1\\right)v = \\frac{2}{3}v$. Solve $\\frac{2}{3}v = 18$ to get the rush-hour speed $v$.",
  "Convert the rush-hour time of $20\\text{ minutes}$ to $\\frac{20}{60} = \\frac{1}{3}\\text{ hour}$, and multiply your rush-hour speed $v$ by $\\frac{1}{3}$ to find the distance in miles."
 ],
 "remember": "Same distance: the ratio of the speeds is the opposite of the ratio of the times."
},
{
 "n": 18,
 "topic": "Algebra & Word Problems",
 "q": "An arithmetic sequence is a sequence in which each term after the first is obtained by adding a constant to the previous term. Each row and each column in this 5 x 5 array is an arithmetic sequence with five terms. What is the value of X in the center?",
 "options": [
  "21",
  "31",
  "36",
  "40",
  "42"
 ],
 "answer": "B",
 "solution": "The center entry of a 5x5 arithmetic array is the average of opposite corners or midpoints. X is the average of 13 and 49 (or 9 and 53), which equals 31.",
 "idea": "The middle is the average",
 "hints": [
  "Five numbers with equal steps. How do you find the middle from the two ends?",
  "The middle is halfway between the ends. Use it for the top row and the bottom row.",
  "Find the middle of the top row and of the bottom row. Now look at the middle column."
 ],
 "image": "amc8-2015/q18.png",
 "imageWidth": 300,
 "steps": [
  "Recall that in any $5$-term arithmetic sequence $a_1, a_2, a_3, a_4, a_5$, the middle ($3$rd) term is the average of the $1$st and $5$th terms: $a_3 = \\frac{a_1 + a_5}{2}$. Use the given corner numbers in the top row and bottom row of your $5 \\times 5$ grid to compute the middle entry of the top row (row $1$, column $3$) and the middle entry of the bottom row (row $5$, column $3$).",
  "Notice that column $3$ is also a $5$-term arithmetic sequence running vertically from the middle of the top row to the middle of the bottom row, and $X$ is its middle ($3$rd) term.",
  "Average the middle entry of the top row and the middle entry of the bottom row using $\\frac{\\text{top middle} + \\text{bottom middle}}{2}$ to find $X$."
 ],
 "remember": "In equal steps, the middle number is halfway between the ends."
},
{
 "n": 19,
 "topic": "Geometry & Spatial",
 "q": "A triangle with vertices at A=(1,3), B=(5,1), and C=(4,4) is plotted on a 6x5 grid. What fraction of the grid is covered by the triangle?",
 "options": [
  "1/6",
  "1/5",
  "1/4",
  "1/3",
  "1/2"
 ],
 "answer": "A",
 "solution": "Using a bounding 4x3 rectangle (area 12) and subtracting surrounding right triangles, the area of triangle ABC is 5. Total grid area is 6 x 5 = 30. Fraction = 5/30 = 1/6.",
 "idea": "Box it in",
 "hints": [
  "The triangle is slanted. What easy shape can you draw around it?",
  "Draw a rectangle around it and take away the corner triangles.",
  "How big is the rectangle from the lowest to the highest point? Find the three corner triangles. Then compare with $6 \\times 5$."
 ],
 "image": "amc8-2015/q19.png",
 "imageWidth": 300,
 "steps": [
  "Enclose $\\triangle ABC$ inside the smallest grid-aligned rectangle: $x$ runs from $1$ to $5$ (width $4$) and $y$ runs from $1$ to $4$ (height $3$), giving a bounding rectangle area of $4 \\times 3 = 12$.",
  "Compute the areas of the three right triangles inside the rectangle outside $\\triangle ABC$: bottom-left (legs $4$ and $2$) has area $\\frac{1}{2}(4)(2) = 4$; top-left (legs $3$ and $1$) has area $\\frac{1}{2}(3)(1) = 1.5$; right (legs $1$ and $3$) has area $\\frac{1}{2}(1)(3) = 1.5$. Subtract these three areas from $12$ to get the area of $\\triangle ABC$.",
  "Divide the area of $\\triangle ABC$ by the total area of the $6 \\times 5$ grid ($6 \\times 5 = 30$) and simplify the fraction."
 ],
 "remember": "Slanted triangle on a grid: box minus corners."
},
{
 "n": 20,
 "topic": "Algebra & Word Problems",
 "q": "Ralph went to the store and bought 12 pairs of socks for a total of \\$24. Some cost \\$1, some cost \\$3, and some cost \\$4 a pair. If he bought at least one pair of each type, how many pairs of \\$1 socks did Ralph buy?",
 "options": [
  "4",
  "5",
  "6",
  "7",
  "8"
 ],
 "answer": "D",
 "solution": "Let a, b, c be pairs of \\$1, \\$3, \\$4 socks. a + b + c = 12 and a + 3b + 4c = 24. Subtracting gives 2b + 3c = 12. Since b, c >= 1, the solution is b=3, c=2, and a=7.",
 "idea": "Pretend all cost \\$1",
 "hints": [
  "If all 12 pairs cost \\$1, how much would he pay?",
  "He paid more. Where does the extra money come from?",
  "A \\$3 pair adds 2 dollars and a \\$4 pair adds 3. Make the extra money from twos and threes, with at least one of each."
 ],
 "steps": [
  "Let $a, b, c$ be the numbers of $\\$1, \\$3,$ and $\\$4$ sock pairs. Write the two equations:\n  $$a + b + c = 12 \\quad\\text{and}\\quad 1a + 3b + 4c = 24$$",
  "Subtract the first equation from the second to eliminate $a$: $(a + 3b + 4c) - (a + b + c) = 24 - 12$, giving $2b + 3c = 12$. Since $b \\ge 1$ and $c \\ge 1$ are positive integers and $2b$ and $12$ are even, $3c$ must be even, so test even integers $c = 2, 4, \\dots$ to find the unique positive solution for $(b, c)$.",
  "Substitute your values of $b$ and $c$ into $a + b + c = 12$ and calculate $a = 12 - b - c$."
 ],
 "remember": "Take the cheapest for all, then explain the extra."
},
{
 "n": 21,
 "topic": "Geometry & Spatial",
 "q": "In the given figure hexagon ABCDEF is equiangular, ABJI and FEHG are squares with areas 18 and 32 respectively, triangle JBK is equilateral and FE=BC. What is the area of triangle KBC?",
 "options": [
  "6*sqrt(2)",
  "9",
  "12",
  "9*sqrt(2)",
  "32"
 ],
 "answer": "C",
 "solution": "KB = sqrt(18) = 3*sqrt(2) and BC = sqrt(32) = 4*sqrt(2). Angle KBC = 90 degrees. Area = (1/2) * 3*sqrt(2) * 4*sqrt(2) = 12.",
 "idea": "Angles around one point",
 "hints": [
  "Which angles meet at B?",
  "All the angles around B make $360^\\circ$. Three of them are known shapes: hexagon, square, equilateral triangle.",
  "Find the angle KBC. Then find the lengths KB and BC from the two squares."
 ],
 "image": "amc8-2015/q21.png",
 "imageWidth": 300,
 "steps": [
  "Find the side lengths from the square areas: $KB = JB = AB = \\sqrt{18}$ (since $\\triangle JBK$ is equilateral on side $JB$ of square $ABJI$), and $BC = FE = \\sqrt{32}$ (from square $FEHG$).",
  "Find $\\angle KBC$ using the $360^\\circ$ around vertex $B$: each interior angle of equiangular hexagon $ABCDEF$ is $\\frac{(6 - 2) \\times 180^\\circ}{6} = 120^\\circ$ ($\\angle ABC = 120^\\circ$), square $ABJI$ gives $\\angle JBA = 90^\\circ$, and equilateral $\\triangle JBK$ gives $\\angle JBK = 60^\\circ$. Subtract $120^\\circ + 90^\\circ + 60^\\circ = 270^\\circ$ from $360^\\circ$ to see that $\\angle KBC = 90^\\circ$.",
  "Calculate the right triangle's area $\\frac{1}{2} \\times KB \\times BC = \\frac{1}{2} \\times \\sqrt{18} \\times \\sqrt{32}$ (tip: simplify $\\sqrt{18 \\times 32} = \\sqrt{(9 \\times 2) \\times (16 \\times 2)} = 3 \\times 4 \\times 2$, then multiply by $\\frac{1}{2}$)."
 ],
 "remember": "Around a point the angles add to $360^\\circ$. A side of a square is the root of its area."
},
{
 "n": 22,
 "topic": "Algebra & Word Problems",
 "q": "On June 1, a group of students is standing in rows with 15 students in each row. On June 2, all in one long row. On June 3, one student in each row, etc. This continues through June 12, but on June 13 they cannot find a new way of organizing. What is the smallest possible number of students?",
 "options": [
  "21",
  "30",
  "60",
  "90",
  "1080"
 ],
 "answer": "C",
 "solution": "The number of students must have exactly 12 divisors (since it can be arranged 12 different ways up to June 12, but fails on June 13 meaning it has only 12 divisors). The smallest number with 12 divisors is 60.",
 "idea": "Count the divisors",
 "hints": [
  "Each day has a different row length. What does the row length have to do with the total?",
  "The row lengths are the numbers that divide the total. Count them for a candidate.",
  "There are 12 different days. So the total has 12 divisors, and 15 is one of them. Test the choices from the smallest."
 ],
 "steps": [
  "Each valid row arrangement corresponds to a divisor of the number of students $N$. Succeeding for $12$ days (June 1–12) and failing on June 13 means $N$ has *exactly* $12$ positive divisors, and June 1 tells us $N$ is a multiple of $15 = 3 \\times 5$.",
  "For a prime factorization $N = p_1^{e_1} p_2^{e_2} \\cdots$, the number of divisors is $(e_1 + 1)(e_2 + 1)\\cdots = 12$. Factor $12$ into integers $\\ge 2$ (such as $12$, $6 \\times 2$, $4 \\times 3$, or $3 \\times 2 \\times 2$) to get the possible exponent sets, keeping in mind $N$ must include primes $3$ and $5$ (and can also use the smallest prime $2$).",
  "Test the smallest exponent combinations on primes $2, 3,$ and $5$—for instance, exponents $(2, 1, 1)$ versus $(3, 2)$ or $(5, 1)$ on pairs/triples of primes containing $3$ and $5$—and compute the smallest product that has $12$ divisors."
 ],
 "remember": "Ways to make equal rows = number of divisors. List them in pairs."
},
{
 "n": 23,
 "topic": "Number Theory & Arithmetic",
 "q": "Tom has twelve slips of paper which he wants to put into five cups labeled A, B, C, D, E. The sums must be consecutive integers. Numbers are 2, 2, 2, 2.5, 2.5, 3, 3, 3, 3, 3.5, 4, 4.5. If 2 goes to E and 3 goes to B, what cup must 3.5 go to?",
 "options": ["Cup A", "Cup B", "Cup C", "Cup D", "Cup E"],
 "answer": "D",
 "solution": "Total sum is 35, so cup sums are 5, 6, 7, 8, 9. Testing constraints, 3.5 must go into Cup D.",
 "idea": "Find the five sums",
 "hints": [
  "What do all the numbers add up to?",
  "Five sums in a row have their middle one as average. Find what each cup needs.",
  "Try 3.5 in each cup. What is still missing there? Can you make it from the other slips? Numbers with .5 are the difficulty."
 ],
 "steps": [
  "Add all twelve slip numbers: $2+2+2+2.5+2.5+3+3+3+3+3.5+4+4.5 = 35$. Since the $5$ cup sums are consecutive integers, their middle sum is $35 \\div 5 = 7$, so cups $A, B, C, D, E$ have target sums $5, 6, 7, 8,$ and $9$ in order.",
  "Suppose $3.5$ goes into each cup and calculate the remaining sum still needed (remembering $B$ already has $3$, $E$ already has $2$, and every unused slip is at least $2$):\n  - Cup $A$ ($5$): needs $5 - 3.5 = 1.5$.\n  - Cup $B$ ($6$, already has $3$): $3 + 3.5 = 6.5$.\n  - Cup $C$ ($7$): needs $7 - 3.5 = 3.5$.\n  - Cup $D$ ($8$): needs $8 - 3.5 = 4.5$.\n  - Cup $E$ ($9$, already has $2$): needs $9 - 2 - 3.5 = 3.5$.",
  "Rule out every cup whose remaining needed sum cannot be built from the remaining slips (there is no $1.5$, no second $3.5$, and any $2$ or more slips sum to at least $2 + 2 = 4$) to find the only cup that can hold $3.5$."
 ],
 "remember": "Find the target of each place first, then test the difficult piece everywhere."
},
{
 "n": 24,
 "topic": "Algebra & Word Problems",
 "q": "A baseball league consists of two four-team divisions. Each team plays every other team in its division N games, and every team in the other division M games (N > 2M, M > 4). Each team plays a 76-game schedule. How many games does a team play within its division?",
 "options": [
  "36",
  "48",
  "54",
  "60",
  "72"
 ],
 "answer": "B",
 "solution": "Total games = 3N + 4M = 76. Testing constraints with M > 4 and N > 2M yields N = 16, M = 7. Games within division = 3 * 16 = 48.",
 "idea": "How many opponents?",
 "hints": [
  "How many teams are in its own division, not counting itself? How many in the other?",
  "Write the 76 games as: 3 times N and 4 times M.",
  "$3N = 76 - 4M$. Try $M = 5, 6, 7, \\ldots$ When is the right side a multiple of 3? Check that N is more than twice M."
 ],
 "steps": [
  "Count one team's opponents: $4 - 1 = 3$ other teams in its own division ($N$ games each) and $4$ teams in the other division ($M$ games each), giving $3N + 4M = 76$.",
  "Rewrite the equation as $3N = 76 - 4M = 4(19 - M)$, which shows $N$ must be a multiple of $4$ and $19 - M$ must be a multiple of $3$. Also use $N > 2M$ in $3N + 4M = 76$ to get $3(2M) + 4M < 76$, or $10M < 76$, narrowing $M > 4$ down to $M \\in \\{5, 6, 7\\}$.",
  "Check $M = 5, 6, 7$ in $3N = 76 - 4M$ to find the integer pair $(M, N)$ that satisfies $N > 2M$, and then multiply $3 \\times N$ to get the number of games played within the division."
 ],
 "remember": "Few unknowns and whole numbers: try the values in order and check every condition."
},
{
 "n": 25,
 "topic": "Geometry & Spatial",
 "q": "One-inch squares are cut from the corners of a 5-inch square. What is the area in square inches of the largest square that can be fitted into the remaining space?",
 "options": [
  "9",
  "12 1/2",
  "15",
  "15 1/2",
  "17"
 ],
 "answer": "C",
 "solution": "Using similar triangles and Pythagorean relations in the corners, the side length squared (area) of the largest inscribed square is 15.",
 "idea": "Turn the square",
 "hints": [
  "If the square stands straight, how big can it be? Is there a better way?",
  "Turn it, so that it touches the inner corners of the cut-out pieces.",
  "Cut the turned square into the middle $3 \\times 3$ square and four triangles on its sides. How long is the base of each triangle, and how high is it?"
 ],
 "image": "amc8-2015/q25.png",
 "imageWidth": 300,
 "steps": [
  "An upright square only fits with side $5 - 1 - 1 = 3$ (area $9$). To fit a larger square, tilt it so its $4$ vertices touch the $4$ outer edges of the $5\\text{-inch}$ square, leaving $4$ congruent corner right triangles with legs $a$ and $b$ such that $a + b = 5$ (and each hypotenuse equals the tilted square's side).",
  "Inside one corner right triangle (legs $a$ and $b$), the $1 \\times 1$ corner cutout touches the hypotenuse at its inner corner, creating two smaller similar right triangles beside it: one with legs $a - 1$ and $1$, and one with legs $1$ and $b - 1$. Set up the similarity proportion $\\frac{a - 1}{1} = \\frac{1}{b - 1}$, cross-multiply to get $(a - 1)(b - 1) = 1$, and expand $ab - (a + b) + 1 = 1$ to find $ab = a + b = 5$.",
  "Subtract the total area of the $4$ corner right triangles ($4 \\times \\frac{1}{2}ab$) from the $5 \\times 5 = 25$ outer square (or compute $a^2 + b^2 = (a + b)^2 - 2ab$) to find the area of the largest inscribed square."
 ],
 "remember": "A tilted square can be larger than a straight one. Cut it into easy pieces."
}
]);
