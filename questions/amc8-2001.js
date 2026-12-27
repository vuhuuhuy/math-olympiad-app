addPaper("amc8-2001", [
{
 "n": 1,
 "topic": "Algebra & Word Problems",
 "q": "Casey's shop class is making a golf trophy. He has to paint $300$ dimples on a golf ball. If it takes him $2$ seconds to paint one dimple, how many minutes will he need to do his job?",
 "options": [
  "4",
  "6",
  "8",
  "10",
  "12"
 ],
 "answer": "D",
 "solution": "At $2$ seconds per dimple, it takes $300 \\times 2 = 600$ seconds to paint all $300$ dimples. Since there are $60$ seconds in a minute, he will need $600 / 60 = 10$ minutes.",
 "idea": "Watch the units",
 "hints": [
  "The time is given in seconds. What unit does the question want?",
  "Find the whole time in seconds first, then change it to minutes.",
  "How many seconds for 300 dimples? How many seconds are in one minute?"
 ],
 "image": "amc8-2001/q1.png",
 "imageWidth": 300,
 "steps": [
  "Find the total time in seconds by multiplying the number of dimples ($300$) by the seconds per dimple ($2$): $300 \\times 2 = 600\\text{ seconds}$.",
  "Recall that $1\\text{ minute} = 60\\text{ seconds}$.",
  "Divide the total seconds ($600$) by $60$ to convert into minutes."
 ],
 "remember": "Underline the unit in the question. Change units at the end."
},
{
 "n": 2,
 "topic": "Algebra & Word Problems",
 "q": "I'm thinking of two whole numbers. Their product is $24$ and their sum is $11$. What is the larger number?",
 "options": [
  "3",
  "4",
  "6",
  "8",
  "12"
 ],
 "answer": "D",
 "solution": "List all pairs of positive integers whose product is $24$:\n• $1 \\times 24 = 24$ (Sum $= 25$)\n• $2 \\times 12 = 24$ (Sum $= 14$)\n• $3 \\times 8 = 24$ (Sum $= 11$)\n• $4 \\times 6 = 24$ (Sum $= 10$)\nThe pair that sums to $11$ is $3$ and $8$. The larger number is $8$.",
 "idea": "List the pairs in order",
 "hints": [
  "Which is easier to list: pairs that add to 11, or pairs that multiply to 24?",
  "Write all pairs that multiply to 24, in order from 1, so you miss none. Then check the sum.",
  "Begin with $1 \\times 24$, then $2 \\times \\ldots$ Add the two numbers in each pair. Read the question again: which of the two is wanted?"
 ],
 "steps": [
  "List all pairs of whole numbers that multiply to $24$: $(1, 24), (2, 12), (3, 8), (4, 6)$.",
  "Add the two numbers in each pair to see which pair sums to $11$.",
  "Identify the pair $(3, 8)$ and choose the larger of the two numbers."
 ],
 "remember": "Know the product? List factor pairs. Then read again what is asked."
},
{
 "n": 3,
 "topic": "Algebra & Word Problems",
 "q": "Granny Smith has \\$63. Elberta has \\$2 more than Anjou and Anjou has one-third as much as Granny Smith. How many dollars does Elberta have?",
 "options": [
  "17",
  "18",
  "19",
  "21",
  "23"
 ],
 "answer": "E",
 "solution": "Anjou has one-third as much as Granny Smith, so Anjou has \\$63 / 3 = \\$21. Elberta has \\$2 more than Anjou, so Elberta has \\$21 + \\$2 = \\$23.",
 "idea": "Follow the chain from what you know",
 "hints": [
  "Whose money do you know for sure?",
  "Start there and move one person at a time.",
  "Which person is linked directly to Granny Smith? Find that amount first, then use \"2 dollars more\"."
 ],
 "steps": [
  "Find Anjou's money first, since Anjou has one-third as much as Granny Smith ($63$ dollars): $63 \\div 3 = 21$.",
  "Use the relationship between Elberta and Anjou: Elberta has \\$2 more than Anjou.",
  "Add \\$2 to Anjou's amount ($21 + 2$) to find Elberta's money."
 ],
 "remember": "Start from the known amount and follow one link at a time."
},
{
 "n": 4,
 "topic": "Number Theory & Arithmetic",
 "q": "The digits $1, 2, 3, 4$ and $9$ are each used once to form the smallest possible even five-digit number. The digit in the tens place is",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "9"
 ],
 "answer": "E",
 "solution": "To make the number even, its units digit must be an even digit: either $2$ or $4$.\nTo make the five-digit number as small as possible, we want the leading (ten-thousands) digit to be as small as possible ($1$), followed by the smallest available digits in the thousands and hundreds places.\nIf the units digit is $2$, the remaining digits $\\{1, 3, 4, 9\\}$ arranged in increasing order give $13492$.\nIf the units digit is $4$, the remaining digits $\\{1, 2, 3, 9\\}$ arranged in increasing order give $12394$.\nSince $12394 < 13492$, the smallest even five-digit number is $12394$. The digit in the tens place is $9$.",
 "idea": "The front digits matter most",
 "hints": [
  "What makes a number small: small digits at the front or at the back? What makes it even?",
  "Put the smallest digits at the front, but keep an even digit for the last place.",
  "Start with 1, then 2. Which even digit is left for the end? Put the other digits in order, then read the tens place."
 ],
 "steps": [
  "For the five-digit number to be even, its last (units) digit must be either $2$ or $4$.",
  "To minimize the overall number, place the smallest available digits in the highest place values (ten-thousands, thousands, hundreds). Compare the candidate starting with $1, 2, 3\\dots$ (ending in $4$) versus starting with $1, 3, 4\\dots$ (ending in $2$).",
  "Write out the smaller number, $12394$, and read the digit in the tens place."
 ],
 "remember": "For the smallest number, fill places from the left. Save a digit for any rule about the last place."
},
{
 "n": 5,
 "topic": "Algebra & Word Problems",
 "q": "On a dark and stormy night Snoopy suddenly saw a flash of lightning. Ten seconds later he heard the sound of thunder. The speed of sound is $1088$ feet per second and one mile is $5280$ feet. Estimate, to the nearest half-mile, how far Snoopy was from the flash of lightning.",
 "options": [
  "1",
  "$1\\dfrac{1}{2}$",
  "2",
  "$2\\dfrac{1}{2}$",
  "3"
 ],
 "answer": "C",
 "solution": "In $10$ seconds, sound travels $10 \\times 1088 = 10880$ feet. To convert this to miles, divide by $5280$:\n$\\frac{10880}{5280} \\approx \\frac{10560 + 320}{5280} = 2 + \\frac{320}{5280} = 2.06\\text{ miles}$.\nTo the nearest half-mile, $2.06$ is closest to $2$ miles.",
 "idea": "Estimate with easy numbers",
 "hints": [
  "\"To the nearest half-mile\" means you don't need an exact answer.",
  "Distance = speed × time. Then see how many miles that is by comparing with 5280.",
  "Find the feet in 10 seconds. Now write $5280$, two times $5280$, and so on. Which one is close?"
 ],
 "image": "amc8-2001/q5.png",
 "imageWidth": 150,
 "steps": [
  "Calculate the total distance sound traveled in $10$ seconds: $1088 \\times 10 = 10880\\text{ feet}$.",
  "Recall that $1\\text{ mile} = 5280\\text{ feet}$, and divide (or compare) $10880\\text{ feet}$ against multiples of $5280\\text{ feet}$.",
  "Determine which option in miles is closest to $10880\\text{ feet}$."
 ],
 "remember": "If only a rough answer is asked, compare with easy multiples. Don't do long division."
},
{
 "n": 6,
 "topic": "Algebra & Word Problems",
 "q": "Six trees are equally spaced along one side of a straight road. The distance from the first tree to the fourth is $60$ feet. What is the distance in feet between the first and last trees?",
 "options": [
  "90",
  "100",
  "105",
  "120",
  "140"
 ],
 "answer": "B",
 "solution": "Between the first tree and the fourth tree, there are $4 - 1 = 3$ equal intervals. Since the distance is $60$ feet, each interval is $60 / 3 = 20$ feet long. Between the first tree and the sixth (last) tree, there are $6 - 1 = 5$ intervals. The total distance is $5 \\times 20 = 100$ feet.",
 "idea": "Count the gaps, not the trees",
 "hints": [
  "Draw four trees. How many spaces are between the first and the fourth?",
  "The distance is made of gaps, and there is always one gap fewer than trees.",
  "Share 60 feet among the gaps from tree 1 to tree 4. Then count the gaps from tree 1 to tree 6."
 ],
 "steps": [
  "Count the number of intervals between the $1^{\\text{st}}$ and $4^{\\text{th}}$ trees: $4 - 1 = 3$ equal gaps.",
  "Find the length of a single gap by dividing $60\\text{ feet}$ by $3$: $60 \\div 3 = 20\\text{ feet}$.",
  "Count the number of gaps between the $1^{\\text{st}}$ and $6^{\\text{th}}$ (last) trees ($6 - 1 = 5$ gaps), and multiply: $5 \\times 20\\text{ feet}$."
 ],
 "remember": "Things in a row: gaps = things − 1. A quick drawing shows it."
},
{
 "n": 7,
 "topic": "Geometry & Spatial",
 "q": "Problems 7, 8 and 9 are about these kites. To promote her school's annual Kite Olympics, Genevieve makes a small kite and a large kite for a bulletin board display. The kites look like the one in the diagram. For her small kite Genevieve draws the kite on a one-inch grid. What is the number of square inches in the area of the small kite?",
 "options": [
  "21",
  "22",
  "23",
  "24",
  "25"
 ],
 "answer": "A",
 "solution": "The small kite is drawn on a $1$-inch grid and fits inside a bounding rectangle of width $6$ inches and height $7$ inches (area $6 \\times 7 = 42$ sq inches).\nThe kite is composed of four triangles meeting at the center (or can be found by subtracting the unshaded corners from the $6 \\times 7$ rectangle):\n• Top corners: two right triangles of base $3$ and height $4$, each of area $\\frac{1}{2} \\times 3 \\times 4 = 6$.\n• Bottom corners: two right triangles of base $2$ and height $3$... let's look at the grid: The horizontal diagonal is $6$ inches long and the vertical diagonal is $7$ inches long. By the kite area formula: $\\text{Area} = \\frac{1}{2} d_1 d_2 = \\frac{1}{2} \\times 6 \\times 7 = 21$ square inches.",
 "idea": "Use the two diagonals",
 "hints": [
  "The kite's diagonals cross at right angles. Can you count how long each one is on the grid?",
  "Draw a rectangle around the kite. The kite fills exactly half of it. Can you see why?",
  "Count the width and the height of the kite in inches. Find the rectangle's area, then take half."
 ],
 "image": "amc8-2001/q7.png",
 "imageWidth": 300,
 "steps": [
  "Count the grid units for the horizontal diagonal ($d_1 = 6\\text{ inches}$) and vertical diagonal ($d_2 = 7\\text{ inches}$) of the kite.",
  "Recall that the diagonals of a kite are perpendicular, so its area is given by $\\frac{1}{2} \\times d_1 \\times d_2$.",
  "Multiply $\\frac{1}{2} \\times 6 \\times 7$ to find the area."
 ],
 "remember": "A kite is half of the rectangle drawn around it."
},
{
 "n": 8,
 "topic": "Algebra & Word Problems",
 "q": "Genevieve puts bracing on her large kite in the form of a cross connecting opposite corners of the kite. How many inches of bracing material does she need?",
 "options": [
  "30",
  "32",
  "35",
  "38",
  "39"
 ],
 "answer": "E",
 "solution": "For the small kite, the cross connecting opposite corners consists of the horizontal diagonal ($6$ inches) and the vertical diagonal ($7$ inches). Total bracing on the small kite is $6 + 7 = 13$ inches. For the large kite, Genevieve triples both the height and width of the entire grid, so every linear dimension is multiplied by $3$. The bracing needed for the large kite is $3 \\times 13 = 39$ inches.",
 "idea": "What happens to lengths when you enlarge?",
 "hints": [
  "The bracing is a cross. Which two lengths of the kite does it follow?",
  "When a picture is tripled in height and width, every length in it is tripled.",
  "Read the width and height of the small kite on the grid. Add them and then enlarge, or enlarge each and then add."
 ],
 "context": "Genevieve makes a small kite and a large kite like the one in the diagram. She draws the small kite on a one-inch grid. For the large kite she triples both the height and the width of the entire grid.",
 "image": "amc8-2001/q8.png",
 "imageWidth": 300,
 "steps": [
  "Identify the lengths of the two cross braces on the small kite: the horizontal crossbar is $6\\text{ inches}$ and the vertical backbone is $7\\text{ inches}$.",
  "Find the total bracing for the small kite: $6 + 7 = 13\\text{ inches}$.",
  "Since the large kite triples both height and width, all linear lengths scale by a factor of $3$: multiply $13 \\times 3$."
 ],
 "remember": "If a shape is made 3 times as big, every length is 3 times as long."
},
{
 "n": 9,
 "topic": "Geometry & Spatial",
 "q": "The large kite is covered with gold foil. The foil is cut from a rectangular piece that just covers the entire grid. How many square inches of waste material are cut off from the four corners?",
 "options": [
  "63",
  "72",
  "180",
  "189",
  "264"
 ],
 "answer": "D",
 "solution": "For the small kite, the enclosing rectangle has dimensions $6 \\times 7 = 42$ sq inches, and the kite has area $21$ sq inches. The waste material cut from the four corners of the small kite is $42 - 21 = 21$ sq inches (which is half the area of the rectangle). Since the large kite scales all linear dimensions by $3$, all areas scale by $3^2 = 9$. Thus, the waste material for the large kite is $9 \\times 21 = 189$ square inches.",
 "idea": "What happens to area when you enlarge?",
 "hints": [
  "The waste is the rectangle minus the kite. What fraction of the rectangle is the kite?",
  "Tripling the width and the height makes the area grow by $3 \\times 3$, not by 3.",
  "Find the waste on the small grid first. Then multiply by the area factor. Or work directly with the large rectangle."
 ],
 "context": "Genevieve makes a small kite and a large kite like the one in the diagram. She draws the small kite on a one-inch grid. For the large kite she triples both the height and the width of the entire grid.",
 "image": "amc8-2001/q9.png",
 "imageWidth": 300,
 "steps": [
  "For the small kite, the bounding rectangle has area $6 \\times 7 = 42$, and the kite has area $21$. The waste material is $42 - 21 = 21\\text{ sq in}$.",
  "When all linear dimensions of a shape are multiplied by $3$, its area multiplies by $3^2 = 9$.",
  "Multiply the waste area of the small kite by $9$: $21 \\times 9$."
 ],
 "remember": "If lengths are 3 times as big, areas are $3 \\times 3 = 9$ times as big."
},
{
 "n": 10,
 "topic": "Algebra & Word Problems",
 "q": "A collector offers to buy state quarters for $2000\\%$ of their face value. At that rate how much will Bryden get for his four state quarters?",
 "options": [
  "\\$20",
  "\\$50",
  "\\$200",
  "\\$500",
  "\\$2000"
 ],
 "answer": "A",
 "solution": "Four state quarters have a face value of $4 \\times \\$0.25 = \\$1.00$. The offer is for $2000\\%$ of face value. Since $2000\\% = 2000 / 100 = 20$, Bryden will receive $20 \\times \\$1.00 = \\$20.00$.",
 "idea": "Percent as \"times\"",
 "hints": [
  "What is $100\\%$ of an amount? What is $200\\%$?",
  "$100\\%$ is 1 times the amount, so change $2000\\%$ into \"how many times\".",
  "Find how much four quarters are worth. Then multiply by the number of times."
 ],
 "steps": [
  "Find the total face value of the four quarters: $4 \\times \\$0.25 = \\$1.00$.",
  "Convert $2000\\%$ into a multiplier: $2000\\% = \\frac{2000}{100} = 20$.",
  "Multiply the total face value by $20$: $\\$1.00 \\times 20$."
 ],
 "remember": "$100\\%$ means one time. So $300\\%$ is 3 times, and so on."
},
{
 "n": 11,
 "topic": "Geometry & Spatial",
 "q": "Points $A, B, C$ and $D$ have these coordinates: $A(3, 2), B(3, -2), C(-3, -2)$ and $D(-3, 0)$. The area of quadrilateral $ABCD$ is",
 "options": [
  "12",
  "15",
  "18",
  "21",
  "24"
 ],
 "answer": "C",
 "solution": "Quadrilateral $ABCD$ is a trapezoid. The vertical right side $\\overline{AB}$ goes from $(3, -2)$ to $(3, 2)$, so its length is $2 - (-2) = 4$. The vertical left side $\\overline{CD}$ goes from $(-3, -2)$ to $(-3, 0)$, so its length is $0 - (-2) = 2$. The bottom side $\\overline{BC}$ is horizontal from $(-3, -2)$ to $(3, -2)$, so the distance between the two vertical parallel sides is $3 - (-3) = 6$. The area of the trapezoid is $\\text{Area} = \\frac{b_1 + b_2}{2} \\times h = \\frac{4 + 2}{2} \\times 6 = 3 \\times 6 = 18$.",
 "idea": "Draw the points",
 "hints": [
  "Always draw it. What kind of shape do you get?",
  "Two sides are straight up and down, so they are parallel. You can use a trapezoid, or cut it into a rectangle and a triangle.",
  "Count the lengths of the two vertical sides on your grid. How far apart are they?"
 ],
 "image": "amc8-2001/q11.png",
 "imageWidth": 300,
 "steps": [
  "Plot the points or observe that sides $AB$ and $CD$ are both vertical, meaning they are parallel bases: $AB$ has length $2 - (-2) = 4$, and $CD$ has length $0 - (-2) = 2$.",
  "The horizontal base $BC$ connects $(-3, -2)$ to $(3, -2)$, providing the height (distance between parallel bases): $3 - (-3) = 6$.",
  "Apply the trapezoid area formula: $\\text{Area} = \\frac{b_1 + b_2}{2} \\times h = \\frac{4 + 2}{2} \\times 6$."
 ],
 "remember": "With coordinates, draw first. Straight up and across lengths can be counted."
},
{
 "n": 12,
 "topic": "Algebra & Word Problems",
 "q": "If $a \\otimes b = \\frac{a + b}{a - b}$, then $(6 \\otimes 4) \\otimes 3 =$",
 "options": [
  "4",
  "13",
  "15",
  "30",
  "72"
 ],
 "answer": "A",
 "solution": "First, evaluate the inner expression $6 \\otimes 4$:\n$6 \\otimes 4 = \\frac{6 + 4}{6 - 4} = \\frac{10}{2} = 5$.\nThen, evaluate $5 \\otimes 3$:\n$5 \\otimes 3 = \\frac{5 + 3}{5 - 3} = \\frac{8}{2} = 4$.",
 "idea": "Follow the new rule exactly",
 "hints": [
  "The sign $\\otimes$ is a rule: the sum divided by the difference.",
  "Do the bracket first. Its result becomes the first number of the next step.",
  "Find $6 \\otimes 4$: add them, subtract them, divide. Then use your result with 3 in the same way."
 ],
 "steps": [
  "Compute the expression inside parentheses first: $6 \\otimes 4 = \\frac{6 + 4}{6 - 4} = \\frac{10}{2} = 5$.",
  "Substitute this result into the outer expression: $(6 \\otimes 4) \\otimes 3 = 5 \\otimes 3$.",
  "Apply the rule to $5 \\otimes 3$: $\\frac{5 + 3}{5 - 3} = \\frac{8}{2}$."
 ],
 "remember": "A strange symbol is a recipe. Do brackets first and keep the order of the numbers."
},
{
 "n": 13,
 "topic": "Geometry & Spatial",
 "q": "Of the $36$ students in Richelle's class, $12$ prefer chocolate pie, $8$ prefer apple, and $6$ prefer blueberry. Half of the remaining students prefer cherry pie and half prefer lemon. For Richelle's pie graph showing this data, how many degrees should she use for cherry pie?",
 "options": [
  "10",
  "20",
  "30",
  "50",
  "72"
 ],
 "answer": "D",
 "solution": "First, find the number of remaining students: $36 - (12 + 8 + 6) = 36 - 26 = 10$ students. Half of these prefer cherry pie, so $10 / 2 = 5$ students prefer cherry pie. In a circle graph, $360^\\circ$ represents all $36$ students. Each student corresponds to $360^\\circ / 36 = 10^\\circ$. Therefore, the sector for cherry pie is $5 \\times 10^\\circ = 50^\\circ$.",
 "idea": "Share the circle",
 "hints": [
  "A whole circle is $360^\\circ$. How many students share it?",
  "Find how many degrees one student gets. That is easier than fractions.",
  "First find how many like cherry: take away the known groups and halve what is left. Then use the degrees for one student."
 ],
 "image": "amc8-2001/q13.png",
 "imageWidth": 300,
 "steps": [
  "Calculate how many students are left by subtracting the known preferences from the class total: $36 - (12 + 8 + 6) = 36 - 26 = 10$ students.",
  "Since half of the remaining students prefer cherry, $10 \\div 2 = 5$ students prefer cherry pie.",
  "A full circle has $360^\\circ$ for $36$ students ($10^\\circ$ per student). Multiply $5$ students by $10^\\circ$ per student."
 ],
 "remember": "In a pie graph, find the degrees for one person, then multiply."
},
{
 "n": 14,
 "topic": "Algebra & Word Problems",
 "q": "Tyler has entered a buffet line in which he chooses one kind of meat, two different vegetables and one dessert. If the order of food items is not important, how many different meals might he choose?\n\n• **Meat:** beef, chicken, pork\n• **Vegetables:** baked beans, corn, potatoes, tomatoes\n• **Dessert:** brownies, chocolate cake, chocolate pudding, ice cream",
 "options": [
  "4",
  "24",
  "72",
  "80",
  "144"
 ],
 "answer": "C",
 "solution": "Use the Fundamental Counting Principle:\n• **Meat:** Tyler chooses $1$ of $3$ meats: $\\binom{3}{1} = 3$ ways.\n• **Vegetables:** Tyler chooses $2$ different vegetables from $4$: $\\binom{4}{2} = \\frac{4 \\times 3}{2} = 6$ ways.\n• **Dessert:** Tyler chooses $1$ of $4$ desserts: $\\binom{4}{1} = 4$ ways.\nThe total number of different meals is $3 \\times 6 \\times 4 = 72$.",
 "idea": "Multiply the choices",
 "hints": [
  "He makes three decisions: meat, vegetables, dessert. Which one is trickier?",
  "Count each decision alone, then multiply. For vegetables, corn + potatoes is the same as potatoes + corn.",
  "List the pairs of vegetables in order: beans with each of the others, then corn with the ones after it, and so on."
 ],
 "steps": [
  "Count the choices for meat ($3$ ways) and dessert ($4$ ways).",
  "For vegetables, Tyler chooses $2$ different items out of $4$. Use combination formula $\\binom{4}{2} = \\frac{4 \\times 3}{2 \\times 1} = 6$ ways.",
  "Multiply the choices for each category together: $3 \\times 6 \\times 4$."
 ],
 "remember": "Independent choices multiply. When order doesn't matter, list each pair only once."
},
{
 "n": 15,
 "topic": "Algebra & Word Problems",
 "q": "Homer began peeling a pile of $44$ potatoes at the rate of $3$ potatoes per minute. Four minutes later Christen joined him and peeled at the rate of $5$ potatoes per minute. When they finished, how many potatoes had Christen peeled?",
 "options": [
  "20",
  "24",
  "32",
  "33",
  "40"
 ],
 "answer": "A",
 "solution": "In the first $4$ minutes, Homer peeled $4 \\times 3 = 12$ potatoes alone. That left $44 - 12 = 32$ potatoes. When Christen joined Homer, their combined peeling rate was $3 + 5 = 8$ potatoes per minute. The time they worked together was $32 / 8 = 4$ minutes. In those $4$ minutes, Christen peeled $4 \\times 5 = 20$ potatoes.",
 "idea": "Split the story into two parts",
 "hints": [
  "When does Christen start? What has happened before that?",
  "Part 1: Homer works alone. Part 2: they work together, so their speeds add.",
  "How many potatoes are left after Homer's 4 minutes? How many do they peel together in one minute? Use that to find the time of part 2."
 ],
 "steps": [
  "Calculate how many potatoes Homer peeled in his first $4$ minutes alone: $4 \\times 3 = 12$ potatoes.",
  "Subtract those from $44$ to find how many were left: $44 - 12 = 32$ potatoes. Together, they peel at a combined rate of $3 + 5 = 8$ potatoes per minute.",
  "Divide $32$ by $8$ to find how many minutes they worked together ($4$ minutes), then multiply by Christen's rate ($4 \\times 5$)."
 ],
 "remember": "When something changes in the story, cut it into parts and solve each part."
},
{
 "n": 16,
 "topic": "Geometry & Spatial",
 "q": "A square piece of paper, $4$ inches on a side, is folded in half vertically. Both layers are then cut in half parallel to the fold. Three new rectangles are formed, a large one and two small ones. What is the ratio of the perimeter of one of the small rectangles to the perimeter of the large rectangle?",
 "options": [
  "$\\dfrac{1}{3}$",
  "$\\dfrac{1}{2}$",
  "$\\dfrac{3}{4}$",
  "$\\dfrac{4}{5}$",
  "$\\dfrac{5}{6}$"
 ],
 "answer": "E",
 "solution": "The original square has dimensions $4 \\times 4$. When folded vertically, it has width $2$ and height $4$. Cutting both layers in half parallel to the fold cuts across the $2$-inch width at $1$ inch from the fold. Unfolding gives:\n• The central piece (containing the fold line) is a rectangle of width $1 + 1 = 2$ inches and height $4$ inches. Its perimeter is $2(2 + 4) = 12$ inches.\n• The two outer edge pieces are rectangles of width $1$ inch and height $4$ inches. The perimeter of one small rectangle is $2(1 + 4) = 10$ inches.\nThe ratio of the perimeter of a small rectangle to the large rectangle is $10 / 12 = 5/6$.",
 "idea": "Fold and cut a real piece of paper",
 "hints": [
  "Take a square of paper and do it. What happens at the fold when you open it?",
  "The piece with the fold opens up to twice its width. The other pieces do not.",
  "Write the width and height of the small rectangle and of the large one. Then find both perimeters before comparing."
 ],
 "image": "amc8-2001/q16.png",
 "imageWidth": 150,
 "steps": [
  "The $4 \\times 4$ square is folded in half vertically into a $2 \\times 4$ folded sheet. Cutting in half parallel to the fold produces two strips of width $1$ and height $4$.",
  "Unfold: the strip containing the fold becomes a large rectangle of dimensions $2 \\times 4$ (Perimeter $= 2(2 + 4) = 12$). The other two strips become two separate small rectangles of dimensions $1 \\times 4$ (Perimeter $= 2(1 + 4) = 10$).",
  "Form the ratio of the small perimeter to the large perimeter: $\\frac{10}{12}$ and simplify."
 ],
 "remember": "For paper folding, try it or draw each step. A piece on the fold opens to double width."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "For the game show Who Wants To Be A Millionaire?, the dollar values of each question are shown in the following table (where $K = 1000$):\n\n| Q | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n| \\$ | 100 | 200 | 300 | 500 | 1K | 2K | 4K | 8K | 16K | 32K | 64K | 125K | 250K | 500K | 1000K |\n\nBetween which two questions is the percent increase of the value the smallest?",
 "options": [
  "From 1 to 2",
  "From 2 to 3",
  "From 3 to 4",
  "From 11 to 12",
  "From 14 to 15"
 ],
 "answer": "B",
 "solution": "Calculate the percent increase $\\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100\\%$ for each choice:\n• **(A) 1 to 2:** $\\frac{200 - 100}{100} = \\frac{100}{100} = 100\\%$\n• **(B) 2 to 3:** $\\frac{300 - 200}{200} = \\frac{100}{200} = 50\\%$\n• **(C) 3 to 4:** $\\frac{500 - 300}{300} = \\frac{200}{300} = 66.\\overline{6}\\%$\n• **(D) 11 to 12:** $\\frac{125 - 64}{64} = \\frac{61}{64} \\approx 95.3\\%$\n• **(E) 14 to 15:** $\\frac{1000 - 500}{500} = \\frac{500}{500} = 100\\%$\nThe smallest percent increase is $50\\%$, which occurs from Question 2 to Question 3.",
 "idea": "Compare with the starting value",
 "hints": [
  "Is a rise from 100 to 200 the same percent as from 1000 to 1100? Why not?",
  "Percent increase = rise ÷ starting value. If the value doubles, it is a $100\\%$ increase.",
  "Which steps are exact doubles? Check only the other ones: write rise over start as a fraction and compare."
 ],
 "steps": [
  "Recall the percent increase formula: $\\frac{\\text{Increase}}{\\text{Original}} \\times 100\\%$.",
  "For each of the five options, read the original value and the new value from the table, find the increase, and form the fraction $\\frac{\\text{Increase}}{\\text{Original}}$.",
  "Convert or compare the five fractions to identify which interval has the smallest percent increase."
 ],
 "remember": "For percent change, always divide by the starting value, not the new one."
},
{
 "n": 18,
 "topic": "Counting & Probability",
 "q": "Two dice are thrown. What is the probability that the product of the two numbers is a multiple of $5$?",
 "options": [
  "$\\dfrac{1}{36}$",
  "$\\dfrac{1}{18}$",
  "$\\dfrac{1}{6}$",
  "$\\dfrac{11}{36}$",
  "$\\dfrac{1}{3}$"
 ],
 "answer": "D",
 "solution": "Since $5$ is prime, the product of two dice rolls is a multiple of $5$ if and only if at least one of the dice shows a $5$.\nThere are $6 \\times 6 = 36$ total possible outcomes.\nThe outcomes where NEITHER die shows a $5$ use only the $5$ numbers $\\{1, 2, 3, 4, 6\\}$, which can happen in $5 \\times 5 = 25$ ways.\nBy complementary counting, the number of outcomes with at least one $5$ is $36 - 25 = 11$.\nTherefore, the probability is $11/36$.",
 "idea": "When is a product a multiple of 5?",
 "hints": [
  "5 is prime. What must be on at least one of the dice?",
  "\"At least one\" is easier to count backwards: find the chance that it does **not** happen.",
  "How many faces of one die are not 5? Find the chance that both dice miss, then subtract from 1."
 ],
 "steps": [
  "The product is a multiple of $5$ only if at least one die shows a $5$. It is easier to count the opposite: no $5$ on either die.",
  "Each die has $5$ faces out of $6$ that are not a $5$, so the chance of no $5$ on both dice is $\\frac{5}{6} \\times \\frac{5}{6} = \\frac{25}{36}$.",
  "Subtract $\\frac{25}{36}$ from $1$."
 ],
 "remember": "For \"at least one\", find the chance of none and subtract from 1."
},
{
 "n": 19,
 "topic": "Algebra & Word Problems",
 "q": "Car M traveled at a constant speed for a given time. This is shown by the dashed line. Car N traveled at twice the speed for the same distance. If Car N's speed and time are shown as a solid line, which graph illustrates this?",
 "options": [
  "Graph A",
  "Graph B",
  "Graph C",
  "Graph D",
  "Graph E"
 ],
 "answer": "D",
 "solution": "Distance is given by $\\text{Distance} = \\text{Speed} \\times \\text{Time}$.\nCar N travels at twice the speed of Car M: $s_N = 2 s_M$. This means on the vertical \"speed\" axis, the solid line for N must be twice as high as the dashed line for M.\nSince Car N travels the same distance at twice the speed, it takes half the time: $t_N = d / (2 s_M) = \\frac{1}{2} t_M$. This means on the horizontal \"time\" axis, the solid line for N must be half as long as the dashed line for M.\nLooking at the options, Graph D shows Car N at twice the height (twice the speed) and extending for half the horizontal distance (half the time).",
 "idea": "Read the graph: height and length",
 "hints": [
  "The graph shows speed upwards and time to the right. Which car should have the higher line?",
  "Same distance at double speed: what happens to the time?",
  "Compared with the dashed line, how high should the solid line be? How long should it be? Look for both."
 ],
 "image": "amc8-2001/q19.png",
 "imageWidth": 900,
 "steps": [
  "Since Car N has twice the speed of Car M, the solid line (Car N) must be twice as high on the vertical \"speed\" axis as the dashed line (Car M).",
  "Since both cars cover the same distance, traveling at twice the speed requires half the time ($t = d/s$), so Car N's line must end at half the length along the horizontal \"time\" axis.",
  "Find the graph where line N is twice as tall and half as long as line M."
 ],
 "remember": "Same distance: twice the speed means half the time."
},
{
 "n": 20,
 "topic": "Algebra & Word Problems",
 "q": "Kaleana shows her test score to Quay, Marty and Shana, but the others keep theirs hidden. Quay thinks, \"At least two of us have the same score.\" Marty thinks, \"I didn't get the lowest score.\" Shana thinks, \"I didn't get the highest score.\" List the scores from lowest to highest for Marty (M), Quay (Q) and Shana (S).",
 "options": [
  "S, Q, M",
  "Q, M, S",
  "Q, S, M",
  "M, S, Q",
  "S, M, Q"
 ],
 "answer": "A",
 "solution": "Each student knows only Kaleana's score ($K$) and their own score:\n• Quay knows $K$ and $Q$. Quay thinks \"at least two of us have the same score\". For Quay to be certain of this without seeing Marty's or Shana's score, Quay's score must equal Kaleana's score: $Q = K$.\n• Marty knows $K$ and $M$. Marty thinks \"I didn't get the lowest score\". For Marty to be certain he didn't get the lowest score without seeing the others, his score must be strictly greater than Kaleana's: $M > K$.\n• Shana knows $K$ and $S$. Shana thinks \"I didn't get the highest score\". For Shana to be certain she didn't get the highest score, her score must be strictly less than Kaleana's: $S < K$.\nCombining these: $S < K = Q < M$, so $S < Q < M$. From lowest to highest, the order is S, Q, M.",
 "idea": "Use what each one knows",
 "hints": [
  "Each person knows only their own score and Kaleana's. So what can they compare with?",
  "Turn each thought into a comparison with Kaleana's score. Quay is sure two are the same: which two?",
  "Marty knows he isn't the lowest. So is he above or below Kaleana? Do the same for Shana, then put them on one line."
 ],
 "steps": [
  "Translate each sentence into an inequality or equality comparing the four scores $S, K, Q,$ and $M$.",
  "Link the comparisons together into a single chain from lowest score to highest score.",
  "Read off the order of $S$, $Q$, and $M$ from lowest to highest."
 ],
 "remember": "In logic puzzles, ask what each person can see. Then turn each sentence into \"more than\" or \"less than\"."
},
{
 "n": 21,
 "topic": "Algebra & Word Problems",
 "q": "The mean of a set of five different positive integers is $15$. The median is $18$. The maximum possible value of the largest of these five integers is",
 "options": [
  "19",
  "24",
  "32",
  "35",
  "40"
 ],
 "answer": "D",
 "solution": "Let the five integers in increasing order be $a < b < c < d < e$. Since the mean is $15$, their sum is $a + b + c + d + e = 5 \\times 15 = 75$.\nThe median is the third number, so $c = 18$. The sum becomes $a + b + 18 + d + e = 75 \\implies a + b + d + e = 57$.\nTo maximize the largest integer $e$, we must minimize $a, b,$ and $d$:\n• $a$ and $b$ must be distinct positive integers less than $18$. The smallest possible values are $a = 1$ and $b = 2$.\n• $d$ must be an integer strictly between $18$ and $e$. The smallest possible value for $d$ is $19$.\nNow substitute these minimum values into the sum:\n$1 + 2 + 18 + 19 + e = 75 \\implies 40 + e = 75 \\implies e = 35$.\nThus, the maximum possible value of the largest integer is $35$.",
 "idea": "Make the others small",
 "hints": [
  "The total is fixed. If you want one number as big as possible, what should the others be?",
  "Put the five numbers in order. The middle one is 18. Make each of the other three as small as the rules allow.",
  "What are the two smallest different positive integers? What is the smallest number allowed just after 18? Then use the total."
 ],
 "steps": [
  "With $5$ numbers having a mean of $15$, the sum of all five numbers is $5 \\times 15 = 75$. Write the numbers in order: $a < b < c < d < e$.",
  "The median is $c = 18$. To make the largest number $e$ as big as possible, make $a, b,$ and $d$ as small as possible: the smallest distinct positive integers are $a = 1$ and $b = 2$; the smallest integer greater than $18$ is $d = 19$.",
  "Substitute into the sum: $1 + 2 + 18 + 19 + e = 75$ and solve for $e$."
 ],
 "remember": "Fixed total: to make one number the largest, make all the others as small as possible."
},
{
 "n": 22,
 "topic": "Algebra & Word Problems",
 "q": "On a twenty-question test, each correct answer is worth $5$ points, each unanswered question is worth $1$ point and each incorrect answer is worth $0$ points. Which of the following scores is NOT possible?",
 "options": [
  "90",
  "91",
  "92",
  "95",
  "97"
 ],
 "answer": "E",
 "solution": "Let $c$ be the number of correct answers, $u$ be unanswered, and $w$ be wrong, with $c + u + w = 20$. The score is $S = 5c + u$.\nSince $u \\le 20 - c$, the maximum score for a given $c$ is $5c + (20 - c) = 4c + 20$.\n• If $c = 20$: Score $= 100$.\n• If $c = 19$: Maximum score is $5(19) + 1 = 96$ (with 1 unanswered). If the 1 remaining question is wrong, score is $95$.\n• If $c \\le 18$: Maximum score is $5(18) + 2 = 92$.\nNotice the scores possible between $92$ and $100$ are $95, 96,$ and $100$.\nA score of $97$ would require $c = 19$ (which caps at $96$) or $c = 20$ (which is $100$). Thus, $97$ is impossible.",
 "idea": "Look near the top",
 "hints": [
  "The best score is 100. What is the next best score you can get?",
  "Start from all 20 correct and change one question. What are the two possible scores?",
  "With 19 correct answers, what is the highest score? Which scores lie between that and 100?"
 ],
 "steps": [
  "The score formula is $5c + u$, where $c + u \\le 20$. The maximum possible score is $20 \\times 5 = 100$.",
  "Check scores near $100$: if $c = 19$, the maximum score is $19 \\times 5 + 1 = 96$. If $c = 20$, the score is $100$.",
  "Notice that no score can fall strictly between $96$ and $100$. Check the answer choices to identify which score lies in that impossible gap."
 ],
 "remember": "Look at the biggest cases first. Gaps often appear near the top."
},
{
 "n": 23,
 "topic": "Geometry & Spatial",
 "q": "Points $R, S$ and $T$ are vertices of an equilateral triangle, and points $X, Y$ and $Z$ are midpoints of its sides. How many noncongruent triangles can be drawn using any three of these six points as vertices?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "20"
 ],
 "answer": "D",
 "solution": "Let the side length of equilateral $\\triangle RST$ be $2$. Then the side lengths between the six points $\\{R, S, T, X, Y, Z\\}$ can be determined:\n• Distance between adjacent midpoint and vertex $= 1$\n• Distance between two midpoints $= 1$\n• Distance between two vertices $= 2$\n• Distance between a vertex and the opposite midpoint (altitude) $= \\sqrt{2^2 - 1^2} = \\sqrt{3}$.\nAny three noncollinear points form a triangle. The possible sets of side lengths are:\n1. Side lengths $(1, 1, 1)$: An equilateral triangle of side $1$ (e.g. $\\triangle XYZ$ or $\\triangle RXY$).\n2. Side lengths $(2, 2, 2)$: The original large equilateral triangle of side $2$ ($\\triangle RST$).\n3. Side lengths $(1, \\sqrt{3}, 2)$: A $30^\\circ-60^\\circ-90^\\circ$ right triangle (e.g. $\\triangle RXZ$).\n4. Side lengths $(1, 1, \\sqrt{3})$: An obtuse isosceles triangle with angles $30^\\circ-30^\\circ-120^\\circ$ (e.g. $\\triangle SXY$).\nThere are no other noncongruent triangles possible. Thus, exactly $4$ noncongruent triangles can be formed.",
 "idea": "Sort by shape",
 "hints": [
  "Many triangles have the same size and shape. Those count only once.",
  "Go through types: all big points, all midpoints, and mixtures. Draw one of each type.",
  "Draw the figure and try: three corners, two corners and a midpoint, one corner and two midpoints, three midpoints. Which ones are the same shape? Mixtures can give more than one shape."
 ],
 "image": "amc8-2001/q23.png",
 "imageWidth": 300,
 "steps": [
  "Let the large equilateral triangle have side length $2$. The distances between any pairs among the $6$ points are $1$, $\\sqrt{3}$ (the altitude), or $2$.",
  "Systematically list all valid combinations of three lengths from $\\{1, \\sqrt{3}, 2\\}$ that satisfy the triangle inequality and can be formed by three non-collinear points among the $6$ points.",
  "Count how many distinct noncongruent sets of side lengths you found."
 ],
 "remember": "To count different shapes, sort them into types and drop the repeats."
},
{
 "n": 24,
 "topic": "Geometry & Spatial",
 "q": "Each half of this figure is composed of $3$ red triangles, $5$ blue triangles and $8$ white triangles. When the upper half is folded down over the centerline, $2$ pairs of red triangles coincide, as do $3$ pairs of blue triangles. There are $2$ red-white pairs. How many white pairs coincide?",
 "options": [
  "4",
  "5",
  "6",
  "7",
  "9"
 ],
 "answer": "B",
 "solution": "Each half has $3$ red (R), $5$ blue (B), and $8$ white (W) triangles, for a total of $16$ triangles per half and $16$ overlapping pairs when folded.\nLet the pairs be denoted by $(X, Y)$:\n• Red pairs: There are $3$ red triangles on top and $3$ on bottom. $2$ pairs of red coincide: $2$ (R, R) pairs. This leaves $3 - 2 = 1$ red triangle in each half that must pair with a non-red triangle.\n• We are given there are $2$ red-white (R, W) pairs. Since only $1$ red triangle remains in the top half and $1$ in the bottom, these two (R, W) pairs must be $1$ (R_top, W_bottom) and $1$ (W_top, R_bottom). All red triangles are now accounted for.\n• Blue pairs: $3$ pairs of blue coincide: $3$ (B, B) pairs. This leaves $5 - 3 = 2$ blue triangles in each half to pair with non-blue triangles. Since all red triangles are already paired, these remaining $2$ blue triangles in each half must pair with white triangles! This creates $2 + 2 = 4$ blue-white (B, W) pairs ($2$ from top and $2$ from bottom).\n• Now count the white triangles: Each half has $8$ white triangles. In each half, $1$ white pairs with red, and $2$ white pair with blue. That leaves $8 - 1 - 2 = 5$ white triangles in each half to pair with white triangles from the other half.\nTherefore, exactly $5$ pairs of white triangles coincide.",
 "idea": "Use up one colour at a time",
 "hints": [
  "Look at one half only. When it is folded, each triangle meets one from the other half.",
  "Start with red, because you know the most about it. Cross off triangles as they get a partner.",
  "After the red-red pairs, how many reds are left in each half, and what do they meet? Then do the same for blue. Whatever white is left must meet white."
 ],
 "image": "amc8-2001/q24.png",
 "imageWidth": 300,
 "steps": [
  "Each half has $3$ Red, $5$ Blue, and $8$ White triangles ($16$ total pairs). Start with Red: $2$ pairs are (R, R), leaving $3 - 2 = 1$ Red in each half.",
  "There are $2$ (R, W) pairs, which uses up the $1$ leftover Red in each half. Next look at Blue: $3$ pairs are (B, B), leaving $5 - 3 = 2$ Blue in each half. Since Red is fully matched, these leftover Blue triangles must pair with White ($2$ W in each half).",
  "Of the $8$ White triangles in each half, $1$ is paired with Red and $2$ are paired with Blue. Subtract those from $8$ to find how many (W, W) pairs remain."
 ],
 "remember": "In matching puzzles, finish one colour completely before you start the next."
},
{
 "n": 25,
 "topic": "Number Theory & Arithmetic",
 "q": "There are $24$ four-digit whole numbers that use each of the four digits $2, 4, 5$ and $7$ exactly once. Only one of these four-digit numbers is a multiple of another one. Which of the following is it?",
 "options": [
  "5724",
  "7245",
  "7254",
  "7425",
  "7542"
 ],
 "answer": "D",
 "solution": "Let the multiple be $M$ and the smaller number be $N$, so $M = k \\times N$ for some integer $k \\ge 2$.\nThe sum of the digits is $2 + 4 + 5 + 7 = 18$. Since $18$ is divisible by $9$, every one of the $24$ numbers is divisible by $9$. Thus $N$ and $M$ are both multiples of $9$.\nThe smallest possible number using these digits is $2457$, and the largest is $7542$.\nIf $k \\ge 4$, then $k \\times N \\ge 4 \\times 2457 = 9828$, and any larger $N$ would exceed four digits (and $9828$ does not use the digits). If $N = 2457$ and $k = 3$, $3 \\times 2457 = 7371$ (digits don't match). If $k = 2$, $2 \\times N$ must be even, but among the choices, $7425$ and $7245$ end in $5$ (odd). If $N$ ends in $5$, then $M$ must end in $5$ (since $N \\times \\text{odd} = \\text{odd}$ ending in $5$). For $M = 3N$ with $N$ ending in $5$, $N = 2475 \\implies 3 \\times 2475 = 7425$. Both $2475$ and $7425$ use the digits $2, 4, 5, 7$! Therefore, the multiple is $7425$.",
 "idea": "Limit the multiplier",
 "hints": [
  "How many times bigger can the largest number be than the smallest one?",
  "Make the smallest and largest numbers from 2, 4, 5 and 7. Then the multiplier can only be 2 or 3.",
  "Divide each choice by 2 and by 3 where it goes exactly. Does the result use the digits 2, 4, 5 and 7?"
 ],
 "steps": [
  "Note that the sum of the digits $2 + 4 + 5 + 7 = 18$, so all $24$ numbers are multiples of $9$. The smallest possible number is $2457$ and the largest is $7542$.",
  "The ratio $M / N$ can only be $2$ or $3$ (since $4 \\times 2457 = 9828 > 7542$).",
  "Test dividing the answer choices for $M$ by $2$ or $3$ to find the one whose quotient $N$ uses the exact digits $\\{2, 4, 5, 7\\}$."
 ],
 "remember": "Find the smallest and biggest possible first. That leaves only a few cases to test."
}
]);
