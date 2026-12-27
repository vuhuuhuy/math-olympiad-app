addPaper("amc8-2007", [
{
 "n": 1,
 "topic": "Algebra & Word Problems",
 "q": "Theresa's parents have agreed to buy her tickets to see her favorite band if she spends an average of 10 hours per week helping around the house for 6 weeks. For the first 5 weeks she helps around the house for 8, 11, 7, 12 and 10 hours. How many hours must she work during the final week to earn the tickets?",
 "options": [
  "9",
  "10",
  "11",
  "12",
  "13"
 ],
 "answer": "D",
 "solution": "For the first 5 weeks Theresa works a total of 8 + 11 + 7 + 12 + 10 = 48 hours. She has promised to work 6 * 10 = 60 hours in total. Therefore, she must work 60 - 48 = 12 hours during the final week.",
 "idea": "Use the total you need",
 "hints": [
  "How many hours must she have after 6 weeks?",
  "An average of 10 for 6 weeks means a certain total. Compare it with what she has.",
  "Find the total needed, add her five weeks, and see what is missing."
 ],
 "image": "amc8-2007/q1.png",
 "imageWidth": 300,
 "steps": [
  "Find the total number of hours Theresa must work over all $6$ weeks to average $10$ hours per week: $6 \\times 10 = 60\\text{ hours}$.",
  "Add up the hours she already worked during the first $5$ weeks: $8 + 11 + 7 + 12 + 10 = 48\\text{ hours}$.",
  "Subtract the hours she has already worked from the $6$-week total needed ($60 - 48$) to find how many hours she must work in the final week."
 ],
 "remember": "Needed total − total so far = what is missing."
},
{
 "n": 2,
 "topic": "Algebra & Word Problems",
 "q": "Six-hundred fifty students were surveyed about their pasta preferences. The choices were lasagna, manicotti, ravioli and spaghetti. The results of the survey are displayed in the bar graph. What is the ratio of the number of students who preferred spaghetti to the number of students who preferred manicotti?",
 "options": [
  "2/5",
  "1/2",
  "5/4",
  "5/3",
  "5/2"
 ],
 "answer": "E",
 "solution": "The number of students who preferred spaghetti is 250, and the number who preferred manicotti is 100. The ratio is 250 / 100 = 5/2.",
 "idea": "Keep the order",
 "hints": [
  "Which two bars do you need? Which one comes first in the ratio?",
  "Read the two bars and write them as a fraction, in the order of the question.",
  "Put spaghetti over manicotti. Simplify by a number that divides both."
 ],
 "image": "amc8-2007/q2.png",
 "imageWidth": 300,
 "steps": [
  "Read the values from the bar graph for the two pastas asked about: $250$ students preferred spaghetti and $100$ students preferred manicotti.",
  "Write the ratio of spaghetti to manicotti as a fraction in the exact order requested: $\\frac{250}{100}$.",
  "Simplify $\\frac{250}{100}$ to lowest terms by dividing both the numerator and the denominator by their greatest common factor, $50$."
 ],
 "remember": "In a ratio, the order of the words is the order of the numbers."
},
{
 "n": 3,
 "topic": "Number Theory & Arithmetic",
 "q": "What is the sum of the two smallest prime factors of 250?",
 "options": [
  "2",
  "5",
  "7",
  "10",
  "12"
 ],
 "answer": "C",
 "solution": "The prime factorization of 250 is 2 * 5 * 5 * 5. The two smallest prime factors are 2 and 5. Their sum is 2 + 5 = 7.",
 "idea": "Break it into primes",
 "hints": [
  "What is a prime factor? Is 10 one of them?",
  "Split 250 into smaller and smaller factors, until all are prime.",
  "Divide by 2 first, then see what divides the rest. List each different prime once."
 ],
 "steps": [
  "Break $250$ down into prime factors starting with the smallest prime, $2$: $250 = 2 \\times 125$.",
  "Keep factoring $125$ using prime numbers: $125 = 5 \\times 25 = 5 \\times 5 \\times 5$, so $250 = 2 \\times 5^3$. Notice that the distinct prime factors of $250$ are $2$ and $5$.",
  "Add these two smallest prime factors together ($2 + 5$) to get your final answer."
 ],
 "remember": "A factor tree gives you all the prime factors. \"Different\" means list each once."
},
{
 "n": 4,
 "topic": "Counting & Probability",
 "q": "A haunted house has six windows. In how many ways can Georgie the Ghost enter the house by one window and leave by a different window?",
 "options": [
  "12",
  "15",
  "18",
  "30",
  "36"
 ],
 "answer": "D",
 "solution": "Georgie has 6 choices for the window to enter. After entering, Georgie has 5 remaining choices for the window to exit. Altogether, there are 6 * 5 = 30 different ways.",
 "idea": "Choice after choice",
 "hints": [
  "How many windows can he use to go in? And after that, to go out?",
  "Multiply the choices. The second choice has one window fewer.",
  "He may not use the same window again. So how many are left for each way in?"
 ],
 "image": "amc8-2007/q4.png",
 "imageWidth": 300,
 "steps": [
  "Count how many choices Georgie has to enter the house: there are $6$ different windows he can choose from.",
  "After choosing an entrance window, he must leave through a *different* window, so subtract $1$ from the total windows to see he has $6 - 1 = 5$ exit choices for each entrance.",
  "Multiply the number of entrance choices by the number of remaining exit choices ($6 \\times 5$) to find the total number of ways."
 ],
 "remember": "For two steps in a row, multiply. Take off what is no longer allowed."
},
{
 "n": 5,
 "topic": "Algebra & Word Problems",
 "q": "Chandler wants to buy a \\$500 mountain bike. For his birthday, his grandparents send him \\$50, his aunt sends him \\$35 and his cousin gives him \\$15. He earns \\$16 per week for his paper route. He will use all of his birthday money and all of the money he earns from his paper route. In how many weeks will he be able to buy the mountain bike?",
 "options": [
  "24",
  "25",
  "26",
  "27",
  "28"
 ],
 "answer": "B",
 "solution": "Chandler receives 50 + 35 + 15 = \\$100 for his birthday. He needs 500 - 100 = \\$400 more. At \\$16 per week, it will take 400 / 16 = 25 weeks to save enough money.",
 "idea": "What is still missing?",
 "hints": [
  "He already has some money. How much?",
  "Add the gifts, subtract from the price, then see how many weeks fill the gap.",
  "How much is missing after the gifts? How many times does \\$16 fit into it?"
 ],
 "steps": [
  "Add up all of Chandler's birthday money first: $\\$50 + \\$35 + \\$15 = \\$100$.",
  "Subtract his birthday money from the cost of the bike to find how much more money he needs to earn: $\\$500 - \\$100 = \\$400$.",
  "Divide the remaining amount needed by his weekly earnings ($400 \\div 16$) to find the number of weeks it will take."
 ],
 "remember": "First find what is missing, then divide by the amount per week."
},
{
 "n": 6,
 "topic": "Algebra & Word Problems",
 "q": "The average cost of a long-distance call in the USA in 1985 was 41 cents per minute, and the average cost of a long-distance call in the USA in 2005 was 7 cents per minute. Find the approximate percent decrease in the cost per minute of a long-distance call.",
 "options": [
  "7",
  "17",
  "34",
  "41",
  "80"
 ],
 "answer": "E",
 "solution": "The difference in cost per minute from 1985 to 2005 was 41 - 7 = 34 cents. The percent decrease is 100 * (34 / 41) ≈ 100 * (32 / 40) = 80%.",
 "idea": "Compare with the old price",
 "hints": [
  "What is the drop in cents? What do you compare it with?",
  "Percent decrease = drop ÷ old value. The answers are far apart, so round.",
  "Write the drop over the old price. Round both numbers to make an easy fraction."
 ],
 "image": "amc8-2007/q6.png",
 "imageWidth": 300,
 "steps": [
  "Find the amount of decrease in cost per minute by subtracting the $2005$ cost from the $1985$ cost: $41 - 7 = 34\\text{ cents}$.",
  "Set up the percent decrease fraction by dividing the decrease by the *original* $1985$ cost: $\\frac{34}{41} \\times 100\\%$.",
  "Since the problem asks for an *approximate* percent, notice that $34$ is close to $32$ and $41$ is close to $40$; evaluate $\\frac{32}{40} \\times 100\\%$ to find the closest percentage."
 ],
 "remember": "A percent change always uses the old value below. Look at the choices to see if rounding is enough."
},
{
 "n": 7,
 "topic": "Algebra & Word Problems",
 "q": "The average age of 5 people in a room is 30 years. An 18-year-old person leaves the room. What is the average age of the four remaining people?",
 "options": [
  "25",
  "26",
  "29",
  "33",
  "36"
 ],
 "answer": "D",
 "solution": "The sum of ages of all 5 people is 5 * 30 = 150. After the 18-year-old leaves, the sum of the remaining 4 people's ages is 150 - 18 = 132. The average age is 132 / 4 = 33 years.",
 "idea": "Turn averages into totals",
 "hints": [
  "What is the total age of all five people?",
  "Take the leaving person's age from the total. Then divide again. By how many?",
  "$5 \\times 30$, minus 18. How many people are still in the room?"
 ],
 "steps": [
  "Multiply the number of people by their average age to find the total sum of all $5$ ages: $5 \\times 30 = 150\\text{ years}$.",
  "Subtract the $18$-year-old person's age from the total sum to get the combined age of the $4$ remaining people: $150 - 18 = 132\\text{ years}$.",
  "Divide the new sum of ages by the number of people left in the room ($132 \\div 4$) to calculate the new average age."
 ],
 "remember": "Average → total → change it → new average."
},
{
 "n": 8,
 "topic": "Geometry & Spatial",
 "q": "In trapezoid ABCD, AD is perpendicular to DC, AD = AB = 3, and DC = 6. In addition, E is on DC, and BE is parallel to AD. Find the area of triangle BEC.",
 "options": [
  "3",
  "4.5",
  "6",
  "9",
  "18"
 ],
 "answer": "B",
 "solution": "ABED forms a square with side length 3. Subtracting DE = 3 from DC = 6 leaves EC = 3 for the base of triangle BEC. The area of triangle BEC is (1/2) * 3 * 3 = 4.5.",
 "idea": "Cut into two pieces",
 "hints": [
  "The line BE cuts the trapezoid. What are the two pieces?",
  "One piece is a square. That gives you two sides of the triangle.",
  "How long is DE? What is left for EC? How high is the triangle?"
 ],
 "image": "amc8-2007/q8.png",
 "imageWidth": 300,
 "steps": [
  "Look at quadrilateral $ABED$: since $AD \\perp DC$, $BE \\parallel AD$, and $AB \\parallel DC$ in trapezoid $ABCD$, $ABED$ is a rectangle, and because $AD = AB = 3$, it is a $3 \\times 3$ square with $DE = 3$ and $BE = 3$.",
  "Find the base $EC$ of $\\triangle BEC$ by subtracting $DE$ from the whole bottom side $DC$: $EC = 6 - 3 = 3$. Since $BE \\perp DC$, $\\triangle BEC$ is a right triangle with base $EC = 3$ and height $BE = 3$.",
  "Use the triangle area formula $\\text{Area} = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$ to compute $\\frac{1}{2} \\times 3 \\times 3$."
 ],
 "remember": "Mark the lengths you know, then subtract to find the rest."
},
{
 "n": 9,
 "topic": "Geometry & Spatial",
 "q": "To complete the grid below, each of the digits 1 through 4 must occur once in each row and once in each column. What number will occupy the lower right-hand square?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "cannot be determined"
 ],
 "answer": "B",
 "solution": "The number in row 2, column 4 must be 1 because row 2 contains 2 and 3, and column 4 contains 4. Similarly, above 1 must be 3. The lower right-hand square must therefore be 2.",
 "idea": "Look for the fullest line",
 "hints": [
  "You don't need to fill the whole grid. Which column has the square you want?",
  "Look for a square where three different digits are already seen in its row and column.",
  "In the last column, begin with the second row. Which digit is the only one possible there? Then go to the top."
 ],
 "image": "amc8-2007/q9.png",
 "imageWidth": 300,
 "steps": [
  "Focus on Column 4 (the rightmost column), where the lower right-hand square sits. Look at Row 2, Column 4: because Row 2 already contains $2$ and $3$ and Column 4 already contains $4$, the only digit left for Row 2, Column 4 is $1$.",
  "Move up to Row 1, Column 4 (directly above the $1$ you just placed). Using the digits already in Row 1 and Column 4, eliminate the impossible digits to see that Row 1, Column 4 must be $3$.",
  "Look at all three digits now placed in Column 4 ($3$ in Row 1, $1$ in Row 2, and $4$ in Row 3) and pick the single missing digit from $\\{1, 2, 3, 4\\}$ for the lower right-hand square."
 ],
 "remember": "In number grids, begin where only one digit fits."
},
{
 "n": 10,
 "topic": "Algebra & Word Problems",
 "q": "For any positive integer n, define [n] to be the sum of the positive factors of n. For example, [6] = 1 + 2 + 3 + 6 = 12. Find [[11]].",
 "options": [
  "13",
  "20",
  "24",
  "28",
  "30"
 ],
 "answer": "D",
 "solution": "First, calculate [11] = 1 + 11 = 12. Next, calculate [[11]] = [12] = 1 + 2 + 3 + 4 + 6 + 12 = 28.",
 "idea": "From the inside out",
 "hints": [
  "There are two pairs of brackets. Which one comes first?",
  "Find the inner result first. Then use the rule again on that number.",
  "Which numbers divide 11? Add them. Now list all the numbers that divide your result, in pairs."
 ],
 "steps": [
  "Work from the inside out by first finding $[11]$, the sum of all positive factors of $11$. Since $11$ is prime, its only positive factors are $1$ and $11$, giving $[11] = 1 + 11 = 12$.",
  "Substitute $12$ into the outer brackets so $[[11]]$ becomes $[12]$. List every positive factor pair of $12$: $1 \\times 12$, $2 \\times 6$, and $3 \\times 4$.",
  "Add all six positive factors of $12$ together ($1 + 2 + 3 + 4 + 6 + 12$) to find $[[11]]$."
 ],
 "remember": "Work from the inside out. List factors in pairs so that you miss none."
},
{
 "n": 11,
 "topic": "Geometry & Spatial",
 "q": "Tiles I, II, III and IV are translated so one tile coincides with each of the rectangles A, B, C and D. In the final arrangement, the two numbers on any side common to two adjacent tiles must be the same. Which of the tiles is translated to Rectangle C?",
 "options": [
  "I",
  "II",
  "III",
  "IV",
  "cannot be determined"
 ],
 "answer": "D",
 "solution": "Tile III has 0 on its bottom edge and 5 on its right edge, so it must be placed on D. Tile III has 1 on its left edge, and only Tile IV has 1 on its right edge. Therefore, Tile IV must be placed on C.",
 "idea": "Match the edges",
 "hints": [
  "The tiles may only slide, not turn. Which numbers must meet?",
  "Touching sides need equal numbers. Look for a tile with numbers that no other tile has. It must be at the edge.",
  "Which tile has a 0 below and a 5 on the right with no partner? Put it in the right corner. Which tile fits beside it?"
 ],
 "image": "amc8-2007/q11.png",
 "imageWidth": 300,
 "steps": [
  "Remember that *translation* slides tiles without rotating or flipping them, so every tile's top, bottom, left, and right edges stay fixed. Start with Rectangle D (bottom-right) and match its outer bottom and right numbers: Tile III has $0$ on its bottom edge and $5$ on its right edge, so Tile III must go into Rectangle D.",
  "Check the left edge of Tile III in Rectangle D—it has the number $1$. Because Rectangle C shares a vertical border directly to the left of Rectangle D, the tile placed in Rectangle C must have a $1$ on its *right* edge.",
  "Inspect the right edges of the remaining tiles (Tiles I, II, and IV) to identify the only tile with a $1$ on its right edge, which belongs in Rectangle C."
 ],
 "remember": "In matching puzzles, place the piece with the odd number out first."
},
{
 "n": 12,
 "topic": "Geometry & Spatial",
 "q": "A unit hexagram is composed of a regular hexagon of side length 1 and its 6 equilateral triangular extensions, as shown in the diagram. What is the ratio of the area of the extensions to the area of the original hexagon?",
 "options": [
  "1:1",
  "6:5",
  "3:2",
  "2:1",
  "3:1"
 ],
 "answer": "A",
 "solution": "Cutting the central hexagon into 6 congruent equilateral triangles shows that each exterior extension triangle is congruent to an interior triangle. Thus, the ratio of the area of the extensions to the area of the hexagon is 6:6 = 1:1.",
 "idea": "Cut into equal triangles",
 "hints": [
  "Can you cut the hexagon into triangles like the ones outside?",
  "Join the centre of the hexagon to its corners.",
  "How many triangles are inside? How many are outside? Are they the same size?"
 ],
 "image": "amc8-2007/q12.png",
 "imageWidth": 300,
 "steps": [
  "Draw the three main diagonals through the center of the regular hexagon of side length $1$ to split the inside of the hexagon into $6$ congruent equilateral triangles, each with side length $1$.",
  "Compare one of the $6$ triangular extensions outside the hexagon to one of the $6$ triangles inside the hexagon: both are equilateral triangles of side length $1$, so all $12$ triangles have the exact same area.",
  "Count how many congruent unit equilateral triangles make up the extensions ($6$) and how many make up the original hexagon ($6$), then write and simplify the ratio $6 : 6$."
 ],
 "remember": "A regular hexagon is six equal triangles."
},
{
 "n": 13,
 "topic": "Algebra & Word Problems",
 "q": "Sets A and B, shown in the Venn diagram, have the same number of elements. Their union has 2007 elements and their intersection has 1001 elements. Find the number of elements in A.",
 "options": [
  "503",
  "1006",
  "1504",
  "1507",
  "1510"
 ],
 "answer": "C",
 "solution": "Let x be the number of elements in each set. By the inclusion-exclusion principle, |A U B| = 2x - |A ∩ B|. Thus, 2007 = 2x - 1001 -> 2x = 3008 -> x = 1504.",
 "idea": "Count the overlap once",
 "hints": [
  "If you add the two sets, which elements are counted twice?",
  "Both sets together = union + overlap. And the two sets are equally big.",
  "Add 2007 and 1001. This is the size of two equal sets."
 ],
 "image": "amc8-2007/q13.png",
 "imageWidth": 300,
 "steps": [
  "Let $x$ be the number of elements in set $A$. Because sets $A$ and $B$ have the same number of elements, set $B$ also has $x$ elements.",
  "Use the Inclusion-Exclusion Principle for two sets: $|A \\cup B| = |A| + |B| - |A \\cap B|$. Substitute the given values to set up the equation $2007 = x + x - 1001$, or $2007 = 2x - 1001$.",
  "Solve for $x$ by first adding $1001$ to $2007$ ($2007 + 1001 = 3008$), and then dividing that sum by $2$."
 ],
 "remember": "A + B = union + overlap."
},
{
 "n": 14,
 "topic": "Geometry & Spatial",
 "q": "The base of isosceles triangle ABC is 24 and its area is 60. What is the length of one of the congruent sides?",
 "options": [
  "5",
  "8",
  "13",
  "14",
  "18"
 ],
 "answer": "C",
 "solution": "Area = (1/2) * base * height -> 60 = (1/2) * 24 * h -> h = 5. The altitude splits the base into two equal segments of 12. Using the Pythagorean theorem, the side length is sqrt(5^2 + 12^2) = 13.",
 "idea": "Cut it in half",
 "hints": [
  "You need a side but you know the area. What can you find first?",
  "Find the height from the area. The height cuts the triangle into two equal right triangles.",
  "Which height gives area 60 with base 24? How long is half the base? Now use Pythagoras."
 ],
 "steps": [
  "Use the triangle area formula $\\text{Area} = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$ to find the height $h$: $60 = \\frac{1}{2} \\times 24 \\times h$, which gives $12h = 60$, so $h = 5$.",
  "Draw the altitude to the base of length $24$. In an isosceles triangle, this altitude splits the base into two equal halves of length $24 \\div 2 = 12$, forming two right triangles with legs $5$ and $12$.",
  "Apply the Pythagorean Theorem ($a^2 + b^2 = c^2$) with legs $a = 5$ and $b = 12$ to calculate $\\sqrt{5^2 + 12^2}$ and find the congruent side length."
 ],
 "remember": "The height of an isosceles triangle cuts the base in half."
},
{
 "n": 15,
 "topic": "Algebra & Word Problems",
 "q": "Let a, b and c be numbers with 0 < a < b < c. Which of the following is impossible?",
 "options": [
  "a + c < b",
  "a * b < c",
  "a + b < c",
  "a * c < b",
  "b / c = a"
 ],
 "answer": "A",
 "solution": "Since 0 < a and b < c, adding the inequalities gives b < a + c. Therefore, a + c < b is impossible.",
 "idea": "Try easy numbers",
 "hints": [
  "$a$, $b$, $c$ can be fractions too. Can you make each statement true?",
  "Look for an example for each choice. If you find one, that choice is possible.",
  "Try $a = \\frac12$ and also $a = 1$. Then look at the first one: $c$ is already bigger than $b$. What if you add something?"
 ],
 "steps": [
  "Break $0 < a < b < c$ into separate facts: $a, b, c$ are all positive ($a > 0$), and $c$ is strictly greater than $b$ ($c > b$). Remember that $a, b, c$ do not have to be whole numbers—they can be fractions.",
  "Test sample values such as $a = \\frac{1}{4}, b = 2, c = 4$ (and $a = \\frac{1}{2}, b = 2, c = 4$) to see that $ab < c$, $a + b < c$, $ac < b$, and $\\frac{b}{c} = a$ can all be true. Then examine the remaining choice using algebra: since $c > b$ and $a > 0$, adding $a$ to $c$ guarantees that $a + c > b$.",
  "Compare the guaranteed inequality $a + c > b$ against the options to select the statement that directly contradicts it and is therefore impossible."
 ],
 "remember": "\"Impossible\" means no example works. Try numbers below 1 as well."
},
{
 "n": 16,
 "topic": "Geometry & Spatial",
 "q": "Amanda Reckonwith draws five circles with radii 1, 2, 3, 4 and 5. Then for each circle she plots the point (C, A), where C is its circumference and A is its area. Which of the following could be her graph?",
 "options": [
  "Graph A",
  "Graph B",
  "Graph C",
  "Graph D",
  "Graph E"
 ],
 "answer": "A",
 "solution": "Circumference C = 2*pi*r and Area A = pi*r^2 = C^2 / (4*pi). This defines an increasing quadratic parabola passing through the origin, which is shown in Graph A.",
 "idea": "Watch the jumps",
 "hints": [
  "Work out a few points. How do circumference and area grow?",
  "The circumference grows in equal steps. Does the area grow in equal steps too?",
  "Find the areas for radius 1, 2, 3 without $\\pi$: $1, 4, 9$. What do the jumps look like?"
 ],
 "image": "amc8-2007/q16.png",
 "imageWidth": 600,
 "steps": [
  "Calculate the circumference $C = 2\\pi r$ and area $A = \\pi r^2$ for the first few radii: for $r = 1$, $(C, A) = (2\\pi, \\pi)$; for $r = 2$, $(C, A) = (4\\pi, 4\\pi)$; for $r = 3$, $(C, A) = (6\\pi, 9\\pi)$.",
  "Write $A$ directly in terms of $C$: since $r = \\frac{C}{2\\pi}$, substituting into $A = \\pi r^2$ gives $A = \\pi \\left(\\frac{C}{2\\pi}\\right)^2 = \\frac{C^2}{4\\pi}$. Notice that as $C$ increases by steady steps of $2\\pi$, $A$ increases faster and faster ($\\pi, 4\\pi, 9\\pi, 16\\pi, 25\\pi$), forming an upward-curving parabola starting at $(0, 0)$.",
  "Match this upward-curving pattern (where the vertical gaps between consecutive points grow larger and larger) to the correct graph among the choices."
 ],
 "remember": "If the side steps are equal but the upward jumps grow, the graph bends upward."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "A mixture of 30 liters of paint is 25% red tint, 30% yellow tint and 45% water. Five liters of yellow tint are added to the original mixture. What is the percent of yellow tint in the new mixture?",
 "options": [
  "25",
  "35",
  "40",
  "45",
  "50"
 ],
 "answer": "C",
 "solution": "Original yellow tint = 0.30 * 30 = 9 liters. After adding 5 liters, yellow tint = 14 liters and total mixture = 35 liters. Percentage = 14 / 35 = 2/5 = 40%.",
 "idea": "The total changes too",
 "hints": [
  "Adding yellow changes two things. Which two?",
  "Find the litres of yellow, not the percents. Then make a new fraction.",
  "How many litres of yellow at the start? Add 5 to it, and add 5 to the total as well."
 ],
 "image": "amc8-2007/q17.png",
 "imageWidth": 300,
 "steps": [
  "Find the amount of yellow tint in the original $30\\text{-liter}$ mixture: $30\\% \\text{ of } 30 = 0.30 \\times 30 = 9\\text{ liters}$.",
  "Update both the yellow tint and the total volume after adding $5\\text{ liters}$ of yellow tint: the new yellow tint is $9 + 5 = 14\\text{ liters}$, and the new total mixture is $30 + 5 = 35\\text{ liters}$.",
  "Divide the new yellow tint by the new total volume ($\\frac{14}{35}$), simplify the fraction, and multiply by $100\\%$ to express it as a percent."
 ],
 "remember": "If you add to a part, you also add to the whole."
},
{
 "n": 18,
 "topic": "Number Theory & Arithmetic",
 "q": "The product of the two 99-digit numbers 303,030,303,...,030,303 and 505,050,505,...,050,505 has thousands digit A and units digit B. What is the sum of A and B?",
 "options": [
  "3",
  "5",
  "6",
  "8",
  "10"
 ],
 "answer": "D",
 "solution": "To find A and B, consider the trailing digits: 303 * 505 = 153015. The thousands digit A is 3, and the units digit B is 5. Sum A + B = 3 + 5 = 8.",
 "idea": "Only the end matters",
 "hints": [
  "Do you need the whole product? Which digits decide the last four?",
  "The last four digits of a product depend only on the last four digits of each number.",
  "Multiply $303 \\times 505$. Read off the thousands digit and the units digit."
 ],
 "steps": [
  "Realize that digits to the left of the ten-thousands place never affect the last four digits (thousands, hundreds, tens, and units) of a product. So you only need to multiply the last four digits of each number: $0303$ ($303$) and $0505$ ($505$).",
  "Compute that trailing product carefully: $303 \\times 505 = 303 \\times (500 + 5) = 151{,}500 + 1{,}515 = 153{,}015$.",
  "Identify the thousands digit $A$ and the units digit $B$ from the end of $153{,}015$, then add $A + B$ together."
 ],
 "remember": "For the last digits of a product, work with only the last digits."
},
{
 "n": 19,
 "topic": "Geometry & Spatial",
 "q": "Pick two consecutive positive integers whose sum is less than 100. Square both of those integers and then find the difference of the squares. Which of the following could be the difference?",
 "options": [
  "2",
  "64",
  "79",
  "96",
  "131"
 ],
 "answer": "C",
 "solution": "The difference of the squares of consecutive integers is (n+1)^2 - n^2 = 2n + 1 = n + (n+1), which equals their sum. The sum must be an odd number less than 100. Choice 79 is the only odd number less than 100.",
 "idea": "Try small examples",
 "hints": [
  "Take 3 and 4. What is the difference of their squares? What is their sum?",
  "Try more pairs and look for a rule.",
  "Is the difference odd or even? How does it compare with the sum? How big may the sum be?"
 ],
 "steps": [
  "Represent the two consecutive positive integers as $n$ and $n + 1$, noting that their sum $n + (n + 1) = 2n + 1$ must be less than $100$.",
  "Apply the Difference of Squares identity, $a^2 - b^2 = (a - b)(a + b)$, to $(n + 1)^2 - n^2$: since $(n + 1) - n = 1$, the difference simplifies to $1 \\times ((n + 1) + n) = 2n + 1$. Thus, the difference of their squares equals their sum, which is always an odd integer less than $100$.",
  "Check the five answer choices and choose the only number that is both odd and less than $100$."
 ],
 "remember": "The difference of two squares in a row equals the sum of the two numbers."
},
{
 "n": 20,
 "topic": "Algebra & Word Problems",
 "q": "Before district play, the Unicorns had won 45% of their basketball games. During district play, they won six more games and lost two, to finish the season having won half their games. How many games did the Unicorns play in all?",
 "options": [
  "48",
  "50",
  "52",
  "54",
  "60"
 ],
 "answer": "A",
 "solution": "Let n be the number of games played before district play. 0.45n + 6 = 0.5(n + 8) -> 0.45n + 6 = 0.5n + 4 -> 0.05n = 2 -> n = 40. Total games played = 40 + 8 = 48.",
 "idea": "Compare with half",
 "hints": [
  "After the last 8 games they have won exactly half. How far below half were they before?",
  "In the last games they won 6 and lost 2. So how many wins above half did they gain?",
  "$45\\%$ is $5\\%$ below half. How many games is that $5\\%$? Find the earlier games, then add the last ones."
 ],
 "image": "amc8-2007/q20.png",
 "imageWidth": 300,
 "steps": [
  "Let $n$ be the number of games played before district play. Then the Unicorns had won $0.45n$ games before district play and played $6 + 2 = 8$ games during district play, making the final total $n + 8$ games.",
  "Set up an equation showing that final wins equal half ($0.5$) of final total games: $0.45n + 6 = 0.5(n + 8)$. Expand the right side to get $0.45n + 6 = 0.5n + 4$, then solve for $n$ ($0.05n = 2$, so $n = 40$).",
  "Remember the question asks for the total number of games played *in all*, so add the $8$ district games to $n$ ($40 + 8$)."
 ],
 "remember": "Measure from \"half\": see how many games below or above, then match it with the percent."
},
{
 "n": 21,
 "topic": "Counting & Probability",
 "q": "Two cards are dealt from a deck of four red cards labeled A, B, C, D and four green cards labeled A, B, C, D. A winning pair is two of the same color or two of the same letter. What is the probability of drawing a winning pair?",
 "options": [
  "2/7",
  "3/8",
  "1/2",
  "4/7",
  "5/8"
 ],
 "answer": "D",
 "solution": "After the first card is drawn, 7 cards remain. Exactly 3 cards have the same color, and 1 card has the same letter but a different color. Thus, 4 of the 7 remaining cards form a winning pair. Probability = 4/7.",
 "idea": "The first card doesn't matter",
 "hints": [
  "Suppose the first card is red A. Does it matter which one it was?",
  "Look at the cards that are left. Which ones make a winning pair?",
  "How many cards are left? How many have the same colour? How many have the same letter?"
 ],
 "steps": [
  "Notice that the deck has $8$ cards total, and by symmetry it does not matter which card is dealt first—suppose the first card is Red A.",
  "Count how many of the $8 - 1 = 7$ remaining cards form a winning pair with Red A: there are $3$ other red cards (Red B, Red C, Red D) that match its color, plus $1$ green card with the same letter (Green A) that matches its letter.",
  "Add the two groups of winning second cards ($3 + 1$) and divide by the $7$ remaining cards to form the probability fraction."
 ],
 "remember": "By symmetry, fix the first card and look only at the second."
},
{
 "n": 22,
 "topic": "Algebra & Word Problems",
 "q": "A lemming sits at a corner of a square with side length 10 meters. The lemming runs 6.2 meters along a diagonal toward the opposite corner. It stops, makes a 90° right turn and runs 2 more meters. A scientist measures the shortest distance between the lemming and each side of the square. What is the average of these four distances in meters?",
 "options": [
  "2",
  "4.5",
  "5",
  "6.2",
  "7"
 ],
 "answer": "C",
 "solution": "For any point inside a square of side 10, the sum of the horizontal distances to opposite sides is 10 and the sum of the vertical distances is 10. Total sum of all 4 distances = 20 meters. Average = 20 / 4 = 5 meters.",
 "idea": "Opposite sides together",
 "hints": [
  "Do you need to know where it stops? Try with the centre of the square.",
  "Look at the distance to the left side and to the right side together. What is the sum?",
  "What is the sum for the top and bottom? Add all four and divide."
 ],
 "steps": [
  "Verify that the lemming stays inside the $10\\text{ m} \\times 10\\text{ m}$ square: the diagonal has length $10\\sqrt{2} \\approx 14.14\\text{ m}$, and after walking $6.2\\text{ m}$ along the diagonal, the lemming is about $6.2 / \\sqrt{2} \\approx 4.38\\text{ m}$ from the nearest sides, so turning $90^\\circ$ right and walking $2\\text{ m}$ keeps it strictly inside the square.",
  "Use the invariant property of any point inside a $10\\text{ m} \\times 10\\text{ m}$ square: the distance to the left side plus the distance to the right side always equals $10\\text{ m}$, and the distance to the top side plus the distance to the bottom side also equals $10\\text{ m}$. Add those pairs to find the sum of all four distances: $10 + 10 = 20\\text{ m}$.",
  "Divide the total sum of the four distances by $4$ ($20 \\div 4$) to find the average distance."
 ],
 "remember": "Inside a square, distances to opposite sides always add up to the side."
},
{
 "n": 23,
 "topic": "Geometry & Spatial",
 "q": "What is the area of the shaded pinwheel shown in the 5x5 grid?",
 "options": [
  "4",
  "6",
  "8",
  "10",
  "12"
 ],
 "answer": "B",
 "solution": "Total grid area = 25. The four unshaded triangles each have a base of 3 and altitude of 2.5, giving a total area of 4 * (1/2 * 3 * 2.5) = 15. The 4 corner squares have area 4. Shaded pinwheel area = 25 - 15 - 4 = 6.",
 "idea": "Subtract the white part",
 "hints": [
  "The pinwheel is awkward. Is the white part simpler?",
  "Area of the grid − white part. The white part is made of four equal pieces and the corners.",
  "Take one white triangle: how long is its base and how far is it to the centre? Multiply by four, and don't forget the corners."
 ],
 "image": "amc8-2007/q23.png",
 "imageWidth": 300,
 "steps": [
  "Find the total area of the $5 \\times 5$ grid: $5 \\times 5 = 25$ square units.",
  "Split the unshaded region around the pinwheel into easy shapes: there are $4$ unshaded $1 \\times 1$ corner squares (total area $4 \\times 1 = 4$) and $4$ congruent unshaded triangles, each with a base of $3$ (between two corner squares) and a height of $2.5$ (reaching the center of the $5 \\times 5$ grid). Calculate the total area of the $4$ unshaded triangles: $4 \\times \\left(\\frac{1}{2} \\times 3 \\times 2.5\\right) = 15$.",
  "Subtract the area of the $4$ corner squares and the $4$ unshaded triangles from the total grid area ($25 - 4 - 15$) to find the shaded pinwheel's area."
 ],
 "remember": "If the shaded part is complicated, find the unshaded part."
},
{
 "n": 24,
 "topic": "Counting & Probability",
 "q": "A bag contains four pieces of paper, each labeled with one of the digits 1, 2, 3 or 4, with no repeats. Three of these pieces are drawn, one at a time without replacement, to construct a three-digit number. What is the probability that the three-digit number is a multiple of 3?",
 "options": [
  "1/4",
  "1/3",
  "1/2",
  "2/3",
  "3/4"
 ],
 "answer": "C",
 "solution": "A number is a multiple of 3 if its digit sum is a multiple of 3. For three drawn digits from {1,2,3,4}, the digit sum is a multiple of 3 when the remaining digit in the bag is 1 or 4. Probability = 2/4 = 1/2.",
 "idea": "Which one stays in the bag?",
 "hints": [
  "When is a number a multiple of 3?",
  "Only the digit sum matters, not the order. Taking three is the same as leaving one.",
  "All four digits add up to 10. Which digit may stay behind so that the rest is a multiple of 3?"
 ],
 "steps": [
  "Recall the divisibility rule for $3$: a number is a multiple of $3$ if and only if the sum of its digits is a multiple of $3$ (so the order of the three drawn digits does not matter).",
  "Focus on which *one* digit from $\\{1, 2, 3, 4\\}$ stays behind in the bag. Since $1 + 2 + 3 + 4 = 10$, the sum of the three drawn digits is $10 - (\\text{leftover digit})$. Check all $4$ cases: leaving $1$ gives $10 - 1 = 9$ (multiple of $3$); leaving $2$ gives $8$; leaving $3$ gives $7$; leaving $4$ gives $6$ (multiple of $3$).",
  "Count how many of the $4$ equally likely leftover digits give a multiple of $3$ ($2$ out of $4$) and simplify the fraction $\\frac{2}{4}$."
 ],
 "remember": "Multiple of 3 means the digit sum is a multiple of 3. Count what is left out."
},
{
 "n": 25,
 "topic": "Counting & Probability",
 "q": "On the dart board shown in the figure, the outer circle has radius 6 and the inner circle has radius 3. Three radii divide each circle into three congruent regions, with point values shown. The probability that a dart will hit a given region is proportional to the area of the region. When two darts hit this board, the score is the sum of the point values in the regions. What is the probability that the score is odd?",
 "options": [
  "17/36",
  "35/72",
  "1/2",
  "37/72",
  "19/36"
 ],
 "answer": "B",
 "solution": "Total area = 36*pi. Each inner region has area 3*pi (probability 1/12) and each outer region has area 9*pi (probability 1/4). P(1) = 1/4 + 1/4 + 1/12 = 7/12 and P(2) = 5/12. Probability of an odd sum = P(1)*P(2) + P(2)*P(1) = (7/12)*(5/12) + (5/12)*(7/12) = 70/144 = 35/72.",
 "idea": "One odd, one even",
 "hints": [
  "For an odd score, what must the two darts be?",
  "Find the chance of an odd number with one dart, from the areas. Then combine two darts.",
  "How big is an inner part compared with the whole board? And an outer part? Add the parts with 1. Then think: odd first or odd second."
 ],
 "image": "amc8-2007/q25.png",
 "imageWidth": 300,
 "steps": [
  "Find the area probabilities of the board's regions. The outer circle has area $\\pi \\cdot 6^2 = 36\\pi$, and the inner circle has area $\\pi \\cdot 3^2 = 9\\pi$ (leaving $36\\pi - 9\\pi = 27\\pi$ for the outer ring). Dividing each into $3$ congruent sectors gives each inner sector area $3\\pi$ (probability $\\frac{3\\pi}{36\\pi} = \\frac{1}{12}$) and each outer sector area $9\\pi$ (probability $\\frac{9\\pi}{36\\pi} = \\frac{1}{4}$).",
  "Sum the probabilities of the regions labeled $1$ (two outer sectors and one inner sector): $P(1) = \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{12} = \\frac{7}{12}$, so $P(2) = 1 - \\frac{7}{12} = \\frac{5}{12}$. To get an *odd* sum from two darts, one must hit $1$ and the other must hit $2$, giving two cases: $(1, 2)$ or $(2, 1)$.",
  "Calculate and add the probabilities of both cases, $\\left(\\frac{7}{12} \\times \\frac{5}{12}\\right) + \\left(\\frac{5}{12} \\times \\frac{7}{12}\\right)$, then simplify the resulting fraction."
 ],
 "remember": "Odd sum = one odd and one even. There are two orders, so count both."
}
]);
