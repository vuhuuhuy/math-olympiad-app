addPaper("sasmo7-2020", [
{
 "n": 1,
 "topic": "Algebra & Word Problems",
 "q": "Find the value of $2020 \\times 2020 - 2019 \\times 2021$.",
 "options": [
  "0",
  "-1",
  "1",
  "2",
  "None of the above"
 ],
 "answer": "C",
 "solution": "Let $x = 2020$. Then $x^2 - (x-1)(x+1) = x^2 - (x^2 - 1) = 1$.",
 "idea": "Try small numbers",
 "hints": [
  "Compare $5 \\times 5$ with $4 \\times 6$.",
  "Try another small example. Is the difference the same?",
  "Does the size of the middle number matter?"
 ],
 "steps": [
  "Notice that $2019$ and $2021$ are both $1$ away from $2020$. Let $x = 2020$, so we can rewrite $2019$ as $(x - 1)$ and $2021$ as $(x + 1)$.",
  "Substitute these into the expression to get $x^2 - (x - 1)(x + 1)$. Use the difference of squares identity $(x - 1)(x + 1) = x^2 - 1^2$ to expand the second part.",
  "Subtract $(x^2 - 1^2)$ from $x^2$, paying close attention to distributing the minus sign to both terms inside the parentheses, to find the constant value left over."
 ],
 "remember": "$n \\times n$ is always 1 more than $(n-1)(n+1)$."
},
{
 "n": 2,
 "topic": "Algebra & Word Problems",
 "q": "3 apples and 4 oranges cost \\$10.90, while 5 apples and 7 oranges cost \\$18.90. How much do 9 apples and 13 oranges cost?",
 "options": [
  "\\$20.60",
  "\\$33.10",
  "\\$34.20",
  "\\$34.90",
  "None of the above"
 ],
 "answer": "D",
 "solution": "Let $A$ and $O$ be the costs. Subtracting the two totals gives $2A+3O = 8.00$. Then $9A+13O = (5A+7O) + 2(2A+3O) = 18.90 + 2(8.00) = \\$34.90$.",
 "idea": "Compare the two baskets",
 "hints": [
  "What is different between the two baskets?",
  "Subtract the first from the second. You get a small basket with its price.",
  "How many small baskets must you add to the second one to get 9 apples and 13 oranges?"
 ],
 "steps": [
  "Let $A$ be the cost of one apple and $O$ be the cost of one orange, giving $3A + 4O = \\$10.90$ and $5A + 7O = \\$18.90$. Subtract the first bundle from the second bundle: $(5A + 7O) - (3A + 4O)$ and $\\$18.90 - \\$10.90 = \\$8.00$.",
  "This gives you the cost of a smaller helper bundle: $2A + 3O = \\$8.00$. Notice that the target $9A + 13O$ can be built by adding multiples of $(2A + 3O)$ to $(5A + 7O)$: specifically, $9A + 13O = (5A + 7O) + 2(2A + 3O)$.",
  "Multiply the helper bundle cost ($\\$8.00$) by $2$ and add it to $\\$18.90$ to get the total cost of $9$ apples and $13$ oranges."
 ],
 "remember": "You don't always need single prices. Combine the baskets."
},
{
 "n": 3,
 "topic": "Geometry & Spatial",
 "q": "In the diagram, $d_1 \\parallel d_2$ and $a + b + c + d = 460^\\circ$. What is angle $e$ in degrees?",
 "options": [
  "100°",
  "80°",
  "70°",
  "60°",
  "None of the above"
 ],
 "answer": "A",
 "solution": "Since $d_1 \\parallel d_2$, $a+d = 180^\\circ \\implies b+c = 280^\\circ$. In the triangle, $e + (180^\\circ-b) + (180^\\circ-c) = 180^\\circ \\implies e = 100^\\circ$.",
 "idea": "Parallel lines and a triangle",
 "hints": [
  "The slanted line crosses both parallel lines in the same way. What do $a$ and $d$ make together?",
  "Take that sum away from $460^\\circ$. What is left for $b$ and $c$?",
  "In the triangle with $e$, the other angles are $180^\\circ - b$ and $180^\\circ - c$. Now use the angle sum."
 ],
 "image": "sasmo7-2020/q3.png",
 "imageWidth": 300,
 "steps": [
  "A line crosses parallel lines at the same angles. The angle beside $a$ is as big as $d$, so $a + d = 180^\\circ$. Subtract this from the given total: $b + c = 460^\\circ - 180^\\circ = 280^\\circ$.",
  "Look at the triangle containing angle $e$. Its other two interior angles form straight lines with $b$ and $c$, so they measure $(180^\\circ - b)$ and $(180^\\circ - c)$.",
  "Set the sum of the three angles in the triangle equal to $180^\\circ$: $e + (180^\\circ - b) + (180^\\circ - c) = 180^\\circ$, substitute $b + c = 280^\\circ$, and solve for $e$."
 ],
 "remember": "A line crosses parallel lines at the same angles each time. Next to each other they make $180^\\circ$."
},
{
 "n": 4,
 "topic": "Algebra & Word Problems",
 "q": "Find the next term of the sequence: $1935, 1940, 1948, 1962, 1985, 2020, \\dots$",
 "options": [
  "2070",
  "2055",
  "2060",
  "2067",
  "None of the above"
 ],
 "answer": "A",
 "solution": "Differences are $5, 8, 14, 23, 35$ (second differences $3, 6, 9, 12, 15$). Next difference = $35 + 15 = 50$. Next term = $2020 + 50 = 2070$.",
 "idea": "Steps of the steps",
 "hints": [
  "What is added each time?",
  "The steps are 5, 8, 14, … Look at how they grow.",
  "Write the differences of the steps. Which times table is it? Go back up to the next number."
 ],
 "steps": [
  "Find the first differences between consecutive terms: $1940 - 1935 = 5$, $1948 - 1940 = 8$, $1962 - 1948 = 14$, $1985 - 1962 = 23$, and $2020 - 1985 = 35$.",
  "Look at the pattern in those first differences ($5, 8, 14, 23, 35$) by taking the second differences: $8 - 5 = 3$, $14 - 8 = 6$, $23 - 14 = 9$, and $35 - 23 = 12$. Notice they increase by $3$ each time, so the next second difference is $12 + 3 = 15$.",
  "Add $15$ to the last first difference ($35$) to find the next jump, and then add that jump to $2020$."
 ],
 "remember": "If the steps have no clear pattern, look at the steps of the steps."
},
{
 "n": 5,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the last digit of $2^{2020} \\times 3^{2022}$.",
 "options": [
  "6",
  "9",
  "3",
  "4",
  "None of the above"
 ],
 "answer": "D",
 "solution": "$2^{2020} \\times 3^{2022} = (2 \\times 3)^{2020} \\times 3^2 = 6^{2020} \\times 9$. $6 \\times 9 = 54$, so last digit is 4.",
 "idea": "Pair the 2 with the 3",
 "hints": [
  "Which last digits do powers of 6 have?",
  "Put each 2 together with a 3. How many threes are left over?",
  "You get many sixes and two extra threes. What is the last digit of the product?"
 ],
 "steps": [
  "Split $3^{2022}$ into $3^{2020} \\times 3^2$ so both bases share the exponent $2020$: $2^{2020} \\times 3^{2020} \\times 3^2$.",
  "Combine the matching powers using $a^n \\times b^n = (a \\times b)^n$ to get $(2 \\times 3)^{2020} \\times 3^2 = 6^{2020} \\times 9$. Recall that any positive power of $6$ ($6^1 = 6$, $6^2 = 36$, $6^3 = 216, \\dots$) always ends in $6$.",
  "Multiply the units digit of $6^{2020}$ (which is $6$) by $9$, and take the units digit of that product."
 ],
 "remember": "$2^n \\times 3^n = 6^n$, and powers of 6 always end in 6."
},
{
 "n": 6,
 "topic": "Geometry & Spatial",
 "q": "In rectangle ABCD, $BE = \\frac{1}{4}AE$ and $DF = \\frac{2}{3}AD$. What is the ratio of area ABCD to triangle FEC?",
 "options": [
  "30 : 13",
  "40 : 17",
  "48 : 23",
  "24 : 11",
  "None of the above"
 ],
 "answer": "A",
 "solution": "Set $AB = 5x$, $AD = 3y$. Area ABCD $= 15xy$. Area FEC $= 15xy - 5xy - 1.5xy - 2xy = 6.5xy$. Ratio $= 15 : 6.5 = 30 : 13$.",
 "idea": "Choose easy lengths",
 "hints": [
  "No lengths are given. Which numbers fit the fractions?",
  "Choose AB so that it has 5 equal parts, and AD with 3 parts. Subtract the corner triangles.",
  "AB = 5 and AD = 3. How long are AE, EB, DF and FA? Find the three outside triangles."
 ],
 "image": "sasmo7-2020/q6.png",
 "imageWidth": 300,
 "steps": [
  "Since $BE = \\frac{1}{4}AE$, side $AB$ is split in a $4:1$ ratio ($5$ equal parts), and since $DF = \\frac{2}{3}AD$, side $AD$ is split into $3$ equal parts. Set convenient lengths $AB = 5$ and $AD = 3$ (so $AE = 4, BE = 1, DF = 2, AF = 1$), giving rectangle $ABCD$ an area of $5 \\times 3 = 15$.",
  "Calculate the areas of the three right triangles outside $\\triangle FEC$: $\\text{Area}(\\triangle AEF) = \\frac{1}{2} \\times 4 \\times 1 = 2$, $\\text{Area}(\\triangle BEC) = \\frac{1}{2} \\times 1 \\times 3 = 1.5$, and $\\text{Area}(\\triangle CDF) = \\frac{1}{2} \\times 5 \\times 2 = 5$.",
  "Subtract the sum of those three triangles ($2 + 1.5 + 5$) from $15$ to find the area of $\\triangle FEC$, then write the ratio of $15$ to that area as two whole numbers in simplest form (multiply both terms by $2$ to clear the decimal)."
 ],
 "remember": "Only ratios given: choose whole lengths, then rectangle minus corners."
},
{
 "n": 7,
 "topic": "Number Theory & Arithmetic",
 "q": "The six-digit number $2X475Y$ is divisible by 36. How many possible values of $X$ are there?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "None of the above"
 ],
 "answer": "B",
 "solution": "Divisible by 4 $\\implies Y = 2$ or $6$. If $Y=2$, sum divisible by 9 gives $X=7$. If $Y=6$, sum gives $X=3$. (2 values).",
 "idea": "Split 36",
 "hints": [
  "Which two easy tests can you use for 36?",
  "Test 4 with the last two digits. Test 9 with the digit sum.",
  "5Y must be a multiple of 4: which Y? Then the sum of the digits must be a multiple of 9."
 ],
 "steps": [
  "Since $36 = 4 \\times 9$ and $\\gcd(4, 9) = 1$, the number $2X475Y$ must be divisible by both $4$ and $9$. For divisibility by $4$, the last two digits $5Y$ must be a multiple of $4$, which allows only $Y = 2$ (since $52 = 4 \\times 13$) or $Y = 6$ (since $56 = 4 \\times 14$).",
  "For divisibility by $9$, the digit sum $2 + X + 4 + 7 + 5 + Y = 18 + X + Y$ must be a multiple of $9$. Because $18$ is already divisible by $9$, $X + Y$ itself must be a multiple of $9$ (with $0 \\le X \\le 9$).",
  "Check each of the two valid values of $Y$ ($2$ and $6$) to find all single-digit values of $X$ that make $X + Y$ a multiple of $9$, then count how many possible values of $X$ exist."
 ],
 "remember": "Divisible by 36 = divisible by 4 and by 9."
},
{
 "n": 8,
 "topic": "Algebra & Word Problems",
 "q": "Four roses cost \\$7 and 3 lilies cost \\$8. Billy bought some roses and lilies for \\$86. Which option can be the number of roses he bought?",
 "options": [
  "16",
  "24",
  "44",
  "36",
  "None of the above"
 ],
 "answer": "E",
 "solution": "$7a + 8b = 86$ ($a$ packs of 4 roses). Solutions: $a=2 (8 \\text{ roses})$ or $a=10 (40 \\text{ roses})$. Neither is listed in A–D.",
 "idea": "Try the packs of lilies",
 "hints": [
  "He buys roses in fours for \\$7, lilies in threes for \\$8.",
  "Try 0, 1, 2, … packs of lilies. Is the rest a multiple of 7?",
  "You will find two solutions. How many **roses** are there in each? Compare with the choices."
 ],
 "steps": [
  "Let $a$ be the number of packs of $4$ roses and $b$ be the number of packs of $3$ lilies (where $a, b \\ge 0$ are integers). Set up the total cost equation: $7a + 8b = 86$.",
  "Rewrite this as $7a = 86 - 8b$. Test whole-number values of $b$ from $0$ to $10$ to see when $86 - 8b$ is divisible by $7$: you will find exactly two solutions, $(a, b) = (2, 9)$ and $(a, b) = (10, 2)$.",
  "Multiply each valid value of $a$ ($2$ and $10$) by $4$ (the number of roses per pack) to get the possible numbers of roses, and check whether either result appears in the given options."
 ],
 "remember": "Test one amount step by step. Look at what is asked: packs or flowers?"
},
{
 "n": 9,
 "topic": "Algebra & Word Problems",
 "q": "How many triples $(x, y, z)$ of positive integers satisfy $x+y+z=14$? (Order does not matter).",
 "options": [
  "12",
  "11",
  "14",
  "15",
  "None of the above"
 ],
 "answer": "E",
 "solution": "Listing unordered partitions of 14 into 3 positive integers yields exactly 16 triples.",
 "idea": "List in order",
 "hints": [
  "Order doesn't matter. How do you avoid counting twice?",
  "Write the smallest number first, then the middle one, then the largest.",
  "Smallest is 1: the others add up to 13. How many pairs? Then smallest 2, and so on. When do you stop?"
 ],
 "steps": [
  "Because order does not matter, require $1 \\le x \\le y \\le z$ so each triple is counted once. Since $3x \\le x + y + z = 14$, the smallest integer $x$ can only be $1, 2, 3,$ or $4$.",
  "Count the valid pairs $(y, z)$ with $x \\le y \\le z$ and $y + z = 14 - x$ for each case:\n  • $x = 1 \\implies y + z = 13$ with $1 \\le y \\le 6$ ($6$ triples)\n  • $x = 2 \\implies y + z = 12$ with $2 \\le y \\le 6$ ($5$ triples)\n  • $x = 3 \\implies y + z = 11$ with $3 \\le y \\le 5$ ($3$ triples)\n  • $x = 4 \\implies y + z = 10$ with $4 \\le y \\le 5$ ($2$ triples)",
  "Add the counts from all four cases ($6 + 5 + 3 + 2$) and match that total against the options."
 ],
 "remember": "Keep the numbers in rising order, then each group appears only once."
},
{
 "n": 10,
 "topic": "Algebra & Word Problems",
 "q": "What is the least number of weights required to weigh any integer mass from 1 to 35 grams on a balance scale (weights on one plate)?",
 "options": [
  "35",
  "10",
  "7",
  "6",
  "None of the above"
 ],
 "answer": "D",
 "solution": "Using binary power representation: $18\\text{g}, 9\\text{g}, 4\\text{g}, 2\\text{g}, 1\\text{g}, 1\\text{g}$ (6 weights).",
 "idea": "How much can a few weights do?",
 "hints": [
  "With one weight you can weigh 1 amount. With two weights?",
  "Each weight is on the plate or not. So each new weight doubles the possibilities.",
  "Try 1, 2, 4, 8, 16. How far can you weigh with them? Is it enough?"
 ],
 "steps": [
  "Because weights can only sit on one plate, each weight is either used or not used. A set of $k$ weights has $2^k - 1$ non-empty subsets, so it can produce at most $2^k - 1$ distinct positive masses.",
  "We need $2^k - 1 \\ge 35$, which means $2^k \\ge 36$. Check the powers of $2$: $2^4 = 16$ and $2^5 = 32$, both of which are smaller than $36$.",
  "Find the next integer $k$ for which $2^k \\ge 36$, and verify that $k$ weights (such as $1, 1, 2, 4, 9, 18$ or $1, 2, 4, 8, 16, 4$) sum to $35$ and can form every integer from $1$ to $35$."
 ],
 "remember": "With 1, 2, 4, 8, … you can make every number. Doubling is the key."
},
{
 "n": 11,
 "topic": "Algebra & Word Problems",
 "q": "A soccer ball has 12 pentagonal faces. Each pentagon touches 5 hexagons. Each hexagon touches 3 pentagons and 3 hexagons. How many hexagonal faces?",
 "options": [
  "12",
  "20",
  "24",
  "8",
  "None of the above"
 ],
 "answer": "B",
 "solution": "Total pentagon-hexagon edges $= 12 \\times 5 = 60$. Hexagons $= 60 / 3 = 20$.",
 "idea": "Count the shared edges",
 "hints": [
  "How many edges are there between a pentagon and a hexagon?",
  "Count these edges once from the pentagons and once from the hexagons.",
  "$12 \\times 5$ edges. Each hexagon has 3 of them."
 ],
 "steps": [
  "Count the total number of edges shared between a pentagon and a hexagon from the pentagons' side: $12\\text{ pentagons} \\times 5\\text{ shared edges each} = 60\\text{ shared edges}$.",
  "Count those same $60$ shared edges from the hexagons' side. If there are $H$ hexagons and each hexagon touches $3$ pentagons, then the hexagons account for $3 \\times H$ pentagon-hexagon edges.",
  "Set $3 \\times H = 60$ and divide $60$ by $3$ to find the number of hexagonal faces."
 ],
 "remember": "Count the same thing from both sides and make them equal."
},
{
 "n": 12,
 "topic": "Logic & Patterns",
 "q": "Logic puzzle: Victor born 1983 in Singapore, Philip in Moscow, Alice 1985, Paris born is 1 year older than Singapore. In which year was Jane born?",
 "options": [
  "1982",
  "1983",
  "1984",
  "1985",
  "None of the above"
 ],
 "answer": "A",
 "solution": "Deducing birth order forces Jane to be born in Paris in 1982.",
 "idea": "Make a small table",
 "hints": [
  "Who was born where? Who was born when?",
  "Fill in what you know. Who can be the one from Paris?",
  "One year **older**: is the birth year earlier or later?"
 ],
 "steps": [
  "List the given facts: Victor was born in $1983$ in Singapore, Philip was born in Moscow, and Alice was born in $1985$.",
  "Use the clue that the person born in Paris is $1$ year older than the person born in Singapore (Victor, born in $1983$). Being $1$ year older means being born $1$ year earlier, so the Paris-born person was born in $1983 - 1$. Since Philip was born in Moscow, Victor in Singapore, and Alice in $1985$, Jane must be the person born in Paris.",
  "Subtract $1$ from Victor's birth year ($1983$) to determine Jane's birth year."
 ],
 "remember": "Older means an earlier year of birth."
},
{
 "n": 13,
 "topic": "Counting & Probability",
 "q": "How many ways are there for an ant to move from A to B moving only upwards or rightwards along existing grid lines?",
 "options": [
  "7",
  "12",
  "8",
  "2",
  "None of the above"
 ],
 "answer": "A",
 "solution": "Labeling grid vertices with cumulative path sums yields 7 ways to reach B.",
 "idea": "Numbers at the corners",
 "hints": [
  "How many ways are there to the first corners?",
  "Write at each corner the number of ways: from the left plus from below.",
  "Follow only the lines that are there. If a line is missing, add nothing from that side."
 ],
 "image": "sasmo7-2020/q13.png",
 "imageWidth": 300,
 "steps": [
  "Label the starting point $A$ with $1$. Follow the grid lines moving only right or up along the outer edges directly connected to $A$, labeling each reachable boundary vertex with $1$.",
  "Work vertex by vertex toward $B$. At every intersection, add the path counts from the adjacent vertices directly below and directly to the left (only along existing grid lines): $\\text{Ways}(\\text{vertex}) = \\text{Ways}(\\text{below}) + \\text{Ways}(\\text{left})$.",
  "Continue adding along the existing grid lines until you reach $B$; the sum at $B$ gives the total number of ways."
 ],
 "remember": "Count paths by adding. Missing lines count 0."
},
{
 "n": 14,
 "topic": "Algebra & Word Problems",
 "q": "A bag has 13 yellow, 7 brown, 25 red, and 10 green balls. Least number of balls to draw without looking to guarantee 3 different colors?",
 "options": [
  "3",
  "20",
  "39",
  "48",
  "None of the above"
 ],
 "answer": "C",
 "solution": "Worst case: draw all 25 red balls and all 13 yellow balls (38 balls). The 39th ball guarantees a 3rd color.",
 "idea": "Imagine the worst luck",
 "hints": [
  "How long can you go on with only two colours?",
  "Take the two colours with the most balls. That's the worst luck.",
  "Add the two largest numbers. What does the next ball do?"
 ],
 "steps": [
  "To guarantee $3$ different colors, imagine the worst-case scenario where you draw as many balls as possible while seeing only $2$ colors. Pick the two largest color groups: $25$ red balls and $13$ yellow balls.",
  "Add those two largest counts together to find the maximum number of balls you can draw with at most $2$ colors: $25 + 13 = 38$.",
  "Add $1$ more ball to that worst-case total ($38 + 1$) so the next draw must introduce a third color (brown or green)."
 ],
 "remember": "To be sure of a new colour: take all of the biggest others and one more."
},
{
 "n": 15,
 "topic": "Algebra & Word Problems",
 "q": "How many 4-digit numbers between 3700 and 9600 can be formed using digits 3, 7, 5, 6, 0, or 9 without digit repetition?",
 "options": [
  "300",
  "100",
  "264",
  "240",
  "None of the above"
 ],
 "answer": "D",
 "solution": "Summing cases based on thousands digit choices (thousands = 3: 24; thousands = 5,6,7: 180; thousands = 9: 36) gives 240.",
 "idea": "Cases by the first digit",
 "hints": [
  "Which first digits are possible?",
  "First digit 3 and first digit 9 have extra rules. The others are free.",
  "With 3: the next digit must be 7 or more. With 9: the next must be less than 6. Count each case."
 ],
 "steps": [
  "Break the range $3700$ to $9600$ into cases based on the thousands digit from $\\{3, 5, 6, 7, 9\\}$ (since $0$ cannot start a 4-digit number). For **Case 1 (thousands = $3$)**, the hundreds digit must be at least $7$ ($\\{7, 9\\}$ — $2$ choices), leaving $4 \\times 3$ choices for the last two digits: $1 \\times 2 \\times 4 \\times 3 = 24$.",
  "Count the remaining two cases without repeating digits:\n  • **Case 2 (thousands $\\in \\{5, 6, 7\\}$):** $3$ choices for thousands, then $5 \\times 4 \\times 3 = 60$ ways for the remaining three digits, giving $3 \\times 60 = 180$.\n  • **Case 3 (thousands = $9$):** To stay below $9600$, the hundreds digit must be $< 6$ ($\\{0, 3, 5\\}$ — $3$ choices), leaving $4 \\times 3$ ways for the last two digits: $1 \\times 3 \\times 4 \\times 3 = 36$.",
  "Add the counts from all three cases ($24 + 180 + 36$) to find the total number of valid 4-digit numbers."
 ],
 "remember": "Between two limits, look at the first digits on the edge separately."
},
{
 "n": 16,
 "topic": "Algebra & Word Problems",
 "q": "A test graph scores 2 pts for correct (B), 0 for no response, -1 for wrong. Total points = -120. How many students answered correctly?",
 "options": [
  "80",
  "120",
  "140",
  "160",
  "100"
 ],
 "answer": "C",
 "solution": "Setting graph unit $x$: $14x - 20x = -6x = -120 \\implies x = 20$. Correct students $= 7x = 140$.",
 "idea": "Bars as parts",
 "hints": [
  "You don't know the scale. What can you read from the bars?",
  "Count each bar in squares. Call one square $x$ students.",
  "Points: 2 for each right one, −1 for each wrong one. How many points does one $x$ bring altogether?"
 ],
 "image": "sasmo7-2020/q16.png",
 "imageWidth": 300,
 "steps": [
  "Read the relative bar heights from the graph: let $1$ grid unit represent $x$ students, giving $7x$ students with correct answers, $20x$ students with wrong answers, and $0$ points per student for no response.",
  "Multiply each group by its point value ($+2$ for correct, $-1$ for wrong) and set the sum equal to the total score: $2(7x) - 1(20x) = -120$, which simplifies to $14x - 20x = -6x = -120$.",
  "Divide $-120$ by $-6$ to find the number of students per grid unit ($x$), then multiply $x$ by $7$ to get the number of students who answered correctly."
 ],
 "remember": "Unknown scale: call one step $x$."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "Andrea travels 20% faster than Claire. When Andrea completes the distance, Claire is $5\\text{ km}$ away. Find the total distance.",
 "options": [
  "35 km",
  "25 km",
  "20 km",
  "40 km",
  "30 km"
 ],
 "answer": "E",
 "solution": "$D - 5 = \\frac{5}{6}D \\implies D = 30\\text{ km}$.",
 "idea": "Compare the ways",
 "hints": [
  "If Claire goes 5 km, how far does Andrea go in the same time?",
  "$20\\%$ more: 5 parts and 6 parts. What is the difference?",
  "One part is 5 km. How many parts is the whole way for Andrea?"
 ],
 "steps": [
  "Traveling $20\\%$ faster means Andrea's speed is $1 + 0.20 = 1.2 = \\frac{6}{5}$ times Claire's speed. Flipping this ratio, Claire's speed is $\\frac{5}{6}$ of Andrea's speed.",
  "Because they travel for the same time, their distances have the same ratio as their speeds. When Andrea finishes the total distance $D$, Claire has covered $\\frac{5}{6}D$, leaving a gap of $D - \\frac{5}{6}D = \\frac{1}{6}D$.",
  "Set that remaining fraction $\\frac{1}{6}D$ equal to $5\\text{ km}$ and multiply $5\\text{ km}$ by $6$ to find the total distance $D$."
 ],
 "remember": "Same time: the distances go like the speeds."
},
{
 "n": 18,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the smallest positive integer $n$ for which $3993n$ is a multiple of 2475.",
 "options": [
  "75",
  "125",
  "25",
  "15",
  "45"
 ],
 "answer": "A",
 "solution": "$\\frac{3993n}{2475} = \\frac{121n}{75}$. For this to be an integer, $n$ must be a multiple of 75. Smallest $n = 75$.",
 "idea": "What is missing?",
 "hints": [
  "Break 3993 and 2475 into primes. $11 \\times 11 \\times 11 = 1331$ helps.",
  "$3993n$ must have all the primes of 2475.",
  "How many threes, fives and elevens does 2475 have? Which are missing in 3993?"
 ],
 "steps": [
  "Factor both numbers into primes: $3993 = 3 \\times 1331 = 3 \\times 11^3$, and $2475 = 9 \\times 275 = 3^2 \\times 5^2 \\times 11$.",
  "Write $\\frac{3993n}{2475} = \\frac{3 \\times 11^3 \\times n}{3^2 \\times 5^2 \\times 11}$ and cancel the common factors ($3$ and $11$) from top and bottom, leaving $\\frac{11^2 \\times n}{3 \\times 5^2}$.",
  "Since $11^2$ shares no prime factors with $3 \\times 5^2$, the numerator factor $n$ must be a multiple of the remaining denominator $3 \\times 5^2$. Multiply $3 \\times 5^2$ to find the smallest positive integer $n$."
 ],
 "remember": "Smallest $n$ = the primes that are missing."
},
{
 "n": 19,
 "topic": "Geometry & Spatial",
 "q": "4 identical circles pass through the center of a large circle (diameter $28\\text{ cm}$). Find the shaded area using $\\pi = 22/7$.",
 "options": [
  "132 cm²",
  "308 cm²",
  "176 cm²",
  "154 cm²",
  "140 cm²"
 ],
 "answer": "D",
 "solution": "A small circle has half the radius of the large one, so it has $\\frac{1}{4}$ of its area. Four small circles together are as big as the large circle, so the four overlaps (leaves) are together as big as the four gaps at the edge. One gap equals one leaf. The shaded part is one small circle without a leaf but with a gap, so it is as big as one small circle: $\\frac{22}{7} \\times 7 \\times 7 = 154$ square centimeters.",
 "idea": "What is missing fits what is extra",
 "hints": [
  "Compare one small circle with the large circle. How do their radii compare? And their areas?",
  "The shaded part is almost one small circle: a leaf is missing, and a piece at the edge is extra. Which of the two is bigger?",
  "Four small circles together have the same area as the large one. But they overlap in four leaves. So what must be as big as the leaves?"
 ],
 "image": "sasmo7-2020/q19.png",
 "imageWidth": 300,
 "steps": [
  "The large circle has radius $14$ cm and each small circle has radius $7$ cm.",
  "The missing leaf and the extra piece at the edge have the same area, so the shaded part has the area of one small circle.",
  "Work out $\\frac{22}{7} \\times 7 \\times 7$."
 ],
 "remember": "Half the radius means a quarter of the area. If the areas are equal, the overlaps are as big as the gaps."
},
{
 "n": 20,
 "topic": "Algebra & Word Problems",
 "q": "Given $\\{n\\} = 1+3+5+\\dots+(2n-1) = n^2$, if $\\frac{\\{m\\}}{m} + m = 2020$, find $m$.",
 "options": [
  "1020",
  "1010",
  "1000",
  "2020",
  "505"
 ],
 "answer": "B",
 "solution": "$\\frac{m^2}{m} + m = 2020 \\implies 2m = 2020 \\implies m = 1010$.",
 "idea": "Put in the rule",
 "hints": [
  "What does $\\{m\\}$ mean? The sum is already given as a simple formula.",
  "Put $m^2$ in place of $\\{m\\}$ and simplify the fraction.",
  "$m^2 \\div m$ is? Then you have $m + m$."
 ],
 "steps": [
  "Use the given rule $\\{n\\} = n^2$ with $n = m$ to substitute $\\{m\\} = m^2$ into the equation, giving $\\frac{m^2}{m} + m = 2020$.",
  "Since $m$ is a positive integer ($m \\neq 0$), simplify $\\frac{m^2}{m}$ to $m$. The equation becomes $m + m = 2020$, or $2m = 2020$.",
  "Divide $2020$ by $2$ to find $m$."
 ],
 "remember": "A long definition can hide a very simple formula."
},
{
 "n": 21,
 "topic": "Algebra & Word Problems",
 "q": "What is the smallest positive integer that has exactly 3 odd divisors and 3 even divisors?",
 "options": [
  "36",
  "20",
  "18",
  "12",
  "24"
 ],
 "answer": "C",
 "solution": "Divisors of 18 are 1, 2, 3, 6, 9, 18 (3 odd: 1, 3, 9; 3 even: 2, 6, 18). 18 is the smallest such integer.",
 "idea": "Pair odd and even",
 "hints": [
  "Test the choices: list all the divisors.",
  "How do the even divisors come from the odd ones?",
  "If a number has one factor 2, each odd divisor gives one even one. Which small odd number has exactly 3 divisors?"
 ],
 "steps": [
  "Write the integer as $N = 2^a \\times M$, where $M$ is an odd integer and $a \\ge 1$ (since $N$ has even divisors). Every odd divisor of $N$ is a divisor of $M$, so $M$ must have exactly $3$ divisors.",
  "An odd number $M$ has $3$ divisors only when $M = p^2$ for an odd prime $p$ (giving $2 + 1 = 3$ divisors). Choosing the smallest odd prime $p = 3$ gives $M = 3^2 = 9$. Meanwhile, every even divisor is $2^k \\times (\\text{divisor of } M)$ for $1 \\le k \\le a$, producing $3a$ even divisors. Setting $3a = 3$ forces $a = 1$.",
  "Multiply $2^1$ by the smallest valid odd part $M = 9$ to get the smallest positive integer $N$."
 ],
 "remember": "A square of a prime has exactly 3 divisors."
},
{
 "n": 22,
 "topic": "Logic & Patterns",
 "q": "Operator $\\wedge$: $4\\wedge8=2412$, $5\\wedge9=2812$, $1\\wedge7=1618$, $2\\wedge3=103$. What is $6\\wedge7$?",
 "options": [
  "283",
  "261",
  "133",
  "243",
  "263"
 ],
 "answer": "E",
 "solution": "Pattern: $a \\wedge b = [2(a+b)][3(b-a)]$. For $6 \\wedge 7$: $2(13) = 26$ and $3(1) = 3$, giving $263$.",
 "idea": "Two answers side by side",
 "hints": [
  "Split 2412 into 24 and 12. How do you get them from 4 and 8?",
  "One part comes from the sum, the other one from the difference.",
  "Compare 24 with $4 + 8$, and 12 with $8 - 4$. Test with 5 and 9."
 ],
 "steps": [
  "Split each result into a front number and a back number: $2412 \\to 24 \\mid 12$, $2812 \\to 28 \\mid 12$, $1618 \\to 16 \\mid 18$, and $103 \\to 10 \\mid 3$. Compare the front numbers ($24, 28, 16, 10$) with $a + b$ ($12, 14, 8, 5$): each front part equals $2(a + b)$.",
  "Compare the back numbers ($12, 12, 18, 3$) with $b - a$ ($4, 4, 6, 1$): each back part equals $3(b - a)$. So $a \\wedge b$ concatenates $2(a + b)$ followed by $3(b - a)$.",
  "For $6 \\wedge 7$, compute the front part $2(6 + 7)$ and the back part $3(7 - 6)$, then place those two numbers side by side in that order."
 ],
 "remember": "Split a long result, then compare it with sum and difference."
},
{
 "n": 23,
 "topic": "Algebra & Word Problems",
 "q": "Peter places 5 different subject books on a shelf. How many arrangements avoid placing Physics next to Biology?",
 "options": [
  "96",
  "120",
  "60",
  "72",
  "48"
 ],
 "answer": "D",
 "solution": "Total arrangements $= 5! = 120$. Adjacent Physics and Biology $= 2 \\times 4! = 48$. Valid arrangements $= 120 - 48 = 72$.",
 "idea": "Count the forbidden ones",
 "hints": [
  "How many ways are there with no rule?",
  "Count the ways where the two books **are** together and subtract.",
  "Tie the two books together. How many things are there now? And the two can swap places."
 ],
 "steps": [
  "Find the total number of ways to arrange all $5$ different books with no restrictions: $5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$.",
  "Count the unwanted arrangements where Physics and Biology are next to each other. Bundle Physics and Biology into $1$ combined block, leaving $4$ items to arrange in $4! = 24$ ways. Since Physics and Biology can swap inside their bundle in $2$ ways, there are $2 \\times 24 = 48$ unwanted arrangements.",
  "Subtract the $48$ unwanted arrangements from the $120$ total arrangements to find how many keep Physics and Biology separated."
 ],
 "remember": "\"Not together\" = all − together. Tie them for \"together\"."
},
{
 "n": 24,
 "topic": "Algebra & Word Problems",
 "q": "Peter & Frank build a house in 12 days, Frank & George in 6 days, Peter & George in 6.5 days (9 hrs/day). How many hours do all three need together, to the nearest hour?",
 "options": [
  "50 hours",
  "45 hours",
  "48 hours",
  "40 hours",
  "42 hours"
 ],
 "answer": "B",
 "solution": "Combined rate per 9-hour day $= \\frac{21}{104}$ house. Total hours $= 9 / (21/104) = 44.57 \\approx 45$ hours.",
 "idea": "Add the three pairs",
 "hints": [
  "What part of the house does each pair build in one day?",
  "If you add the three pairs, everybody is counted twice.",
  "Add $\\frac{1}{12}$, $\\frac16$ and $\\frac{2}{13}$ and halve. How many days is that? One day has 9 hours."
 ],
 "steps": [
  "Convert each pair's time into a daily work rate (fraction of the house built per $9$-hour day): Peter + Frank $= \\frac{1}{12}$, Frank + George $= \\frac{1}{6}$, and Peter + George $= \\frac{1}{6.5} = \\frac{2}{13}$.",
  "Add all three pairwise daily rates: $\\frac{1}{12} + \\frac{1}{6} + \\frac{2}{13} = \\frac{1}{4} + \\frac{2}{13} = \\frac{21}{52}$. Because this adds every worker twice ($2(P + F + G)$), divide by $2$ to get their combined daily rate: $\\frac{21}{104}$ of the house per $9$-hour day.",
  "Take the reciprocal $\\frac{104}{21}$ to find the number of days all three need working together, then multiply by $9$ hours per day (and round to the nearest whole hour to match the integer choices)."
 ],
 "remember": "Sums of pairs count everyone twice. Work with the part for one day."
},
{
 "n": 25,
 "topic": "Logic & Patterns",
 "q": "In the cryptarithm $SASMO + MEDAL = ???$, given $N=7$ and $M=6$, find $S+A+S+M+O$.",
 "options": [
  "31",
  "30",
  "29",
  "25",
  "27"
 ],
 "answer": "C",
 "solution": "Deducing values $S=5$, $A=9$, $M=6$, $O=4$: Sum $= 5 + 9 + 5 + 6 + 4 = 29$.",
 "idea": "Look at the front",
 "hints": [
  "Is there a carry at the front?",
  "Work through the columns and write down the carries.",
  "Use the given digits first, then look for forced ones."
 ],
 "hold": "The result of the addition is missing (it shows ???).",
 "steps": [
  "Set up the vertical addition $SASMO + MEDAL$ and substitute the given digits $M = 6$ and $N = 7$. Examine the leftmost column ($S + M$ plus any carry from the thousands place) to constrain the value of $S$ without reusing $6$ or $7$.",
  "Track carries across the columns from right to left and left to right, remembering each distinct letter represents a unique digit from $0$ to $9$: using $M = 6$ and $N = 7$ in the addition narrows down the remaining digits to $S = 5$, $A = 9$, and $O = 4$.",
  "Plug $S = 5$, $A = 9$, $M = 6$, and $O = 4$ into $S + A + S + M + O$ and add the five terms together."
 ],
 "remember": "In letter sums, start with the known digits."
}
]);
