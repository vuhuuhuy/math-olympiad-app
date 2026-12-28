addPaper("amc8-2002", [
{
 "n": 1,
 "topic": "Geometry & Spatial",
 "q": "A circle and two distinct lines are drawn on a sheet of paper. What is the largest possible number of points of intersection of these figures?",
 "options": [
  "2",
  "3",
  "4",
  "5",
  "6"
 ],
 "answer": "D",
 "solution": "Two distinct lines can intersect each other in at most $1$ point. A straight line can intersect a circle in at most $2$ points, so two lines can intersect the circle in at most $2 \\times 2 = 4$ points. The maximum possible number of intersection points is $1 + 4 = 5$. This maximum can be achieved if the two lines intersect each other outside or inside the circle and each line cuts through the circle at two distinct points.",
 "idea": "Count pair by pair",
 "hints": [
  "There are three figures. Which pairs of them can cross?",
  "For each pair, ask: what is the most times they can cross?",
  "How often can two lines cross? How often can one line cut a circle? Count the second one for each line, then add."
 ],
 "steps": [
  "Determine the maximum number of times two distinct lines can intersect: at most $1$ point.",
  "Determine the maximum number of times a single line can intersect a circle: at most $2$ points. For two lines, that gives at most $2 \\times 2 = 4$ intersection points with the circle.",
  "Add the maximum line-line intersections ($1$) and line-circle intersections ($4$)."
 ],
 "remember": "Count crossings one pair at a time, then add."
},
{
 "n": 2,
 "topic": "Counting & Probability",
 "q": "How many different combinations of \\$5 bills and \\$2 bills can be used to make a total of \\$17? Order does not matter in this problem.",
 "options": [
  "2",
  "3",
  "4",
  "5",
  "6"
 ],
 "answer": "A",
 "solution": "Let $f$ be the number of \\$5 bills and $t$ be the number of \\$2 bills, where $f, t \\ge 0$ are integers. We need $5f + 2t = 17$, so $2t = 17 - 5f$. Since $2t$ is even, $17 - 5f$ must be even, which means $5f$ must be odd, so $f$ must be an odd integer.\n• If $f = 1$: $5(1) + 2t = 17 \\implies 2t = 12 \\implies t = 6$. (1 five-dollar bill and 6 two-dollar bills: $5 + 12 = 17$)\n• If $f = 3$: $5(3) + 2t = 17 \\implies 2t = 2 \\implies t = 1$. (3 five-dollar bills and 1 two-dollar bill: $15 + 2 = 17$)\n• If $f \\ge 5$: $5(5) = 25 > 17$, which is too large.\nThus, there are exactly $2$ combinations.",
 "idea": "Try each number of the bigger bill",
 "hints": [
  "How many \\$5 bills could there be? There are only a few possibilities.",
  "For each number of \\$5 bills, check whether the rest can be made from \\$2 bills.",
  "Try 0, 1, 2 and 3 five-dollar bills. What must be true about the rest?"
 ],
 "steps": [
  "Set up the equation $5f + 2t = 17$, where $f$ and $t$ are non-negative integers.",
  "Since $2t$ and $17 - 5f$ must both be even, $5f$ must be odd, meaning $f$ can only be an odd integer ($1$ or $3$).",
  "Test $f = 1$ (gives $t = 6$) and $f = 3$ (gives $t = 1$). Count the number of valid solutions."
 ],
 "remember": "Begin with the biggest coin or bill. There are fewer cases to test."
},
{
 "n": 3,
 "topic": "Algebra & Word Problems",
 "q": "What is the smallest possible average of four distinct positive even integers?",
 "options": [
  "3",
  "4",
  "5",
  "6",
  "7"
 ],
 "answer": "C",
 "solution": "To minimize the average of four distinct positive even integers, we must choose the four smallest distinct positive even integers. These are $2, 4, 6,$ and $8$. Their sum is $2 + 4 + 6 + 8 = 20$. The average is $20 / 4 = 5$.",
 "idea": "Choose the smallest ones",
 "hints": [
  "\"Smallest average\" means the smallest total. Which numbers should you pick?",
  "Read the words carefully: distinct, positive, even. Is 0 positive?",
  "Write the first four positive even numbers. Can you see the average without adding?"
 ],
 "steps": [
  "To make the average as small as possible, pick the four smallest possible positive even integers.",
  "The four smallest distinct positive even numbers are $2, 4, 6,$ and $8$.",
  "Add these numbers ($2 + 4 + 6 + 8 = 20$) and divide by $4$ to find the average."
 ],
 "remember": "The average of evenly spaced numbers is the number in the middle."
},
{
 "n": 4,
 "topic": "Number Theory & Arithmetic",
 "q": "The year 2002 is a palindrome (a number that reads the same from left to right as it does from right to left). What is the product of the digits of the next year after 2002 that is a palindrome?",
 "options": [
  "0",
  "4",
  "9",
  "16",
  "25"
 ],
 "answer": "B",
 "solution": "A four-digit palindrome has the form $ABBA$. In the 2000s, the first digit $A$ is $2$, so the last digit must also be $2$, making the year of the form $2BB2$. The year 2002 corresponds to $B = 0$. The next possible palindrome in the 2000s is obtained by setting $B = 1$, giving the year $2112$. The product of its digits is $2 \\times 1 \\times 1 \\times 2 = 4$.",
 "idea": "Fix the outside digits",
 "hints": [
  "A palindrome looks like ABBA. Which digit is at both ends in the years 2000 to 2999?",
  "Only the two middle digits can change, and they must be equal.",
  "2002 has 0 in the middle. What is the next middle digit? Write the year, then multiply its digits."
 ],
 "steps": [
  "Note that a four-digit palindrome in the 2000s must have the form $2BB2$, because the thousands digit is $2$.",
  "The year $2002$ has $B = 0$. The very next integer value for $B$ is $1$, giving the year $2112$.",
  "Multiply the digits of $2112$: $2 \\times 1 \\times 1 \\times 2$."
 ],
 "remember": "For palindromes, fill the outside first. The middle digits then come in pairs."
},
{
 "n": 5,
 "topic": "Number Theory & Arithmetic",
 "q": "Carlos Montado was born on Saturday, November 9, 2002. On what day of the week will Carlos be $706$ days old?",
 "options": [
  "Monday",
  "Wednesday",
  "Friday",
  "Saturday",
  "Sunday"
 ],
 "answer": "C",
 "solution": "Days of the week repeat every $7$ days. We find the remainder when $706$ is divided by $7$:\n$706 = 7 \\times 100 + 6$.\nSince the remainder is $6$, the day of the week will be $6$ days after Saturday (or equivalently, $1$ day before Saturday). Six days after Saturday is Friday.",
 "idea": "Only the remainder matters",
 "hints": [
  "After 7 days it is Saturday again. What about after 70 days?",
  "Whole weeks change nothing. Take them away and see how many days are left.",
  "Which multiple of 7 is close to 706? Count on from Saturday by the days left over."
 ],
 "steps": [
  "Days of the week cycle every $7$ days. Divide $706$ by $7$ to find the quotient and remainder: $706 = 7 \\times 100 + 6$.",
  "A remainder of $6$ means advancing $6$ days forward from Saturday (or equivalently, stepping $1$ day backward).",
  "Count $6$ days forward (or $1$ day backward) from Saturday to find the day of the week."
 ],
 "remember": "For days of the week, divide by 7 and use only the remainder."
},
{
 "n": 6,
 "topic": "Geometry & Spatial",
 "q": "A birdbath is designed to overflow so that it will be self-cleaning. Water flows in at the rate of $20$ milliliters per minute and drains at the rate of $18$ milliliters per minute. One of these graphs shows the volume of water in the birdbath during the filling time and continuing into the overflow time. Which one is it?",
 "options": [
  "Graph A",
  "Graph B",
  "Graph C",
  "Graph D",
  "Graph E"
 ],
 "answer": "A",
 "solution": "During the filling phase, water enters at $20\\text{ mL/min}$ and drains at $18\\text{ mL/min}$, giving a net gain of $20 - 18 = 2\\text{ mL/min}$. Because the net rate of increase is constant, the volume increases linearly with a positive slope (a straight line sloping upward). Once the birdbath reaches its maximum capacity and begins to overflow, any excess water spills over, keeping the volume constant at capacity (a horizontal line). Graph A shows a steady linear rise followed by a flat, horizontal line.",
 "idea": "Tell the story of the graph",
 "hints": [
  "What happens to the water at first? What happens when the birdbath is full?",
  "Water comes in faster than it goes out, always at the same speed. What kind of line shows steady growth?",
  "After it is full, does the volume still change? What does a graph look like when nothing changes?"
 ],
 "image": "amc8-2002/q6.png",
 "imageWidth": 900,
 "steps": [
  "While filling, the net inflow rate is $20 - 18 = 2\\text{ mL/min}$, which is a constant positive rate. This means the graph must start with a straight line sloping upward.",
  "Once the birdbath is full and starts to overflow, the total volume of water cannot increase anymore; it stays constant at full capacity.",
  "A constant volume over time is represented by a horizontal flat line. Find the graph that slopes steadily upward and then becomes horizontal."
 ],
 "remember": "Steady growth is a straight sloping line. No change is a flat line."
},
{
 "n": 7,
 "topic": "Algebra & Word Problems",
 "q": "The students in Mrs. Sawyer's class were asked to do a taste test of five kinds of candy. Each student chose one kind of candy. A bar graph of their preferences is shown. What percent of her class chose candy E?",
 "options": [
  "5",
  "12",
  "15",
  "16",
  "20"
 ],
 "answer": "E",
 "solution": "Reading the frequencies from the bar graph for candies A, B, C, D, and E:\n• Candy A: $6$ students\n• Candy B: $8$ students\n• Candy C: $4$ students\n• Candy D: $2$ students\n• Candy E: $5$ students\nThe total number of students in the class is $6 + 8 + 4 + 2 + 5 = 25$ students. The percentage of students who chose candy E is $\\frac{5}{25} = \\frac{1}{5} = 20\\%$.",
 "idea": "Part over whole",
 "hints": [
  "To find a percent you need two numbers: the part and the whole. Is the whole given?",
  "Read every bar to find the number of students in the class.",
  "Write candy E's bar over the total. Change the fraction so the bottom is 100."
 ],
 "image": "amc8-2002/q7.png",
 "imageWidth": 600,
 "steps": [
  "Read the height of each bar on the graph: $A = 6$, $B = 8$, $C = 4$, $D = 2$, $E = 5$.",
  "Add the counts together to find the total number of students in the class: $6 + 8 + 4 + 2 + 5 = 25$.",
  "Divide the count for candy E ($5$) by the total ($25$) and convert to a percent: $\\frac{5}{25} \\times 100\\%$."
 ],
 "remember": "Percent = part ÷ whole. Check that you really have the whole."
},
{
 "n": 8,
 "topic": "Algebra & Word Problems",
 "q": "Problems 8, 9 and 10 use the data found in the accompanying paragraph and table: Juan organizes the stamps in his collection by country and by the decade in which they were issued. The prices he paid for them at a stamp shop were: Brazil and France, $6¢$ each; Peru, $4¢$ each; and Spain, $5¢$ each. (Brazil and Peru are South American countries, and France and Spain are in Europe.) How many of his European stamps were issued in the '80s?",
 "options": [
  "9",
  "15",
  "18",
  "24",
  "42"
 ],
 "answer": "D",
 "solution": "The European countries are France and Spain. In the '80s column of the table:\n• France: $15$ stamps\n• Spain: $9$ stamps\nThe total number of European stamps issued in the '80s is $15 + 9 = 24$.",
 "idea": "Find the right row and column",
 "hints": [
  "Which countries in the table are in Europe?",
  "Use the row for the country and the column for the decade. They meet in one box.",
  "Put a finger on the '80s column. Read the boxes for the European countries only."
 ],
 "image": "amc8-2002/q8.png",
 "imageWidth": 600,
 "steps": [
  "Identify the European countries from the description: France and Spain.",
  "Look at the '80s column in the table for those two rows: France has $15$ and Spain has $9$.",
  "Add the two values: $15 + 9$."
 ],
 "remember": "In a table, mark the rows and columns you need before you read any number."
},
{
 "n": 9,
 "topic": "Algebra & Word Problems",
 "q": "His South American stamps issued before the '70s cost him",
 "options": [
  "\\$0.40",
  "\\$1.06",
  "\\$1.80",
  "\\$2.38",
  "\\$2.64"
 ],
 "answer": "B",
 "solution": "The South American countries are Brazil (at $6¢$ each) and Peru (at $4¢$ each). Stamps issued before the '70s are those from the '50s and '60s:\n• Brazil: $4 + 7 = 11$ stamps at $6¢$ each $= 66¢$.\n• Peru: $6 + 4 = 10$ stamps at $4¢$ each $= 40¢$.\nTotal cost is $66¢ + 40¢ = 106¢ = \\$1.06$.",
 "idea": "Keep prices apart",
 "hints": [
  "Which countries are in South America? Do their stamps cost the same?",
  "Because the prices differ, count and pay for each country separately.",
  "\"Before the '70s\" means which columns? Count Brazil's stamps there, then Peru's. Work out each cost, then add."
 ],
 "context": "Juan organizes his stamps by country and by the decade they were issued. He paid: Brazil and France, $6¢$ each; Peru, $4¢$ each; Spain, $5¢$ each. (Brazil and Peru are in South America; France and Spain are in Europe.)",
 "image": "amc8-2002/q9.png",
 "imageWidth": 600,
 "steps": [
  "Identify the South American countries (Brazil at $6¢$, Peru at $4¢$) and the decades before the '70s ('50s and '60s).",
  "Count the stamps: Brazil has $4 + 7 = 11$ stamps; Peru has $6 + 4 = 10$ stamps.",
  "Multiply by their respective prices and add: $(11 \\times 6¢) + (10 \\times 4¢) = 66¢ + 40¢$."
 ],
 "remember": "If prices are different, find the cost of each group before you add."
},
{
 "n": 10,
 "topic": "Algebra & Word Problems",
 "q": "The average price of his '70s stamps is closest to",
 "options": [
  "3.5¢",
  "4¢",
  "4.5¢",
  "5¢",
  "5.5¢"
 ],
 "answer": "E",
 "solution": "From the '70s column of the table:\n• Brazil ($6¢$): $12$ stamps $\\implies 12 \\times 6 = 72¢$\n• France ($6¢$): $12$ stamps $\\implies 12 \\times 6 = 72¢$\n• Peru ($4¢$): $6$ stamps $\\implies 6 \\times 4 = 24¢$\n• Spain ($5¢$): $13$ stamps $\\implies 13 \\times 5 = 65¢$\nTotal number of '70s stamps is $12 + 12 + 6 + 13 = 43$ stamps.\nTotal cost is $72 + 72 + 24 + 65 = 233¢$.\nThe average price per stamp is $\\frac{233}{43} \\approx 5.4186¢$, which is closest to $5.5¢$.",
 "idea": "Total cost over total stamps",
 "hints": [
  "Can you just average the four prices? What if there are more of one kind?",
  "Average price = total cost ÷ number of stamps. Use every stamp in the '70s column.",
  "For each country, multiply the number of stamps by the price. Add the costs, add the stamps, then divide roughly."
 ],
 "context": "Juan organizes his stamps by country and by the decade they were issued. He paid: Brazil and France, $6¢$ each; Peru, $4¢$ each; Spain, $5¢$ each. (Brazil and Peru are in South America; France and Spain are in Europe.)",
 "image": "amc8-2002/q10.png",
 "imageWidth": 600,
 "steps": [
  "Find the total cost of all stamps in the '70s column: Brazil ($12 \\times 6 = 72$), France ($12 \\times 6 = 72$), Peru ($6 \\times 4 = 24$), Spain ($13 \\times 5 = 65$). Sum $= 233¢$.",
  "Find the total count of stamps in the '70s column: $12 + 12 + 6 + 13 = 43$ stamps.",
  "Divide total cost by total stamps: $\\frac{233}{43} \\approx 5.42¢$, and select the closest option."
 ],
 "remember": "When group sizes differ, use total ÷ how many. Don't average the averages."
},
{
 "n": 11,
 "topic": "Geometry & Spatial",
 "q": "A sequence of squares is made of identical square tiles. The edge of each square is one tile length longer than the edge of the previous square. The first three squares are shown. How many more tiles does the seventh square require than the sixth?",
 "options": [
  "11",
  "12",
  "13",
  "14",
  "15"
 ],
 "answer": "C",
 "solution": "The $n^{\\text{th}}$ square has side length $n$ tiles, so it requires $n^2$ tiles. The sixth square requires $6^2 = 36$ tiles, and the seventh square requires $7^2 = 49$ tiles. The number of additional tiles required is $7^2 - 6^2 = 49 - 36 = 13$ tiles. (Alternatively, the difference between consecutive squares is $(n+1)^2 - n^2 = 2n + 1 = 2(6) + 1 = 13$.)",
 "idea": "Look at the tiles you add",
 "hints": [
  "How do you turn one square into the next? Draw the new tiles.",
  "The new tiles make an L along two sides. You could also subtract one square number from the next.",
  "How many tiles are in a 7 by 7 square? In a 6 by 6 square?"
 ],
 "image": "amc8-2002/q11.png",
 "imageWidth": 300,
 "steps": [
  "Note that an $n \\times n$ square uses $n^2$ tiles.",
  "Calculate the number of tiles in the $7^{\\text{th}}$ square ($7^2 = 49$) and the $6^{\\text{th}}$ square ($6^2 = 36$).",
  "Subtract the two counts: $49 - 36$ (or use the formula $(n+1)^2 - n^2 = 2n+1$ with $n=6$)."
 ],
 "remember": "From one square number to the next you add an odd number. The odd numbers go up by 2."
},
{
 "n": 12,
 "topic": "Counting & Probability",
 "q": "A board game spinner is divided into three regions labeled $A, B$ and $C$. The probability of the arrow stopping on region $A$ is $\\frac{1}{3}$ and on region $B$ is $\\frac{1}{2}$. The probability of the arrow stopping on region $C$ is",
 "options": [
  "$\\dfrac{1}{12}$",
  "$\\dfrac{1}{6}$",
  "$\\dfrac{1}{5}$",
  "$\\dfrac{1}{3}$",
  "$\\dfrac{2}{5}$"
 ],
 "answer": "B",
 "solution": "The sum of the probabilities of all possible regions on the spinner must equal $1$. Therefore:\n$P(A) + P(B) + P(C) = 1 \\implies \\frac{1}{3} + \\frac{1}{2} + P(C) = 1$.\nFind a common denominator of $6$:\n$\\frac{2}{6} + \\frac{3}{6} + P(C) = 1 \\implies \\frac{5}{6} + P(C) = 1 \\implies P(C) = 1 - \\frac{5}{6} = \\frac{1}{6}$.",
 "idea": "All chances add to 1",
 "hints": [
  "The arrow must stop somewhere. What do the three probabilities add up to?",
  "If you know A and B, then C is whatever is missing from 1.",
  "Write $\\frac13$ and $\\frac12$ with the same bottom number, add them, and see what is missing."
 ],
 "image": "amc8-2002/q12.png",
 "imageWidth": 300,
 "steps": [
  "Recall that the sum of the probabilities of all mutually exclusive outcomes on a spinner is $1$.",
  "Add the probabilities of regions $A$ and $B$: $\\frac{1}{3} + \\frac{1}{2} = \\frac{2}{6} + \\frac{3}{6} = \\frac{5}{6}$.",
  "Subtract from $1$: $P(C) = 1 - \\frac{5}{6}$."
 ],
 "remember": "Probabilities of all possible results add to 1."
},
{
 "n": 13,
 "topic": "Geometry & Spatial",
 "q": "For his birthday, Bert gets a box that holds $125$ jellybeans when filled to capacity. A few weeks later, Carrie gets a larger box full of jellybeans. Her box is twice as high, twice as wide and twice as long as Bert's. Approximately, how many jellybeans did Carrie get?",
 "options": [
  "250",
  "500",
  "625",
  "750",
  "1000"
 ],
 "answer": "E",
 "solution": "The volume of a box with length $l$, width $w$, and height $h$ is $V = l \\times w \\times h$. Carrie's box has dimensions $2l, 2w,$ and $2h$. The volume of Carrie's box is $(2l)(2w)(2h) = 8(l \\times w \\times h) = 8V$. Since Bert's box holds $125$ jellybeans, Carrie's box holds approximately $8 \\times 125 = 1000$ jellybeans.",
 "idea": "Double in three directions",
 "hints": [
  "Imagine Bert's box. How many of them fit into Carrie's box?",
  "Twice as wide means 2 boxes side by side. Then think about length, and then height.",
  "Draw the big box and cut each side in half. Count the small boxes inside, then use 125."
 ],
 "image": "amc8-2002/q13.png",
 "imageWidth": 300,
 "steps": [
  "Note that Carrie's box doubles in all three dimensions: length, width, and height.",
  "When all three linear dimensions scale by a factor of $2$, the volume scales by $2 \\times 2 \\times 2 = 2^3 = 8$.",
  "Multiply the capacity of Bert's box by $8$: $125 \\times 8$."
 ],
 "remember": "If all lengths double, the volume is multiplied by $2 \\times 2 \\times 2$."
},
{
 "n": 14,
 "topic": "Algebra & Word Problems",
 "q": "A merchant offers a large group of items at $30\\%$ off. Later, the merchant takes $20\\%$ off these sale prices and claims that the final price of these items is $50\\%$ off the original price. The total discount is",
 "options": [
  "35%",
  "44%",
  "50%",
  "56%",
  "60%"
 ],
 "answer": "B",
 "solution": "Let the original price be $\\$100$. A $30\\%$ discount reduces the price to $100 - 30 = \\$70$. A further $20\\%$ discount on the $\\$70$ sale price takes off $0.20 \\times 70 = \\$14$, leaving a final price of $70 - 14 = \\$56$. The total discount is $100 - 56 = \\$44$, which is a $44\\%$ discount.",
 "idea": "Try it with 100",
 "hints": [
  "No price is given, so you may choose one. Which price makes percents easy?",
  "The second discount is taken from the new price, not from the first price.",
  "Start with \\$100. What is the price after the first discount? Take $20\\%$ of that price."
 ],
 "steps": [
  "Assume a starting price of \\$100. A $30\\%$ discount reduces the price to \\$70.",
  "Apply the second discount of $20\\%$ to the \\$70 sale price: $0.20 \\times 70 = \\$14$ off, making the final price $70 - 14 = \\$56$ (or $0.70 \\times 0.80 = 0.56$).",
  "Subtract the final price (\\$56) from the original \\$100 to find the single equivalent percent discount."
 ],
 "remember": "Percent with no starting number? Use 100. Two discounts are never simply added."
},
{
 "n": 15,
 "topic": "Geometry & Spatial",
 "q": "Which of the following polygons has the largest area?",
 "options": ["Polygon A", "Polygon B", "Polygon C", "Polygon D", "Polygon E"],
 "answer": "E",
 "solution": "Assume each grid square has side length $1$ unit (area $1$). We calculate the area of each polygon using Pick's Theorem ($A = i + \\frac{b}{2} - 1$) or by decomposing into rectangles and right triangles:\n• **Polygon A:** A triangle with base $3$ and height $2$: $\\text{Area} = \\frac{1}{2} \\times 3 \\times 2 = 3$.\n• **Polygon B:** A parallelogram with base $2$ and height $2$: $\\text{Area} = 2 \\times 2 = 4$.\n• **Polygon C:** A triangle with base $3$ and height $3$: $\\text{Area} = \\frac{1}{2} \\times 3 \\times 3 = 4.5$.\n• **Polygon D:** A trapezoid with bases $1$ and $3$, height $2$: $\\text{Area} = \\frac{1 + 3}{2} \\times 2 = 4$.\n• **Polygon E:** A shape that encloses $4$ full interior unit squares and several half-squares; decomposing shows: $\\text{Area} = 5$.\nComparing: $3, 4, 4.5, 4, 5$. Polygon E has the largest area.",
 "idea": "Cut into squares and half squares",
 "hints": [
  "You can compare the areas by counting on the grid.",
  "Count whole squares first, then triangles. Two half squares make one whole square.",
  "Write the number of whole squares and half squares for A, B, C, D and E in a small table."
 ],
 "image": "amc8-2002/q15.png",
 "imageWidth": 900,
 "steps": [
  "Calculate the area of each shape on the grid by dividing each polygon into simple rectangles and right triangles.",
  "Count the full unit squares inside each polygon and combine any half-squares or triangles carefully.",
  "Compare the five areas you calculated to identify which polygon has the largest area."
 ],
 "remember": "On a grid, count whole squares and pairs of half squares."
},
{
 "n": 16,
 "topic": "Geometry & Spatial",
 "q": "Right isosceles triangles are constructed on the sides of a $3-4-5$ right triangle, as shown. A capital letter represents the area of each triangle. Which one of the following is true?",
 "options": [
  "X + Z = W + Y",
  "W + X = Z",
  "3X + 4Y = 5Z",
  "$X + W = \\dfrac{1}{2}(Y + Z)$",
  "X + Y = Z"
 ],
 "answer": "E",
 "solution": "The inner right triangle has legs $3$ and $4$, and hypotenuse $5$, with area $W = \\frac{1}{2} \\times 3 \\times 4 = 6$.\nOn each side, a right isosceles triangle is constructed with the side as its hypotenuse. For a right isosceles triangle with hypotenuse $c$, the legs are $c/\\sqrt{2}$, and its area is $\\frac{1}{2}\\left(\\frac{c}{\\sqrt{2}}\\right)^2 = \\frac{c^2}{4}$.\nThus:\n• $X = \\frac{3^2}{4} = \\frac{9}{4}$\n• $Y = \\frac{4^2}{4} = \\frac{16}{4}$\n• $Z = \\frac{5^2}{4} = \\frac{25}{4}$\nNotice that $X + Y = \\frac{9}{4} + \\frac{16}{4} = \\frac{25}{4} = Z$. This is a direct consequence of the Pythagorean Theorem ($a^2 + b^2 = c^2$).",
 "idea": "Find each area",
 "hints": [
  "Each outside triangle is half of a square. What is the side of each square?",
  "Area of a right isosceles triangle = side × side ÷ 2. Find X, Y and Z from 3, 4 and 5. W is the triangle in the middle.",
  "Write down W, X, Y and Z as numbers. Then test each statement."
 ],
 "image": "amc8-2002/q16.png",
 "imageWidth": 300,
 "steps": [
  "Recall that when similar figures are constructed on the three sides of a right triangle, their areas are proportional to the squares of those sides.",
  "Check using the given lengths: $X$ is built on leg $3$ (area $\\frac{9}{4}$), $Y$ is built on leg $4$ (area $\\frac{16}{4}$), and $Z$ is built on hypotenuse $5$ (area $\\frac{25}{4}$).",
  "Compare the three areas ($\\frac{9}{4}$, $\\frac{16}{4}$, and $\\frac{25}{4}$) to see which equation relating $X$, $Y$, and $Z$ holds true."
 ],
 "remember": "Similar shapes on the sides of a right triangle: the two small areas add up to the large one."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "In a mathematics contest with ten problems, a student gains $5$ points for a correct answer and loses $2$ points for an incorrect answer. If Olivia answered every problem and her score was $29$, how many correct answers did she have?",
 "options": [
  "5",
  "6",
  "7",
  "8",
  "9"
 ],
 "answer": "C",
 "solution": "Let $c$ be the number of correct answers and $w$ be the number of incorrect answers. Since Olivia answered all $10$ problems, $c + w = 10 \\implies w = 10 - c$.\nHer score is given by $5c - 2w = 29$.\nSubstitute $w = 10 - c$:\n$5c - 2(10 - c) = 29 \\implies 5c - 20 + 2c = 29 \\implies 7c = 49 \\implies c = 7$.\nSo Olivia had $7$ correct answers (and $3$ incorrect: $7 \\times 5 - 3 \\times 2 = 35 - 6 = 29$).",
 "idea": "Pretend all were correct",
 "hints": [
  "What would the score be if all ten answers were correct?",
  "Changing one correct answer to a wrong one loses the 5 points and 2 more. How much is that together?",
  "How far is 29 below the perfect score? How many changes make that difference?"
 ],
 "steps": [
  "If Olivia had answered all $10$ questions correctly, her score would be $10 \\times 5 = 50$ points.",
  "Each time a correct answer is replaced by an incorrect answer, her score drops by $5 - (-2) = 7$ points.",
  "The total deficit from a perfect score is $50 - 29 = 21$ points. Divide $21$ by $7$ to find the number of wrong answers, then subtract from $10$ to get the number of correct answers."
 ],
 "remember": "Suppose everything is right, then see how much each wrong one costs."
},
{
 "n": 18,
 "topic": "Algebra & Word Problems",
 "q": "Gage skated $1\\text{ hr } 15\\text{ min}$ each day for $5$ days and $1\\text{ hr } 30\\text{ min}$ each day for $3$ days. How long would he have to skate the ninth day in order to average $85$ minutes of skating each day for the entire time?",
 "options": [
  "1 hr",
  "1 hr 10 min",
  "1 hr 20 min",
  "1 hr 40 min",
  "2 hr"
 ],
 "answer": "E",
 "solution": "Convert all times to minutes:\n• $1\\text{ hr } 15\\text{ min} = 75\\text{ minutes}$. For $5$ days: $5 \\times 75 = 375\\text{ minutes}$.\n• $1\\text{ hr } 30\\text{ min} = 90\\text{ minutes}$. For $3$ days: $3 \\times 90 = 270\\text{ minutes}$.\nThe total skating time for the first $8$ days is $375 + 270 = 645\\text{ minutes}$.\nTo average $85$ minutes per day over $9$ days, the grand total must be $9 \\times 85 = 765\\text{ minutes}$.\nThe time needed on the ninth day is $765 - 645 = 120\\text{ minutes} = 2\\text{ hours}$.",
 "idea": "Use the total you need",
 "hints": [
  "What total time gives an average of 85 minutes for 9 days?",
  "Change every time to minutes. Compare the total you need with the total so far.",
  "How many minutes is 1 hr 15 min? And 1 hr 30 min? Find the total for 8 days, and the total needed for 9."
 ],
 "steps": [
  "Convert all daily times to minutes: $1\\text{ hr } 15\\text{ min} = 75\\text{ min}$ and $1\\text{ hr } 30\\text{ min} = 90\\text{ min}$.",
  "Calculate total minutes skated so far: $(5 \\times 75) + (3 \\times 90) = 375 + 270 = 645\\text{ minutes}$. Then find the required $9$-day total: $9 \\times 85 = 765\\text{ minutes}$.",
  "Subtract to find the day $9$ requirement: $765 - 645 = 120\\text{ minutes}$, and convert to hours."
 ],
 "remember": "For a target average: needed total − total so far = the last one."
},
{
 "n": 19,
 "topic": "Number Theory & Arithmetic",
 "q": "How many whole numbers between $99$ and $999$ contain exactly one $0$?",
 "options": [
  "72",
  "90",
  "144",
  "162",
  "180"
 ],
 "answer": "D",
 "solution": "The numbers between $99$ and $999$ are three-digit numbers from $100$ to $998$. A three-digit number has places $H T U$ (hundreds, tens, units). Since it is a three-digit number, $H \\in \\{1, 2, \\dots, 9\\}$ ($9$ choices, cannot be $0$).\nTo contain exactly one zero, the zero must be either in the tens place or in the units place:\n• **Case 1: Zero in tens place ($H 0 U$):** $H$ has $9$ choices ($1$–$9$), the tens digit is $0$ ($1$ choice), and $U$ has $9$ non-zero choices ($1$–$9$). This gives $9 \\times 1 \\times 9 = 81$ numbers.\n• **Case 2: Zero in units place ($H T 0$):** $H$ has $9$ choices ($1$–$9$), $T$ has $9$ non-zero choices ($1$–$9$), and the units digit is $0$ ($1$ choice). This gives $9 \\times 9 \\times 1 = 81$ numbers.\nTotal number of such three-digit numbers is $81 + 81 = 162$.",
 "idea": "Where can the zero be?",
 "hints": [
  "Which digit of a three-digit number can never be 0?",
  "Make cases by the place of the zero. The other two digits must not be 0.",
  "Case 1: the zero is in the middle. How many choices are there for the first and last digit? Then do case 2."
 ],
 "steps": [
  "Note that numbers between $99$ and $999$ are three-digit numbers ($100\\text{ to }998$), so the hundreds digit can be any digit from $1$ to $9$ ($9$ choices).",
  "Split into two mutually exclusive cases: Case 1: the tens digit is $0$ and units digit is non-zero ($9 \\times 1 \\times 9 = 81$); Case 2: the units digit is $0$ and tens digit is non-zero ($9 \\times 9 \\times 1 = 81$).",
  "Add the counts from both cases: $81 + 81$."
 ],
 "remember": "Split into cases by the position of the special digit, then add the cases."
},
{
 "n": 20,
 "topic": "Geometry & Spatial",
 "q": "The area of triangle $XYZ$ is $8$ square inches. Points $A$ and $B$ are midpoints of congruent segments $\\overline{XY}$ and $\\overline{XZ}$. Altitude $\\overline{XC}$ bisects $\\overline{YZ}$. The area (in square inches) of the shaded region is",
 "options": [
  "$1\\dfrac{1}{2}$",
  "2",
  "$2\\dfrac{1}{2}$",
  "3",
  "$3\\dfrac{1}{2}$"
 ],
 "answer": "D",
 "solution": "Because $\\overline{XY} \\cong \\overline{XZ}$ and altitude $\\overline{XC}$ bisects $\\overline{YZ}$, $\\triangle XYZ$ is an isosceles triangle symmetric across line $XC$. The altitude $XC$ divides $\\triangle XYZ$ into two congruent right triangles $\\triangle XYC$ and $\\triangle XZC$, each having area $8 / 2 = 4$.\nIn $\\triangle XYC$, segment $\\overline{AC}$ is a median from $C$ to the midpoint $A$ of side $XY$. A median divides a triangle into two triangles of equal area! Therefore:\n$\\text{Area}(\\triangle XAC) = \\text{Area}(\\triangle YAC) = \\frac{1}{2} \\times 4 = 2$.\nSimilarly, in $\\triangle XZC$, $\\overline{BC}$ is a median, so $\\text{Area}(\\triangle XBC) = \\text{Area}(\\triangle ZBC) = 2$.\nLooking at the figure, the shaded region consists of $\\triangle ABC$ (or $\\triangle YAC$ plus half of $\\triangle XAB$): Since $A$ and $B$ are midpoints, $\\triangle XAB$ is similar to $\\triangle XYZ$ with ratio $1/2$, so $\\text{Area}(\\triangle XAB) = (1/2)^2 \\times 8 = 2$. The altitude $XC$ splits $\\triangle XAB$ into two triangles of area $1$ each. The shaded region consists of $\\triangle YAC$ (area $2$) plus $\\triangle XBC$'s inner section of area $1$, totaling $2 + 1 = 3$ square inches.",
 "idea": "Cut into equal triangles",
 "hints": [
  "Can you cut the big triangle into small triangles that are all the same size?",
  "Midpoints and the altitude make many small pieces with equal area. Draw the extra lines you need.",
  "How many small equal triangles fill the whole triangle? How many of them are shaded?"
 ],
 "image": "amc8-2002/q20.png",
 "imageWidth": 600,
 "steps": [
  "Note that $\\triangle XYZ$ is isosceles with total area $8$. The altitude $XC$ divides it into two halves of area $4$ each.",
  "Since $A$ is the midpoint of $XY$, segment $AC$ is a median of $\\triangle XYC$, so $\\text{Area}(\\triangle YAC) = 2$ and $\\text{Area}(\\triangle XAC) = 2$.",
  "Use midline properties or area subtraction on the shaded parts: the shaded region covers $\\frac{3}{8}$ of the entire triangle's area. Multiply $\\frac{3}{8} \\times 8$ to find its area."
 ],
 "remember": "With midpoints, cut the figure into equal small triangles and count."
},
{
 "n": 21,
 "topic": "Counting & Probability",
 "q": "Harold tosses a nickel four times. The probability that he gets at least as many heads as tails is",
 "options": [
  "$\\dfrac{5}{16}$",
  "$\\dfrac{3}{8}$",
  "$\\dfrac{1}{2}$",
  "$\\dfrac{5}{8}$",
  "$\\dfrac{11}{16}$"
 ],
 "answer": "E",
 "solution": "There are $2^4 = 16$ equally likely outcomes when tossing a coin four times. Harold gets at least as many heads as tails if he gets $4$ heads, $3$ heads, or $2$ heads (since with 2 heads, there are 2 tails, which is \"at least as many\"):\n• $4$ heads: $\\binom{4}{4} = 1$ way ($HHHH$)\n• $3$ heads ($1$ tail): $\\binom{4}{3} = 4$ ways\n• $2$ heads ($2$ tails): $\\binom{4}{2} = 6$ ways\nThe total number of successful outcomes is $1 + 4 + 6 = 11$.\nTherefore, the probability is $11/16$.",
 "idea": "Count the outcomes in groups",
 "hints": [
  "\"At least as many heads as tails\" with four coins: which numbers of heads are allowed?",
  "Count how many ways there are for each number of heads. All 16 results are equally likely.",
  "There is one way to get 4 heads. For 3 heads, which toss is the tail? For 2 heads, list the pairs of tosses."
 ],
 "steps": [
  "Find the total number of outcomes for four coin tosses: $2^4 = 16$ equally likely outcomes.",
  "\"At least as many heads as tails\" means the number of heads is $\\ge$ number of tails: this occurs with $4$ heads, $3$ heads, or $2$ heads.",
  "Count the ways for each case: $\\binom{4}{4} = 1$, $\\binom{4}{3} = 4$, $\\binom{4}{2} = 6$. Sum them ($1 + 4 + 6 = 11$) and divide by $16$."
 ],
 "remember": "Count arrangements for each case. More heads and more tails are equally likely, by symmetry."
},
{
 "n": 22,
 "topic": "Geometry & Spatial",
 "q": "Six cubes, each an inch on an edge, are fastened together, as shown. Find the total surface area in square inches. Include the top, bottom and sides.",
 "options": [
  "18",
  "24",
  "26",
  "30",
  "36"
 ],
 "answer": "C",
 "solution": "Each of the $6$ cubes has $6$ faces of area $1\\text{ sq inch}$, giving a total of $6 \\times 6 = 36$ faces before gluing.\nEach time two cubes are joined face-to-face, $2$ faces are hidden inside the solid.\nLooking at the joints between the $6$ cubes in the figure:\n• The base has $4$ cubes in a row (3 joints) plus $1$ cube attached to the side (1 joint) and $1$ cube on top (1 joint), giving $5$ joints total.\nEach of the $5$ joints removes $2$ faces from the exterior: $5 \\times 2 = 10$ hidden faces.\nThe total surface area is $36 - 10 = 26$ square inches.\n(Alternatively, count by viewing directions: Front = 5, Back = 5, Top = 4, Bottom = 4, Left = 4, Right = 4 $\\implies 5 + 5 + 4 + 4 + 4 + 4 = 26$.)",
 "idea": "Look from each side",
 "hints": [
  "You want the faces you can touch. How can you count them without missing any?",
  "Look from the front, back, top, bottom, left and right. Opposite views show the same number of squares.",
  "Count the squares you see from the front, from the top and from one side. Then double."
 ],
 "image": "amc8-2002/q22.png",
 "imageWidth": 300,
 "steps": [
  "Count exposed faces from the $6$ orthogonal viewpoints (Front, Back, Left, Right, Top, Bottom).",
  "Front view shows $5$ faces; Back view shows $5$ faces; Top view shows $4$ faces; Bottom view shows $4$ faces; Left view shows $4$ faces; Right view shows $4$ faces.",
  "Sum the counts from all six directions ($5 + 5 + 4 + 4 + 4 + 4$) to find the total surface area."
 ],
 "remember": "For cube buildings, count from three directions and double. Check for hidden faces too."
},
{
 "n": 23,
 "topic": "Logic & Patterns",
 "q": "A corner of a tiled floor is shown. If the entire floor is tiled in this way and each of the four corners looks like this one, then what fraction of the tiled floor is made of darker tiles?",
 "options": [
  "$\\dfrac{1}{3}$",
  "$\\dfrac{4}{9}$",
  "$\\dfrac{1}{2}$",
  "$\\dfrac{5}{9}$",
  "$\\dfrac{5}{8}$"
 ],
 "answer": "B",
 "solution": "Look at the repeating pattern unit in the tiled floor. The floor is composed of repeating $3 \\times 3$ square blocks of tiles (or consider the symmetry of the pattern).\nIn each $3 \\times 3$ block of $9$ equal square tiles, there are $4$ dark tiles (forming a hollow ring or checker-like pattern) and $5$ light tiles.\nSince the pattern tiles the entire floor uniformly, the ratio of darker tiles to total tiles across the entire floor is the ratio within each repeating unit: $\\frac{4}{9}$.",
 "idea": "Find the block that repeats",
 "hints": [
  "The pattern goes on and on. What is the smallest block that repeats?",
  "The fraction of dark tiles in one block is the same as in the whole floor.",
  "Mark a 3 by 3 block. How many of its tiles are dark?"
 ],
 "image": "amc8-2002/q23.png",
 "imageWidth": 300,
 "steps": [
  "Notice that the entire floor is made by repeating the same $3 \\times 3$ block of tiles over and over, so the fraction of dark tiles on the whole floor equals the fraction in a single $3 \\times 3$ block.",
  "Count the total number of small square tiles in one $3 \\times 3$ block ($3 \\times 3 = 9$).",
  "Count how many dark tiles appear inside one $3 \\times 3$ block and divide by $9$."
 ],
 "remember": "In a repeating pattern, study one block only."
},
{
 "n": 24,
 "topic": "Algebra & Word Problems",
 "q": "Miki has a dozen oranges of the same size and a dozen pears of the same size. Miki uses her juicer to extract $8$ ounces of pear juice from $3$ pears and $8$ ounces of orange juice from $2$ oranges. She makes a pear-orange juice blend from an equal number of pears and oranges. What percent of the blend is pear juice?",
 "options": [
  "30",
  "40",
  "50",
  "60",
  "70"
 ],
 "answer": "B",
 "solution": "Find the yield per fruit:\n• $1$ pear yields $\\frac{8}{3}$ ounces of juice.\n• $1$ orange yields $\\frac{8}{2} = 4$ ounces of juice.\nSince the blend uses an equal number of pears and oranges, suppose she uses $6$ of each (a convenient common multiple of $2$ and $3$):\n• $6$ pears produce $6 \\times \\frac{8}{3} = 16$ ounces of pear juice.\n• $6$ oranges produce $6 \\times 4 = 24$ ounces of orange juice.\nThe total blend is $16 + 24 = 40$ ounces.\nThe percentage of pear juice in the blend is $\\frac{16}{40} = \\frac{2}{5} = 40\\%$.",
 "idea": "Choose a good number of fruits",
 "hints": [
  "No number of fruits is given, only that there are equal numbers. Which number would be easy?",
  "Pick a number that you can divide by 3 and by 2.",
  "Take 6 pears and 6 oranges. How much juice does each group give? Compare the pear juice with all the juice."
 ],
 "image": "amc8-2002/q24.png",
 "imageWidth": 300,
 "steps": [
  "Find the juice produced by $1$ pear ($8/3\\text{ oz}$) and $1$ orange ($8/2 = 4\\text{ oz}$).",
  "Since an equal number of each fruit is used, pick a convenient number divisible by both $2$ and $3$, such as $6$ pears and $6$ oranges: $6$ pears yield $6 \\times \\frac{8}{3} = 16\\text{ oz}$ and $6$ oranges yield $6 \\times 4 = 24\\text{ oz}$.",
  "Compute the total volume ($16 + 24 = 40\\text{ oz}$) and find the percentage of pear juice: $\\frac{16}{40} \\times 100\\%$."
 ],
 "remember": "If the amount is free, choose a number that makes the divisions easy."
},
{
 "n": 25,
 "topic": "Algebra & Word Problems",
 "q": "Loki, Moe, Nick and Ott are good friends. Ott had no money, but the others did. Moe gave Ott one-fifth of his money, Loki gave Ott one-fourth of his money and Nick gave Ott one-third of his money. Each gave Ott the same amount of money. What fractional part of the group's money does Ott now have?",
 "options": [
  "$\\dfrac{1}{10}$",
  "$\\dfrac{1}{4}$",
  "$\\dfrac{1}{3}$",
  "$\\dfrac{2}{5}$",
  "$\\dfrac{1}{2}$"
 ],
 "answer": "B",
 "solution": "Let the amount of money each person gave to Ott be $x$.\n• Moe gave one-fifth of his money, so $\\frac{1}{5} M = x \\implies M = 5x$.\n• Loki gave one-fourth of his money, so $\\frac{1}{4} L = x \\implies L = 4x$.\n• Nick gave one-third of his money, so $\\frac{1}{3} N = x \\implies N = 3x$.\n• Ott started with \\$0 and received $x$ from each of the three friends, so Ott now has $x + x + x = 3x$.\nThe total money in the group is unchanged and equals the initial money of Moe, Loki, and Nick:\n$\\text{Total} = M + L + N = 5x + 4x + 3x = 12x$.\nThe fractional part of the group's money that Ott now has is $\\frac{3x}{12x} = \\frac{3}{12} = \\frac{1}{4}$.",
 "idea": "Let the equal gift be one part",
 "hints": [
  "All three friends give the same amount. Call that amount one part.",
  "If one part is a fifth of Moe's money, how many parts did Moe have?",
  "Find the parts for Moe, Loki and Nick at the start. How many parts does Ott get? How many parts are there in the whole group?"
 ],
 "steps": [
  "Let the amount each friend gives to Ott be $x$. Since $3$ friends each give him $x$, Ott ends up with $3x$.",
  "Express each friend's starting money in terms of $x$: Moe had $5x$ (since $\\frac{1}{5}M = x$), Loki had $4x$ (since $\\frac{1}{4}L = x$), and Nick had $3x$ (since $\\frac{1}{3}N = x$).",
  "Find the total money of the group: $5x + 4x + 3x = 12x$. Form Ott's fraction: $\\frac{3x}{12x}$ and simplify."
 ],
 "remember": "When equal amounts come from different fractions, let the equal amount be 1 part."
}
]);
