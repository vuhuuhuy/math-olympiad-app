addPaper("amc8-2009", [
 {
  "n": 1,
  "topic": "Algebra & Word Problems",
  "q": "Bridget bought a bag of apples at the grocery store. She gave half of the apples to Ann. Then she gave Cassie 3 apples, keeping 4 apples for herself. How many apples did Bridget buy?",
  "image": "amc8-2009/q1.png",
  "imageWidth": 300,
  "options": [
   "3",
   "4",
   "7",
   "11",
   "14"
  ],
  "answer": "E",
  "idea": "Go backwards",
  "how": "Begin at the end and undo each step. The opposite of giving away is getting back. If you know the end, undo the steps in the opposite order.",
  "steps": [
   "Start at the end when Bridget has $4$ apples left and undo her gift of $3$ apples to Cassie by adding: $4 + 3 = 7$ apples.",
   "Recognize that these $7$ apples are what remained right after she gave half of her original bag to Ann, which means $7$ is half of the starting amount.",
   "Multiply the number of apples she had before giving any to Cassie ($7$) by $2$ to find how many apples Bridget originally bought."
  ],
  "remember": "If you know the end, undo the steps in the opposite order.",
  "solution": "Work backwards. Bridget had 4 + 3 = 7 apples before she gave Cassie 3 apples. These 7 apples were half of Bridget's original apples, so she originally had 7 * 2 = 14 apples."
 },
 {
  "n": 2,
  "topic": "Algebra & Word Problems",
  "q": "On average, for every 4 sports cars sold at the local car dealership, 7 sedans are sold. The dealership predicts that it will sell 28 sports cars next month. How many sedans does it expect to sell?",
  "options": [
   "7",
   "32",
   "35",
   "49",
   "112"
  ],
  "answer": "D",
  "idea": "How many groups?",
  "how": "Find how many groups there are when 28 sports cars are sold. In a ratio, multiply both sides by the same number.",
  "steps": [
   "Write the ratio of sports cars to sedans as $\\frac{4}{7}$, and find the scale factor from $4$ to $28$ sports cars by dividing: $28 \\div 4 = 7$.",
   "Set up the equivalent proportion $\\frac{4}{7} = \\frac{28}{s}$, where $s$ stands for the expected number of sedans.",
   "Multiply the original ratio's number of sedans ($7$) by the scale factor you found in Step 1 to determine $s$."
  ],
  "remember": "In a ratio, multiply both sides by the same number.",
  "solution": "Set up a proportion: 4/7 = 28/s. Multiplying the numerator and denominator by 7 gives 4(7) / 7(7) = 28/49. Thus, the dealership expects to sell 49 sedans."
 },
 {
  "n": 3,
  "topic": "Algebra & Word Problems",
  "q": "The graph shows the constant rate at which Suzanna rides her bike. If she rides a total of half an hour at the same speed, how many miles will she have ridden?",
  "image": "amc8-2009/q3.png",
  "imageWidth": 300,
  "options": [
   "5",
   "5.5",
   "6",
   "6.5",
   "7"
  ],
  "answer": "C",
  "idea": "Read one good point",
  "how": "The speed stays the same, so twice the time gives twice the distance. With constant speed, distance grows together with time. Watch the units: half an hour is 30 minutes.",
  "steps": [
   "Read a clear grid point from the graph to identify Suzanna's rate: after $15\\text{ minutes}$, she has ridden $3\\text{ miles}$.",
   "Convert half an hour into minutes ($30\\text{ minutes}$) and find how many $15$-minute intervals fit inside it: $\\frac{30}{15} = 2$.",
   "Multiply the distance she rides in $15\\text{ minutes}$ ($3\\text{ miles}$) by that time multiplier ($2$) to get her total distance."
  ],
  "remember": "With constant speed, distance grows together with time. Watch the units: half an hour is 30 minutes.",
  "solution": "From the graph, Suzanna rides 3 miles in 15 minutes. In half an hour (30 minutes), which is twice as long, she will ride 3 * 2 = 6 miles."
 },
 {
  "n": 4,
  "topic": "Geometry & Spatial",
  "q": "The five pieces shown at right can be arranged to form four of the five figures below. Which figure cannot be formed?",
  "image": "amc8-2009/q4.png",
  "imageWidth": 375,
  "options": [
   "Figure A",
   "Figure B",
   "Figure C",
   "Figure D",
   "Figure E"
  ],
  "answer": "B",
  "idea": "Place the longest piece first",
  "how": "Look for the longest straight piece. Each figure needs a place for it. In puzzles, start with the piece that has the fewest places to go.",
  "steps": [
   "Look at the five given puzzle pieces and identify the longest straight piece, which is $5$ unit squares long.",
   "Because every valid figure must use all five pieces without cutting or overlapping them, any figure that can be formed must have room for a straight line of $5$ connected squares somewhere inside it (horizontally or vertically).",
   "Inspect each of the five figures to see whether a $5$-square-long bar can fit inside it—whichever figure has no row or column with $5$ consecutive squares cannot be formed."
  ],
  "remember": "In puzzles, start with the piece that has the fewest places to go.",
  "solution": "Figure B does not contain any 5-square-long piece, which is required by the longest piece among the five given shapes."
 },
 {
  "n": 5,
  "topic": "Algebra & Word Problems",
  "q": "A sequence of numbers starts with 1, 2 and 3. The fourth number of the sequence is the sum of the previous three numbers in the sequence: 1 + 2 + 3 = 6. In the same way, every number after the fourth is the sum of the previous three numbers. What is the eighth number in the sequence?",
  "options": [
   "11",
   "20",
   "37",
   "68",
   "99"
  ],
  "answer": "D",
  "idea": "Write the list",
  "how": "Add the last three numbers each time. Write every number down. For \"each number comes from the ones before\", just write the list carefully.",
  "steps": [
   "List the first four terms already given: $a_1 = 1$, $a_2 = 2$, $a_3 = 3$, and $a_4 = 1 + 2 + 3 = 6$.",
   "Find the $5$th, $6$th, and $7$th terms one by one by adding the previous three terms each time: $a_5 = 2 + 3 + 6 = 11$, $a_6 = 3 + 6 + 11 = 20$, and $a_7 = 6 + 11 + 20 = 37$.",
   "Add the $5$th, $6$th, and $7$th terms ($11 + 20 + 37$) together to obtain the $8$th number in the sequence."
  ],
  "remember": "For \"each number comes from the ones before\", just write the list carefully.",
  "solution": "Extend the sequence step by step: 1st: 1, 2nd: 2, 3rd: 3, 4th: 1 + 2 + 3 = 6, 5th: 2 + 3 + 6 = 11, 6th: 3 + 6 + 11 = 20, 7th: 6 + 11 + 20 = 37, 8th: 11 + 20 + 37 = 68."
 },
 {
  "n": 6,
  "topic": "Algebra & Word Problems",
  "q": "Steve's empty swimming pool will hold 24,000 gallons of water when full. It will be filled by 4 hoses, each of which supplies 2.5 gallons of water per minute. How many hours will it take to fill Steve's pool?",
  "options": [
   "40",
   "42",
   "44",
   "46",
   "48"
  ],
  "answer": "A",
  "idea": "All hoses together",
  "how": "Find the gallons for one hour, because the question asks for hours. Add the rates first. Change to the unit of the question early.",
  "steps": [
   "Find how much water all $4$ hoses supply together each minute: $4 \\times 2.5 = 10\\text{ gallons per minute}$.",
   "Convert that combined rate from gallons per minute to gallons per hour by multiplying by $60$: $10 \\times 60 = 600\\text{ gallons per hour}$.",
   "Divide the pool's total capacity ($24{,}000\\text{ gallons}$) by the hourly rate ($600\\text{ gallons per hour}$) to find how many hours it takes to fill the pool."
  ],
  "remember": "Add the rates first. Change to the unit of the question early.",
  "solution": "The 4 hoses together supply 4 * 2.5 = 10 gallons per minute, which equals 10 * 60 = 600 gallons per hour. The time required is 24,000 / 600 = 40 hours."
 },
 {
  "n": 7,
  "topic": "Geometry & Spatial",
  "q": "The triangular plot of land ACD lies between Aspen Road, Brown Road and a railroad. Main Street runs east and west, and the railroad runs north and south. The numbers in the diagram indicate distances in miles. How many square miles are in the plot of land ACD?",
  "image": "amc8-2009/q7.png",
  "imageWidth": 300,
  "options": [
   "2",
   "3",
   "4.5",
   "6",
   "9"
  ],
  "answer": "C",
  "idea": "Two triangles",
  "how": "Triangle ACD is a big triangle with a smaller one taken away. Both have the same height, so find both areas and subtract.",
  "steps": [
   "View $\\triangle ACD$ as the large right triangle $\\triangle ABD$ minus the smaller right triangle $\\triangle ABC$ along the north-south railroad, using $\\text{Area} = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$.",
   "Compute the area of the large triangle $\\triangle ABD$ with base $3\\text{ miles}$ and total height $3 + 3 = 6\\text{ miles}$: $\\frac{1}{2} \\times 3 \\times 6 = 9\\text{ sq mi}$. Then set up the area of the smaller triangle $\\triangle ABC$ with base $3\\text{ miles}$ and height $3\\text{ miles}$.",
   "Calculate $\\frac{1}{2} \\times 3 \\times 3$ for $\\triangle ABC$ and subtract it from $9$ to get the area of plot $ACD$."
  ],
  "remember": "A height may lie outside the triangle. Choose the side that makes the height easy.",
  "solution": "The area of triangle ACD can be found by taking the area of the large triangle ABD (1/2 * 3 * 6 = 9) and subtracting the area of the smaller triangle ABC (1/2 * 3 * 3 = 4.5). Thus, 9 - 4.5 = 4.5 square miles."
 },
 {
  "n": 8,
  "topic": "Geometry & Spatial",
  "q": "The length of a rectangle is increased by 10% and the width is decreased by 10%. What percent of the old area is the new area?",
  "options": [
   "90",
   "99",
   "100",
   "101",
   "110"
  ],
  "answer": "B",
  "idea": "Try 10 by 10",
  "how": "Take a square with side 10 and change its sides. Compare the areas. $10\\%$ up and $10\\%$ down don't cancel. Test it with 10 or 100.",
  "steps": [
   "Pick a convenient $10 \\times 10$ starting rectangle (or use $L$ and $W$), giving an original area of $10 \\times 10 = 100$.",
   "Apply the percentage changes to each side: increasing $10$ by $10\\%$ gives $10 \\times 1.1 = 11$, and decreasing $10$ by $10\\%$ gives $10 \\times 0.9 = 9$ (or $1.1L$ and $0.9W$).",
   "Multiply the new length by the new width ($11 \\times 9$) to see what percent of the original $100$ the new area is."
  ],
  "remember": "$10\\%$ up and $10\\%$ down don't cancel. Test it with 10 or 100.",
  "solution": "Let the original length and width be L and W. The new area is (1.1L) * (0.9W) = 0.99LW, which represents 99% of the old area."
 },
 {
  "n": 9,
  "topic": "Geometry & Spatial",
  "q": "Construct a square on one side of an equilateral triangle. On one non-adjacent side of the square, construct a regular pentagon, as shown. On a non-adjacent side of the pentagon, construct a regular hexagon. Continue to construct regular polygons in the same way, until you construct an octagon. How many sides does the resulting polygon have?",
  "image": "amc8-2009/q9.png",
  "imageWidth": 300,
  "options": [
   "21",
   "23",
   "25",
   "27",
   "29"
  ],
  "answer": "B",
  "idea": "Which sides are hidden?",
  "how": "Count all sides of all shapes. Then take away the hidden ones. Each join hides two sides, one from each shape.",
  "steps": [
   "List all six regular polygons in the chain and their total sides: triangle ($3$), square ($4$), pentagon ($5$), hexagon ($6$), heptagon ($7$), and octagon ($8$).",
   "Count only the outer sides that are not glued to another shape: the two end shapes lose $1$ shared side each ($3 - 1 = 2$ for the triangle and $8 - 1 = 7$ for the octagon), while each of the four middle shapes loses $2$ shared sides ($4 - 2 = 2$, $5 - 2 = 3$, $6 - 2 = 4$, and $7 - 2 = 5$).",
   "Add the exposed outer sides from all six polygons ($2 + 2 + 3 + 4 + 5 + 7$) to find the total number of sides of the resulting polygon."
  ],
  "remember": "Each join hides two sides, one from each shape.",
  "solution": "Each polygon in the chain shares one side with the previous and one with the next. Summing up the exposed exterior sides: Triangle 2, Square 2, Pentagon 3, Hexagon 4, Heptagon 5, Octagon 7. Total exposed sides = 2 + 2 + 3 + 4 + 5 + 7 = 23."
 },
 {
  "n": 10,
  "topic": "Counting & Probability",
  "q": "On a checkerboard composed of 64 unit squares, what is the probability that a randomly chosen unit square does not touch the outer edge of the board?",
  "image": "amc8-2009/q10.png",
  "imageWidth": 300,
  "options": [
   "1/16",
   "7/16",
   "1/2",
   "9/16",
   "49/64"
  ],
  "answer": "D",
  "idea": "Take off the border",
  "how": "Take away one row at the top and at the bottom, and one column on each side. Taking off a border makes both sides shorter by 2, not by 1.",
  "steps": [
   "Determine the dimensions of the checkerboard: since there are $64$ unit squares, it is an $8 \\times 8$ grid ($\\sqrt{64} = 8$).",
   "Remove the $1$-unit-wide border on all four edges (top, bottom, left, and right), leaving an interior square grid of $(8 - 2) \\times (8 - 2) = 6 \\times 6 = 36$ unit squares that do not touch the outer edge.",
   "Write the probability as $\\frac{36}{64}$ and simplify the fraction by dividing both the numerator and denominator by $4$."
  ],
  "remember": "Taking off a border makes both sides shorter by 2, not by 1.",
  "solution": "The interior squares form a (8 - 2) * (8 - 2) = 6 * 6 = 36 square grid. The probability is 36/64 = 9/16."
 },
 {
  "n": 11,
  "topic": "Number Theory & Arithmetic",
  "q": "The Amaco Middle School bookstore sells pencils costing a whole number of cents. Some seventh graders each bought a pencil, paying a total of \\$1.43. Some of the 30 sixth graders each bought a pencil, and they paid a total of \\$1.95. How many more sixth graders than seventh graders bought a pencil?",
  "options": [
   "1",
   "2",
   "3",
   "4",
   "5"
  ],
  "answer": "D",
  "idea": "One price for all",
  "how": "The price must divide both. Break both numbers into factors. \"Same price, whole cents\" means look for a common factor.",
  "steps": [
   "Convert both dollar amounts into cents and factor them into primes: $143 = 11 \\times 13$ and $195 = 3 \\times 5 \\times 13$.",
   "Because every pencil costs the same whole number of cents, the price per pencil must divide both $143$ and $195$, which tells you each pencil costs $13\\text{ cents}$ (and $195 \\div 13 = 15$ sixth graders bought one, which is at most $30$).",
   "Divide $143$ by $13$ to find how many seventh graders bought a pencil, then subtract that number from the $15$ sixth graders."
  ],
  "remember": "\"Same price, whole cents\" means look for a common factor.",
  "solution": "Factor 195 = 3 * 5 * 13 and 143 = 11 * 13. The common divisor is 13 cents per pencil. Sixth graders bought 195 / 13 = 15 pencils, and seventh graders bought 143 / 13 = 11 pencils. The difference is 15 - 11 = 4 more sixth graders."
 },
 {
  "n": 12,
  "topic": "Counting & Probability",
  "q": "The two spinners shown are spun once and each lands on one of the numbered sectors. What is the probability that the sum of the numbers in the two sectors is prime?",
  "image": "amc8-2009/q12.png",
  "imageWidth": 300,
  "options": [
   "1/2",
   "2/3",
   "3/4",
   "7/9",
   "5/6"
  ],
  "answer": "D",
  "idea": "Make a small table",
  "how": "Write the sums in a table: one spinner across, the other down. A table shows all equally likely results. Not every odd number is prime.",
  "steps": [
   "List the numbers on each spinner—Spinner 1 has $\\{1, 3, 5\\}$ and Spinner 2 has $\\{2, 4, 6\\}$—giving $3 \\times 3 = 9$ equally likely pairs in total.",
   "Write out all $9$ possible sums systematically:\n  - $1 + \\{2, 4, 6\\} = \\{3, 5, 7\\}$\n  - $3 + \\{2, 4, 6\\} = \\{5, 7, 9\\}$\n  - $5 + \\{2, 4, 6\\} = \\{7, 9, 11\\}$",
   "Count how many of these $9$ sums are prime numbers (remembering that $9 = 3 \\times 3$ is composite, not prime) and divide that count by $9$."
  ],
  "remember": "A table shows all equally likely results. Not every odd number is prime.",
  "solution": "The first spinner has outcomes {1, 3, 5} and the second has {2, 4, 6}. Seven of the nine possible sums are prime ({3, 5, 7, 5, 7, 7, 11}), giving 7/9."
 },
 {
  "n": 13,
  "topic": "Counting & Probability",
  "q": "A three-digit integer contains one of each of the digits 1, 3 and 5. What is the probability that the integer is divisible by 5?",
  "options": [
   "1/6",
   "1/3",
   "1/2",
   "2/3",
   "5/6"
  ],
  "answer": "B",
  "idea": "Look at the last digit",
  "how": "A number can be divided by 5 when it ends in 0 or 5. So only the last digit matters, and you can forget the other places.",
  "steps": [
   "Recall the divisibility rule for $5$: a whole number is divisible by $5$ if and only if its units (last) digit is $0$ or $5$.",
   "Using the digits $\\{1, 3, 5\\}$ once each, there are $3 \\times 2 \\times 1 = 6$ possible three-digit integers ($135$, $153$, $315$, $351$, $513$, $531$), and each of the $3$ digits is equally likely to be in the units place.",
   "Count how many of the $6$ numbers end in $5$ (specifically $135$ and $315$), write the ratio over $6$, and simplify the fraction."
  ],
  "remember": "For divisibility by 5 look only at the last digit. All places are equally likely.",
  "solution": "There are 3! = 6 possible three-digit numbers using {1, 3, 5}. Two of them end in 5 (135 and 315), so the probability is 2/6 = 1/3."
 },
 {
  "n": 14,
  "topic": "Algebra & Word Problems",
  "q": "Austin and Temple are 50 miles apart along Interstate 35. Bonnie drove from Austin to her daughter's house in Temple, averaging 60 miles per hour. Returning by bus, she averaged 40 miles per hour. What was the average speed for the round trip, in miles per hour?",
  "image": "amc8-2009/q14.png",
  "imageWidth": 300,
  "options": [
   "46",
   "48",
   "50",
   "52",
   "54"
  ],
  "answer": "B",
  "idea": "Not halfway",
  "how": "Average speed = whole distance ÷ whole time. Find the time for each trip. Never average two speeds. Use total distance ÷ total time.",
  "steps": [
   "Calculate the round-trip distance ($50 + 50 = 100\\text{ miles}$) and use $\\text{time} = \\frac{\\text{distance}}{\\text{speed}}$ for each way: going takes $\\frac{50}{60} = \\frac{5}{6}\\text{ hours}$ and returning takes $\\frac{50}{40} = \\frac{5}{4}\\text{ hours}$.",
   "Add the two travel times using a common denominator of $12$: $\\frac{5}{6} + \\frac{5}{4} = \\frac{10}{12} + \\frac{15}{12} = \\frac{25}{12}\\text{ hours}$.",
   "Divide the total distance ($100\\text{ miles}$) by the total time ($\\frac{25}{12}\\text{ hours}$) by multiplying $100 \\times \\frac{12}{25}$."
  ],
  "remember": "Never average two speeds. Use total distance ÷ total time.",
  "solution": "Total distance = 100 miles. Total time = 50/60 + 50/40 = 25/12 hours. Average speed = 100 / (25/12) = 48 mph."
 },
 {
  "n": 15,
  "topic": "Algebra & Word Problems",
  "q": "A recipe that makes 5 servings of hot chocolate requires 2 squares of chocolate, 1/4 cup sugar, 1 cup water and 4 cups milk. Jordan has 5 squares of chocolate, 2 cups of sugar, lots of water and 7 cups of milk. If she maintains the same ratio of ingredients, what is the greatest number of servings of hot chocolate she can make?",
  "options": [
   "5 1/8",
   "6 1/4",
   "7 1/2",
   "8 3/4",
   "9 7/8"
  ],
  "answer": "D",
  "idea": "What runs out first?",
  "how": "For each ingredient, see how many times she can make the recipe. The ingredient that runs out first sets the limit.",
  "steps": [
   "Divide Jordan's available amount of each limited ingredient by the amount needed for one $5$-serving batch:\n  - Chocolate: $5 \\div 2 = 2.5$ batches\n  - Sugar: $2 \\div \\frac{1}{4} = 8$ batches\n  - Milk: $7 \\div 4 = \\frac{7}{4}$ batches",
   "Compare $2.5$, $8$, and $\\frac{7}{4} = 1.75$ to identify the smallest multiplier—milk is the limiting ingredient, allowing at most $\\frac{7}{4}$ batches.",
   "Multiply $5$ servings per batch by $\\frac{7}{4}$ and write the result as a mixed number."
  ],
  "remember": "The ingredient that runs out first sets the limit.",
  "solution": "Milk is the limiting ingredient, allowing 5 * (7/4) = 8.75 (8 3/4) servings."
 },
 {
  "n": 16,
  "topic": "Counting & Probability",
  "q": "How many 3-digit positive integers have digits whose product equals 24?",
  "options": [
   "12",
   "15",
   "18",
   "21",
   "24"
  ],
  "answer": "D",
  "idea": "Find the groups first",
  "how": "List the groups in order. Then count how many numbers each group makes. First list the groups, then count the orders. Three different digits give 6 orders, two equal ones give only 3.",
  "steps": [
   "Factor $24 = 2^3 \\times 3$ and list all unordered sets of three single digits ($1$ through $9$) whose product is $24$: $\\{1, 3, 8\\}$, $\\{1, 4, 6\\}$, $\\{2, 3, 4\\}$, and $\\{2, 2, 6\\}$.",
   "Count how many $3$-digit numbers each set makes: a set with three distinct digits has $3! = 6$ arrangements, while the set $\\{2, 2, 6\\}$ with a repeated digit has $\\frac{3!}{2!} = 3$ distinct arrangements.",
   "Add the arrangement counts across all four sets ($6 + 6 + 6 + 3$) to find the total number of $3$-digit integers."
  ],
  "remember": "First list the groups, then count the orders. Three different digits give 6 orders, two equal ones give only 3.",
  "solution": "The possible combinations are {1,3,8} (6 permutations), {1,4,6} (6 permutations), {2,3,4} (6 permutations), and {2,2,6} (3 permutations). Total = 6 + 6 + 6 + 3 = 21."
 },
 {
  "n": 17,
  "topic": "Geometry & Spatial",
  "q": "The positive integers z and y are the two smallest positive integers for which the product of 360 and z is a square and the product of 360 and y is a cube. What is the sum of z and y?",
  "options": [
   "80",
   "85",
   "115",
   "165",
   "610"
  ],
  "answer": "B",
  "idea": "Complete the primes",
  "how": "In a square, every prime appears an even number of times. In a cube, it appears 3, 6, … times.",
  "steps": [
   "Find the prime factorization of $360$: $360 = 2^3 \\times 3^2 \\times 5^1$.",
   "For $360z$ to be a perfect square, every prime exponent must be even, so $z = 2^1 \\times 5^1 = 10$. For $360y$ to be a perfect cube, every prime exponent must be a multiple of $3$, so $y = 3^1 \\times 5^2 = 75$.",
   "Add your smallest values for $z$ and $y$ ($10 + 75$) together."
  ],
  "remember": "Square: primes in pairs. Cube: primes in threes.",
  "solution": "Prime factorization of 360 = 2^3 * 3^2 * 5^1. For a square, z = 2^1 * 5^1 = 10. For a cube, y = 3^1 * 5^2 = 75. The sum z + y = 10 + 75 = 85."
 },
 {
  "n": 18,
  "topic": "Logic & Patterns",
  "q": "The diagram represents a 7-foot-by-7-foot floor that is tiled with 1-square-foot black tiles and white tiles. Notice that the corners have white tiles. If a 15-foot-by-15-foot floor is to be tiled in the same manner, how many white tiles will be needed?",
  "image": "amc8-2009/q18.png",
  "imageWidth": 300,
  "options": [
   "49",
   "57",
   "64",
   "96",
   "126"
  ],
  "answer": "C",
  "idea": "Look at the white rows",
  "how": "The white tiles are in every second row and every second column. Find the pattern in small cases, then use it for the big one.",
  "steps": [
   "Notice in the $7 \\times 7$ floor that white tiles sit only at positions where both the row and column numbers are odd ($1, 3, 5, 7$), forming $4$ rows of $4$ white tiles (where $\\frac{7 + 1}{2} = 4$).",
   "Apply the same pattern to a $15 \\times 15$ floor: find how many odd-numbered rows (and odd-numbered columns) go from $1$ to $15$ by calculating $\\frac{15 + 1}{2} = 8$.",
   "Multiply the number of rows containing white tiles by the number of white tiles per row ($8 \\times 8$) to find the total number of white tiles."
  ],
  "remember": "Find the pattern in small cases, then use it for the big one.",
  "solution": "For a 15 x 15 floor with white corners following this checkerboard pattern, there are 8 rows containing 8 white tiles each, totaling 8 * 8 = 64 white tiles."
 },
 {
  "n": 19,
  "topic": "Geometry & Spatial",
  "q": "Two angles of an isosceles triangle measure 70° and x°. What is the sum of the three possible values of x?",
  "options": [
   "95",
   "125",
   "140",
   "165",
   "180"
  ],
  "answer": "D",
  "idea": "Which angles are equal?",
  "how": "Make cases: $x$ equals $70^\\circ$, or the third angle equals $70^\\circ$, or the third angle equals $x$. In an isosceles triangle, check every choice of the two equal angles.",
  "steps": [
   "Use the fact that an isosceles triangle has two equal angles and its three angles add up to $180^\\circ$, splitting into cases based on which angle is repeated.",
   "Solve each of the three valid cases for $x$:\n  - Two angles are $70^\\circ$: $x = 180 - 70 - 70 = 40$.\n  - $x^\\circ$ matches $70^\\circ$: $x = 70$.\n  - The two equal angles are both $x^\\circ$: $2x + 70 = 180$, so $x = \\frac{180 - 70}{2} = 55$.",
   "Add the three possible values ($40 + 70 + 55$) together to find their sum."
  ],
  "remember": "In an isosceles triangle, check every choice of the two equal angles.",
  "solution": "Possible values for x are 70, 55, and 40. Their sum is 70 + 55 + 40 = 165."
 },
 {
  "n": 20,
  "topic": "Counting & Probability",
  "q": "How many non-congruent triangles have vertices at three of the eight points in the array shown below?",
  "image": "amc8-2009/q20.png",
  "imageWidth": 300,
  "options": [
   "5",
   "6",
   "7",
   "8",
   "9"
  ],
  "answer": "D",
  "idea": "Sort by the base",
  "how": "Sort by the length of the base: 1, 2 or 3. Then move the third point. To count different triangles, use an order and leave out mirror pictures.",
  "steps": [
   "Since $3$ points in the same straight line cannot form a triangle, every triangle must have $2$ vertices along one row (forming a horizontal base) and the $3$rd vertex on the other row.",
   "Organize your search by the length of the horizontal base ($1$ unit, $2$ units, $3$ units), and for each base length, test each possible position of the $3$rd vertex while checking side lengths to avoid counting mirror reflections or rotations twice.",
   "Count how many truly distinct (non-congruent) triangles appear across all base-length cases and sum those counts."
  ],
  "remember": "To count different triangles, use an order and leave out mirror pictures.",
  "solution": "By selecting combinations of 3 points from the given array layout, there are 8 distinct non-congruent triangle shapes possible."
 },
 {
  "n": 21,
  "topic": "Algebra & Word Problems",
  "q": "Andy and Bethany have a rectangular array of numbers with 40 rows and 75 columns. Andy adds the numbers in each row. The average of his 40 sums is A. Bethany adds the numbers in each column. The average of her 75 sums is B. What is the value of A/B?",
  "options": [
   "64/225",
   "8/15",
   "1",
   "15/8",
   "225/64"
  ],
  "answer": "D",
  "idea": "The same total twice",
  "how": "Write the total in two ways: with Andy's average and with Bethany's average. If the same total is counted in two ways, set the two equal.",
  "steps": [
   "Write the total sum $S$ of all numbers in the array using Andy's $40$ row sums with average $A$: $S = 40A$.",
   "Write the exact same total sum $S$ using Bethany's $75$ column sums with average $B$: $S = 75B$, so $40A = 75B$.",
   "Rearrange the equation to get $\\frac{A}{B} = \\frac{75}{40}$, then simplify the fraction by dividing numerator and denominator by $5$."
  ],
  "remember": "If the same total is counted in two ways, set the two equal.",
  "solution": "The total sum is 40A = 75B, which gives A/B = 75/40 = 15/8."
 },
 {
  "n": 22,
  "topic": "Algebra & Word Problems",
  "q": "How many whole numbers between 1 and 1000 do not contain the digit 1?",
  "options": [
   "512",
   "648",
   "720",
   "728",
   "800"
  ],
  "answer": "D",
  "idea": "Choices for each place",
  "how": "For each place, count the digits you may use. Then multiply. Fill with zeros in front, so all numbers have equal length. Then multiply.",
  "steps": [
   "Pad every number from $0$ to $999$ with leading zeros so each is a $3$-digit string from $000$ to $999$ (note that $1000$ contains the digit $1$, so it is already excluded).",
   "Since the digit $1$ cannot be used, each of the $3$ digit places has $9$ valid choices ($0, 2, 3, 4, 5, 6, 7, 8, 9$), giving $9 \\times 9 \\times 9 = 9^3 = 729$ strings from $000$ to $999$ without a $1$.",
   "Subtract $1$ from $729$ to remove $000$, leaving only the whole numbers between $1$ and $1000$."
  ],
  "remember": "Fill with zeros in front, so all numbers have equal length. Then multiply.",
  "solution": "Using 3 digits without the digit 1 gives 9^3 = 729 numbers from 000 to 999. Excluding 000 leaves 729 - 1 = 728 numbers."
 },
 {
  "n": 23,
  "topic": "Algebra & Word Problems",
  "q": "On the last day of school, Mrs. Wonderful gave jelly beans to her class. She gave each boy as many jelly beans as there were boys in the class. She gave each girl as many jelly beans as there were girls in the class. She brought 400 jelly beans, and when she finished, she had six jelly beans left. There were two more boys than girls in her class. How many students were in her class?",
  "options": [
   "26",
   "28",
   "30",
   "32",
   "34"
  ],
  "answer": "B",
  "idea": "Two squares",
  "how": "Boys × boys and girls × girls together are the beans given out. \"As many as there are\" leads to square numbers. Try numbers near the middle.",
  "steps": [
   "Subtract the $6$ leftover jelly beans from $400$ to find how many Mrs. Wonderful gave away: $400 - 6 = 394$.",
   "Let $g$ be the number of girls and $g + 2$ be the number of boys; since each girl receives $g$ beans and each boy receives $g + 2$ beans, set up $g^2 + (g + 2)^2 = 394$, and check perfect squares near half of $394$ ($197$): $13^2 = 169$ and $15^2 = 225$, which satisfy $169 + 225 = 394$.",
   "Add the number of girls ($g = 13$) and the number of boys ($g + 2 = 15$) together to find the total number of students in her class."
  ],
  "remember": "\"As many as there are\" leads to square numbers. Try numbers near the middle.",
  "solution": "Let g be the number of girls and g+2 be the number of boys. Total beans given = g^2 + (g+2)^2 = 394. Testing g = 13 gives 13^2 + 15^2 = 169 + 225 = 394. Total students = 13 + 15 = 28."
 },
 {
  "n": 24,
  "topic": "Logic & Patterns",
  "q": "The letters A, B, C and D all represent different digits. If AB + CA = DA and AB - CA = A, what digit does D represent?",
  "options": [
   "5",
   "6",
   "7",
   "8",
   "9"
  ],
  "answer": "E",
  "idea": "Look at the last digits",
  "how": "Look at the units column first. In $B + A$ the answer still ends in $A$, so adding $B$ changes nothing: that tells you $B$. Then use it in the second sum.",
  "steps": [
   "Look at the units column of $AB + CA = DA$: since $B + A$ ends in $A$ and $B$ is a single digit, $B$ must be $0$.",
   "Substitute $B = 0$ into $AB - CA = A$ to get $(10A + 0) - (10C + A) = A$, which simplifies to $8A = 10C$, or $4A = 5C$. Since $A$ and $C$ are nonzero single digits, this forces $A = 5$ and $C = 4$.",
   "Plug $A = 5$, $B = 0$, and $C = 4$ into $AB + CA = DA$ ($50 + 45$) to read off the digit $D$."
  ],
  "remember": "Begin with the units column. A digit that changes nothing is 0.",
  "solution": "From the puzzle equations, A = 5, C = 4, and D = 5 + 4 = 9."
 },
 {
  "n": 25,
  "topic": "Geometry & Spatial",
  "q": "A one-cubic-foot cube is cut into four pieces by three cuts parallel to the top face of the cube. The first cut is 1/2 foot from the top face. The second cut is 1/3 foot below the first cut, and the third cut is 1/17 foot below the second cut. From the top to the bottom the pieces are labeled A, B, C and D. The pieces are then glued together end to end in the order C, B, A, D to make a long solid as shown below. What is the total surface area of this solid in square feet?",
  "image": "amc8-2009/q25.png",
  "imageWidth": 575,
  "options": [
   "6",
   "7",
   "419/51",
   "158/17",
   "11"
  ],
  "answer": "E",
  "idea": "Look from each side",
  "how": "Count what you see from top and bottom, from the front and back, and from the two ends. For odd solids, add up the views from all six sides. Look at the tallest piece for the end views.",
  "steps": [
   "Start with the $1 \\times 1 \\times 1$ cube's original surface area of $6\\text{ sq ft}$, and note that each of the $3$ horizontal cuts creates $2$ new $1 \\times 1$ faces, giving the $4$ separated pieces a combined surface area of $6 + 3 \\times 2 = 12\\text{ sq ft}$.",
   "Compare the piece thicknesses: $A$ is $\\frac{1}{2}\\text{ ft}$ thick, while $B$ ($\\frac{1}{3}\\text{ ft}$), $C$ ($\\frac{1}{17}\\text{ ft}$), and $D$ ($1 - \\frac{1}{2} - \\frac{1}{3} - \\frac{1}{17}$) are all thinner than $A$ and together have thickness $1 - \\frac{1}{2} = \\frac{1}{2}\\text{ ft}$ (with $C$ thinner than $B$). When glued side by side in the order $C, B, A, D$, the $3$ joints cover both sides of $C$'s joint face, $B$'s joint face, and $D$'s joint face, hiding $2 \\times (\\text{thickness of } C + B + D) = 2 \\times \\frac{1}{2} = 1\\text{ sq ft}$.",
   "Subtract the hidden glued area ($1\\text{ sq ft}$) from the total surface area of the four separate pieces ($12\\text{ sq ft}$) to find the solid's total surface area."
  ],
  "remember": "For odd solids, add up the views from all six sides. Look at the tallest piece for the end views.",
  "solution": "The side area remains 4, the two ends total 2, and the 3 cuts add 3 * 2 = 6 square feet of exposed cross-sectional area. Total surface area = 4 + 2 + 6 = 11 square feet."
 }
]);
