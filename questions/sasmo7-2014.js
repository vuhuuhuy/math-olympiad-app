addPaper("sasmo7-2014", [
{
 "n": 1,
 "topic": "Algebra & Word Problems",
 "q": "Find the next term of the following sequence: $2, 1, 3, 4, 7, \\dots$",
 "options": [
  "10",
  "9",
  "13",
  "11",
  "12"
 ],
 "answer": "D",
 "solution": "From the third term onwards, each term is obtained by adding the previous two terms ($4 + 7 = 11$).",
 "idea": "Look at two neighbours",
 "hints": [
  "What happens if you add two numbers next to each other?",
  "Test the rule on every number you can see.",
  "$2 + 1$, $1 + 3$, $3 + 4$: what do they give?"
 ],
 "steps": [
  "Check the relationship between consecutive terms starting from the third term: notice that $2 + 1 = 3$, $1 + 3 = 4$, and $3 + 4 = 7$.",
  "Identify the rule for this sequence: from the third term onward, every term is equal to the sum of the two terms immediately before it ($a_n = a_{n-1} + a_{n-2}$).",
  "Add the last two given terms in the sequence, $4$ and $7$, to find the next term."
 ],
 "remember": "If differences don't help, test the sum of the two numbers before."
},
{
 "n": 2,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the product of the highest common factor (HCF) and the lowest common multiple (LCM) of 8 and 12.",
 "options": [
  "120",
  "48",
  "96",
  "192",
  "24"
 ],
 "answer": "C",
 "solution": "For any two positive integers $a$ and $b$, $\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$. Thus, $8 \\times 12 = 96$.",
 "idea": "A handy rule",
 "hints": [
  "Find HCF and LCM of 4 and 6. Multiply them. What do you notice?",
  "Compare the product with $4 \\times 6$. Test the rule with another pair.",
  "So do you need the HCF and the LCM of 8 and 12 at all?"
 ],
 "steps": [
  "Recall the fundamental relationship between the highest common factor and lowest common multiple of any two positive integers $a$ and $b$: $\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$.",
  "Substitute $a = 8$ and $b = 12$ into the identity (you can also double-check by finding $\\text{HCF}(8, 12) = 4$ and $\\text{LCM}(8, 12) = 24$ separately).",
  "Multiply $8 \\times 12$ (or multiply the HCF and LCM you found) to calculate the final product."
 ],
 "remember": "HCF × LCM = product of the two numbers."
},
{
 "n": 3,
 "topic": "Algebra & Word Problems",
 "q": "Solve for $x$ and $y$ in the equation: $(x+7)^2 + \\sqrt{y-8} = 0$.",
 "options": [
  "x = 7, y = 8",
  "x = 7, y = -8",
  "x = -7, y = 8",
  "x = 0, y = 0",
  "x = -7, y = -8"
 ],
 "answer": "C",
 "solution": "Since $(x+7)^2 \\ge 0$ and $\\sqrt{y-8} \\ge 0$, their sum can only be 0 if both terms equal 0. Thus, $x = -7$ and $y = 8$.",
 "idea": "Can these be negative?",
 "hints": [
  "Can a square be less than 0? And a square root?",
  "If two numbers that are never negative add to 0, what must each of them be?",
  "Set each part equal to 0 and solve the two small equations."
 ],
 "steps": [
  "Observe the sign of each term on the left-hand side: for real numbers, any square is always greater than or equal to zero, $(x + 7)^2 \\ge 0$, and any principal square root is also greater than or equal to zero, $\\sqrt{y - 8} \\ge 0$.",
  "Because two non-negative numbers can only add up to $0$ if each number is individually equal to $0$, set both expressions equal to zero: $(x + 7)^2 = 0$ and $\\sqrt{y - 8} = 0$.",
  "Solve the two resulting equations, $x + 7 = 0$ and $y - 8 = 0$, to find the values of $x$ and $y$."
 ],
 "remember": "A sum of squares or roots is 0 only if every part is 0."
},
{
 "n": 4,
 "topic": "Algebra & Word Problems",
 "q": "The last day of 2013 was a Tuesday. There are 365 days in 2014. On what day of the week will 2014 end?",
 "options": [
  "Wednesday",
  "Friday",
  "Monday",
  "Thursday",
  "Tuesday"
 ],
 "answer": "A",
 "solution": "$365 = 52 \\times 7 + 1$ day. Since 2013 ended on Tuesday, 2014 ends 1 day later, on Wednesday.",
 "idea": "Full weeks don't matter",
 "hints": [
  "How many full weeks are in 365 days?",
  "After full weeks the weekday is the same. Count only the days left over.",
  "What remainder does 365 leave with 7? Go that far from Tuesday."
 ],
 "steps": [
  "Since the days of the week repeat every $7$ days, divide the total number of days in 2014 by $7$: $365 \\div 7$.",
  "Write $365$ in quotient-remainder form: $365 = 52 \\times 7 + 1$. This means 2014 has $52$ full weeks plus $1$ extra day.",
  "Starting from the last day of 2013 (Tuesday), move forward by that remainder of $1$ day to determine the day of the week on which 2014 ends."
 ],
 "remember": "A normal year moves the weekday by 1."
},
{
 "n": 5,
 "topic": "Algebra & Word Problems",
 "q": "What is the maximum number of parts that can be obtained from cutting a circular disc using 3 straight cuts?",
 "options": [
  "7",
  "9",
  "5",
  "8",
  "6"
 ],
 "answer": "A",
 "solution": "The maximum number of regions formed by $n$ cuts is $\\frac{n(n+1)}{2} + 1$. For $n = 3$, $\\frac{3 \\times 4}{2} + 1 = 7$.",
 "idea": "Each cut crosses the others",
 "hints": [
  "Draw it. How many parts do two cuts give at most?",
  "A new cut adds the most parts when it crosses all the old cuts at different points.",
  "The first cut adds 1 part, the second adds 2. How many does the third add if it crosses both?"
 ],
 "steps": [
  "Start with $1$ whole circular disc ($0$ cuts gives $1$ part), then draw the $1$-st straight cut across it to split it into $2$ parts (adding $1$ new part).",
  "To maximize the number of parts, make each new cut cross every previous cut at distinct points inside the circle: the $2$-nd cut crosses $1$ previous line (passing through $2$ regions and adding $2$ new parts), and the $3$-rd cut crosses both previous lines (passing through $3$ regions and adding $3$ new parts).",
  "Add the initial $1$ part to all the newly created parts, $1 + 1 + 2 + 3$ (or evaluate the formula $\\frac{n(n+1)}{2} + 1$ at $n = 3$), to find the maximum number of parts."
 ],
 "remember": "The $n$th cut adds at most $n$ new parts."
},
{
 "n": 6,
 "topic": "Algebra & Word Problems",
 "q": "A man bought two paintings and sold them for \\$300 each. He made a 20% profit on the first painting, but a 20% loss on the second painting. Overall, did he make a profit, loss, or break even?",
 "options": [
  "Loss of \\$50",
  "Break even",
  "Profit of \\$25",
  "Profit of \\$50",
  "Loss of \\$25"
 ],
 "answer": "E",
 "solution": "Cost of 1st painting = \\$300 / 1.2 = \\$250 (profit \\$50). Cost of 2nd painting = \\$300 / 0.8 = \\$375 (loss \\$75). Net result = \\$50 - \\$75 = -\\$25 (loss of \\$25).",
 "idea": "What did each one cost?",
 "hints": [
  "Is a $20\\%$ profit as much money as a $20\\%$ loss here? What is the $20\\%$ taken from?",
  "The percent is taken from the cost, not from \\$300. Find both costs.",
  "\\$300 is $120\\%$ of the first cost and $80\\%$ of the second. Add the two costs and compare with \\$600."
 ],
 "steps": [
  "Each painting sold for $\\$300$, so the total selling price is $\\$300 + \\$300 = \\$600$. Recognize that a $20\\%$ profit on the first painting means $\\$300$ equals $120\\%$ (or $1.2$) of its original cost price, while a $20\\%$ loss on the second painting means $\\$300$ equals $80\\%$ (or $0.8$) of its original cost price.",
  "Calculate the original cost price of each painting separately: compute $\\$300 \\div 1.2$ for the first painting and $\\$300 \\div 0.8$ for the second painting.",
  "Add the two cost prices together to get the total cost, then compare it with the $\\$600$ total selling price by subtracting to determine whether there was an overall profit or loss and by how much."
 ],
 "remember": "Profit and loss percents are always of the cost price."
},
{
 "n": 7,
 "topic": "Algebra & Word Problems",
 "q": "Solve for $x$: $\\sqrt{x+\\sqrt{x+\\sqrt{x+\\dots}}} = 2$.",
 "options": [
  "x = 4",
  "x = 8",
  "x = 2",
  "x = 6",
  "x = 1"
 ],
 "answer": "C",
 "solution": "Squaring both sides gives $x + \\sqrt{x+\\sqrt{x+\\dots}} = 4 \\implies x + 2 = 4 \\implies x = 2$.",
 "idea": "The same thing inside",
 "hints": [
  "Look under the first root, after \"$x\\, +$\". Have you seen that before?",
  "The part inside is the same endless expression. So it has the same value, 2.",
  "Now you have $\\sqrt{x + 2} = 2$. What must be under the root?"
 ],
 "steps": [
  "Look closely at the expression inside the outermost square root: because the pattern continues forever, the nested part $\\sqrt{x+\\sqrt{x+\\sqrt{x+\\dots}}}$ is identical to the whole expression, which equals $2$.",
  "Square both sides of $\\sqrt{x + \\sqrt{x + \\sqrt{x + \\dots}}} = 2$ to remove the outer square root, giving $x + \\sqrt{x + \\sqrt{x + \\dots}} = 2^2 = 4$.",
  "Replace $\\sqrt{x + \\sqrt{x + \\dots}}$ with $2$ to form the equation $x + 2 = 4$, and solve for $x$."
 ],
 "remember": "In endless patterns, the inside is a copy of the whole."
},
{
 "n": 8,
 "topic": "Algebra & Word Problems",
 "q": "Given $xyz = 2014$, where $x, y, z$ are positive integers such that $x < y < z$, how many possible triples $(x, y, z)$ are there?",
 "options": [
  "6",
  "5",
  "3",
  "4",
  "8"
 ],
 "answer": "D",
 "solution": "$2014 = 2 \\times 19 \\times 53$. Triples with $x < y < z$ are (1, 2, 1007), (1, 19, 106), (1, 38, 53), and (2, 19, 53) — total 4 triples.",
 "idea": "Break into primes",
 "hints": [
  "Which primes make 2014?",
  "Share the primes among three different numbers. The number 1 is allowed too.",
  "Case 1: $x$ is 1. How many ways are there to split the primes into two numbers? Case 2: no 1."
 ],
 "steps": [
  "Find the prime factorization of $2014$: divide by $2$ to get $1007$, then factor $1007 = 19 \\times 53$, giving $2014 = 2 \\times 19 \\times 53$.",
  "Split into two cases based on whether the smallest integer $x$ equals $1$:\n• Case 1 ($x = 1$): Then $yz = 2 \\times 19 \\times 53$ with $1 < y < z$, so split the three primes into two factors where $y$ is the smaller factor ($y$ can be $2$, $19$, or $2 \\times 19$).\n• Case 2 ($x > 1$): None of the numbers is $1$, so the three distinct primes $2$, $19$, and $53$ must be assigned in increasing order to $x < y < z$.",
  "List every valid triple $(x, y, z)$ from Case 1 and Case 2, verify each satisfies $x < y < z$, and count the total number of triples."
 ],
 "remember": "List factorings with cases: with 1 and without 1."
},
{
 "n": 9,
 "topic": "Algebra & Word Problems",
 "q": "At a workshop, there are 27 participants. Each of them shakes hands once with everyone else. How many handshakes are there in total?",
 "options": [
  "325",
  "351",
  "702",
  "350",
  "378"
 ],
 "answer": "B",
 "solution": "Total handshakes = $\\frac{27 \\times 26}{2} = 351$.",
 "idea": "Everybody with everybody",
 "hints": [
  "How many hands does one person shake?",
  "Multiply by the number of people. How often is each handshake counted?",
  "$27 \\times 26$ counts each handshake twice. Halve 26 first."
 ],
 "steps": [
  "Count from one participant's point of view: each of the $27$ participants shakes hands with the remaining $27 - 1 = 26$ people.",
  "Multiplying $27 \\times 26$ counts every handshake twice (once for each of the two people involved), so use the handshake formula $\\frac{n(n - 1)}{2}$ with $n = 27$.",
  "Calculate $\\frac{27 \\times 26}{2}$ (tip: compute $26 \\div 2 = 13$ first, then multiply $27 \\times 13$) to find the total number of handshakes."
 ],
 "remember": "Handshakes: $n \\times (n - 1) \\div 2$."
},
{
 "n": 10,
 "topic": "Algebra & Word Problems",
 "q": "A perfect number is a positive integer equal to the sum of its proper factors. Find the next perfect number after 6.",
 "options": [
  "24",
  "12",
  "28",
  "18",
  "32"
 ],
 "answer": "C",
 "solution": "Proper factors of 28 are 1, 2, 4, 7, and 14. Their sum is $1 + 2 + 4 + 7 + 14 = 28$.",
 "idea": "Test the choices",
 "hints": [
  "The factors of 6 are 1, 2, 3 without 6 itself. What is their sum?",
  "Do the same with the choices: list the factors, leave out the number and add.",
  "List factors in pairs, for example $1 \\times 24$, $2 \\times 12, \\ldots$ Which sum is exactly the number?"
 ],
 "steps": [
  "Understand what \"proper factors\" means using the example $6$: its factors excluding $6$ itself are $1, 2, 3$, and $1 + 2 + 3 = 6$.",
  "Use the Euclid–Euler formula for even perfect numbers, $2^{p-1}(2^p - 1)$, where $2^p - 1$ is prime: setting $p = 2$ gives $2^1 \\times (2^2 - 1) = 6$. Try the next prime exponent $p = 3$ (checking that $2^3 - 1 = 7$ is prime) to form $2^2 \\times (2^3 - 1)$. (Alternatively, list and sum the proper factors of each candidate number.)",
  "Evaluate $2^2 \\times (2^3 - 1)$ and verify your result by listing all of its proper factors and checking that their sum equals the number itself."
 ],
 "remember": "List factors in pairs, so none is missing."
},
{
 "n": 11,
 "topic": "Geometry & Spatial",
 "q": "The dimensions of a rectangle are $x\\text{ cm}$ by $y\\text{ cm}$ (where $x, y$ are integers) such that the area and perimeter are numerically equal. Find all possible dimensions.",
 "options": [
  "4 by 4 only",
  "2 by 4, 4 by 2",
  "3 by 6 and 6 by 3 only",
  "3 by 6, 4 by 4, 6 by 3",
  "3 by 3, 6 by 6"
 ],
 "answer": "D",
 "solution": "$xy = 2(x+y) \\implies y = \\frac{2x}{x-2} = 2 + \\frac{4}{x-2}$. Integer solutions for $x > 2$ are $(3,6)$, $(4,4)$, and $(6,3)$.",
 "idea": "Test, then make sure",
 "hints": [
  "What does \"numerically equal\" mean for a 4 by 4 square?",
  "Write it as $x \\times y = 2x + 2y$. Try $x = 3, 4, 5, \\ldots$",
  "If $x = 3$: $3y = 6 + 2y$. What is $y$? Go on until the pairs repeat."
 ],
 "steps": [
  "Write an equation equating the rectangle's area and perimeter: $xy = 2(x + y) = 2x + 2y$.",
  "Move all variable terms to the left side and add $4$ to both sides so the expression factors neatly: $xy - 2x - 2y + 4 = 4$, which factors into $(x - 2)(y - 2) = 4$.",
  "Since $x$ and $y$ are positive integers (and $x, y > 2$ because $xy = 2x + 2y$), list all pairs of positive integer factors $(x - 2, y - 2)$ whose product is $4$—namely $(1, 4)$, $(2, 2)$, and $(4, 1)$—and add $2$ to each value to get all possible dimensions $(x, y)$."
 ],
 "remember": "Put in one number after another, and find the other one each time."
},
{
 "n": 12,
 "topic": "Algebra & Word Problems",
 "q": "If $a$ and $b$ are positive integers such that $a < b$ and $a^b = b^a$, find $a$ and $b$.",
 "options": [
  "a = 2, b = 4",
  "a = 2, b = 8",
  "a = 4, b = 16",
  "a = 3, b = 9",
  "a = 1, b = 2"
 ],
 "answer": "A",
 "solution": "$2^4 = 4^2 = 16$. This is the unique solution in positive integers for $a < b$.",
 "idea": "Try small numbers",
 "hints": [
  "What if $a = 1$? Is there a $b$?",
  "Try $a = 2$ and compare $2^b$ with $b^2$ for $b = 3, 4, 5$.",
  "Test the choices: work out both powers for each of them."
 ],
 "steps": [
  "Test the smallest positive integer $a = 1$: the equation $1^b = b^1$ gives $1 = b$, which violates $a < b$. Therefore, $a$ must be at least $2$.",
  "Substitute $a = 2$ into $a^b = b^a$ to get $2^b = b^2$, and test small integer values $b > 2$ (such as $b = 3, 4, 5, \\dots$). Note also that for $a \\ge 3$ and $b > a$, $a^b$ is always strictly larger than $b^a$ (for instance, $3^4 = 81 > 4^3 = 64$), so no solutions exist for $a \\ge 3$.",
  "Evaluate both $2^b$ and $b^2$ for the small integers $b > 2$ until you find the unique pair $(a, b)$ that makes both sides equal."
 ],
 "remember": "With powers, test small numbers. They grow very fast."
},
{
 "n": 13,
 "topic": "Algebra & Word Problems",
 "q": "Find the value of $\\frac{1}{1+2\\left(\\frac{1}{1+2(\\dots)}\\right)}$.",
 "options": [
  "1/3",
  "2/3",
  "1/4",
  "1/2",
  "1"
 ],
 "answer": "D",
 "solution": "Let $x$ be the value. Then $\\frac{1}{1+2x} = x \\implies 2x^2 + x - 1 = 0 \\implies (2x-1)(x+1) = 0$. Since $x > 0$, $x = 1/2$.",
 "idea": "The same thing inside",
 "hints": [
  "Cover the outer fraction. What do you see in the bracket?",
  "The bracket has the same value as the whole. Call it $x$.",
  "So $x = \\frac{1}{1 + 2x}$. Test the choices: which one makes both sides equal?"
 ],
 "steps": [
  "Let $x$ represent the value of the entire infinite expression: $x = \\frac{1}{1+2\\left(\\frac{1}{1+2(\\dots)}\\right)}$. Notice that the expression inside the parentheses is identical to $x$ itself, so rewrite the equation as $x = \\frac{1}{1 + 2x}$.",
  "Multiply both sides by $(1 + 2x)$ to clear the denominator, getting $x(1 + 2x) = 1$, and rearrange all terms to one side to form the quadratic equation $2x^2 + x - 1 = 0$.",
  "Factor the quadratic equation $2x^2 + x - 1 = 0$ into two binomials, solve for $x$, and keep only the positive root (since the original expression is made entirely of positive numbers)."
 ],
 "remember": "Endless pattern: call it $x$ and find it again inside."
},
{
 "n": 14,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the last digit of $2014^{2014}$.",
 "options": [
  "0",
  "4",
  "8",
  "6",
  "2"
 ],
 "answer": "D",
 "solution": "Powers of 4 end in 4 for odd exponents and 6 for even exponents. Since 2014 is even, the last digit is 6.",
 "idea": "Watch the last digit",
 "hints": [
  "Only the 4 matters. Why?",
  "Write the last digits of $4, 4^2, 4^3, 4^4$.",
  "What happens for odd exponents, what for even ones? Which kind is 2014?"
 ],
 "steps": [
  "Only the last digit of the base determines the last digit of a power, so the units digit of $2014^{2014}$ is the same as the units digit of $4^{2014}$.",
  "Compute the units digits of the first few powers of $4$: $4^1 = 4$, $4^2 = 16$ (ends in $6$), $4^3 = 64$ (ends in $4$), and $4^4 = 256$ (ends in $6$). Notice the pattern repeats every $2$ powers: odd exponents end in $4$, and even exponents end in $6$.",
  "Check whether the exponent $2014$ is odd or even, and pick the corresponding units digit from the $2$-step cycle."
 ],
 "remember": "Powers of 4 end in 4 or 6."
},
{
 "n": 15,
 "topic": "Algebra & Word Problems",
 "q": "Draw consecutive line segments to pass through all 9 points arranged in a $3 \\times 3$ grid. What is the minimum number of line segments required?",
 "options": [
  "6",
  "4",
  "3",
  "7",
  "5"
 ],
 "answer": "B",
 "solution": "By extending lines beyond the grid boundary, all 9 points can be connected using 4 continuous straight line segments.",
 "idea": "Go outside the square",
 "hints": [
  "Try it with a pencil. Must your lines stop at the last dot?",
  "Let the lines go beyond the dots before you turn.",
  "Begin in a corner and draw a line along one side, one step too far. Then turn on a slant through two dots."
 ],
 "steps": [
  "Imagine the $3 \\times 3$ grid of dots on a coordinate plane from $(0,0)$ to $(2,2)$. Staying strictly inside the $3 \\times 3$ boundary wastes turns, so allow your line segments to extend past the outer dots.",
  "Try this connected path: start at the top-left dot $(0,2)$ and draw a vertical segment straight down through the left column past $(0,0)$ to $(0,-1)$. Next, draw a diagonal segment from $(0,-1)$ through $(1,0)$ and $(2,1)$, extending past the right edge to $(3,2)$.",
  "From $(3,2)$, draw a horizontal segment left along the top row back to $(0,2)$, and finally draw a diagonal segment through the remaining unvisited dots $(1,1)$ and $(2,0)$. Count the total number of consecutive line segments used (and confirm that fewer segments cannot cover all $9$ dots)."
 ],
 "remember": "Don't add rules that the question doesn't have."
},
{
 "n": 16,
 "topic": "Number Theory & Arithmetic",
 "q": "What are the last 5 digits of the sum $1 + 11 + 111 + \\dots + 111\\dots111$ (2014 digits)?",
 "options": [
  "23444",
  "34544",
  "43444",
  "12344",
  "34344"
 ],
 "answer": "E",
 "solution": "Summing column-by-column from right to left with carries yields the last 5 digits 34344.",
 "idea": "Column by column",
 "hints": [
  "Write a few of the numbers under each other. How many ones are in the units column?",
  "Add column by column and carry, like in a normal sum. Each column has one 1 fewer.",
  "Units: 2014 ones. Write the last digit, carry the rest. Tens: 2013 ones and the carry. Go on for five columns."
 ],
 "steps": [
  "Align all $2014$ numbers vertically by their rightmost digit. Count how many $1$s sit in each of the last five columns: $2014$ ones in the units place, $2013$ in the tens place, $2012$ in the hundreds place, $2011$ in the thousands place, and $2010$ in the ten-thousands place.",
  "Add from right to left, keeping the last digit and carrying the rest to the next column:\n• Units place: $2014 \\times 1 = 2014$ $\\rightarrow$ write $4$, carry $201$.\n• Tens place: $2013 + 201 = 2214$ $\\rightarrow$ write $4$, carry $221$.\n• Hundreds place: $2012 + 221 = 2233$ $\\rightarrow$ write $3$, carry $223$.",
  "Repeat this step for the next two columns: add $2011 + 223$ to get the thousands digit and its carry, then add $2010$ plus that carry to get the ten-thousands digit, and write the last $5$ digits from left to right."
 ],
 "remember": "For many numbers, count what is in each column and carry."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "What is the least number of cuts required to cut 10 identical sausages so that they can be shared equally among 18 people?",
 "options": [
  "16",
  "18",
  "20",
  "15",
  "14"
 ],
 "answer": "A",
 "solution": "Using the cut formula $n - \\text{HCF}(m, n) = 18 - \\text{HCF}(10, 18) = 18 - 2 = 16$ cuts.",
 "idea": "Put them in a line",
 "hints": [
  "Imagine the sausages end to end. Where would you cut for 18 equal parts?",
  "You need 17 places between 18 parts. Some of these places are already gaps between sausages.",
  "10 and 18 have a common factor. Where does a cutting place fall exactly on a gap?"
 ],
 "steps": [
  "Simplify the sharing problem using $\\text{HCF}(10, 18) = 2$: dividing $10$ sausages among $18$ people is equivalent to $2$ identical groups of $5$ sausages shared equally among $9$ people.",
  "For one group of $5$ sausages lined up end-to-end to be split into $9$ equal portions (each $\\frac{5}{9}$ of a sausage), you need $9 - 1 = 8$ dividing cuts. Because $\\text{HCF}(5, 9) = 1$, none of those cuts lands on the $4$ existing gaps between sausages, so each group requires $8$ cuts (equivalently, apply the general cut formula $n - \\text{HCF}(m, n)$ with $m = 10$ sausages and $n = 18$ people).",
  "Multiply the cuts needed per group by $2$ groups (or evaluate $18 - \\text{HCF}(10, 18)$) to find the minimum number of cuts."
 ],
 "remember": "Cuts = people − greatest common factor of sausages and people."
},
{
 "n": 18,
 "topic": "Number Theory & Arithmetic",
 "q": "An L-shape consists of 3 identical squares. To divide it into 4 identical parts, into how many total smaller sub-squares must the shape be subdivided?",
 "options": [
  "16",
  "8",
  "9",
  "6",
  "12"
 ],
 "answer": "E",
 "solution": "Since $\\text{LCM}(3, 4) = 12$, subdivide the shape into 12 smaller squares, then regroup into 4 identical shapes of 3 sub-squares each.",
 "idea": "A number for both",
 "hints": [
  "Into how many equal pieces must the whole shape be divisible?",
  "There are 3 squares and you want 4 parts. The number of small squares must fit both.",
  "Cut each square into 4 small ones. How many small squares are there? Do they share into 4 equal parts?"
 ],
 "steps": [
  "Currently the L-shape consists of $3$ identical large squares, and we want to divide it into $4$ identical parts.",
  "For the $4$ identical parts to each consist of the same whole number of smaller sub-squares, the total number of sub-squares must be a multiple of $4$. At the same time, subdividing each of the $3$ original squares identically (for example, splitting each into a $2 \\times 2$ grid of $4$ sub-squares so the parts can form $4$ smaller L-shapes of $3$ sub-squares each) makes the total a multiple of $3$.",
  "Compute $\\text{LCM}(3, 4)$ (i.e. $3 \\times 4$) to find the minimum total number of smaller sub-squares required."
 ],
 "remember": "To share into 4 what is made of 3, use a common multiple."
},
{
 "n": 19,
 "topic": "Algebra & Word Problems",
 "q": "Solve the equation: $x^5 + 2x^3 - x^2 - 2 = 0$.",
 "options": [
  "x = 3",
  "x = -1",
  "x = 2",
  "x = 0",
  "x = 1"
 ],
 "answer": "E",
 "solution": "Factorizing gives $x^3(x^2+2) - (x^2+2) = (x^2+2)(x^3-1) = 0$. Since $x^2+2 > 0$, $x^3 = 1 \\implies x = 1$.",
 "idea": "Test the choices",
 "hints": [
  "You don't need to solve it. Which numbers can you put in?",
  "Put in the easy numbers first: 0, 1 and −1. Or look for a common part in the terms.",
  "$x^5 + 2x^3$ has $x^3$ in common: $x^3(x^2 + 2)$. Compare it with $x^2 + 2$."
 ],
 "steps": [
  "Group the four terms of the polynomial into two pairs: $(x^5 + 2x^3) - (x^2 + 2) = 0$.",
  "Factor out $x^3$ from the first pair to get $x^3(x^2 + 2) - 1(x^2 + 2) = 0$, and then factor out the common binomial $(x^2 + 2)$ to obtain $(x^2 + 2)(x^3 - 1) = 0$.",
  "Since $x^2 + 2 \\ge 2 > 0$ for every real number $x$, it can never equal $0$; therefore, set the other factor $x^3 - 1 = 0$ and solve for $x$."
 ],
 "remember": "With choices, put them in. Easy numbers first."
},
{
 "n": 20,
 "topic": "Algebra & Word Problems",
 "q": "Find the value of $\\frac{1}{2014} + \\frac{2}{2014} + \\frac{3}{2014} + \\dots + \\frac{2014}{2014}$.",
 "options": [
  "2015",
  "503.75",
  "1007",
  "1008",
  "1007.5"
 ],
 "answer": "E",
 "solution": "Sum = $\\frac{1 + 2 + \\dots + 2014}{2014} = \\frac{2014 \\times 2015 / 2}{2014} = \\frac{2015}{2} = 1007.5$.",
 "idea": "One bottom, one sum",
 "hints": [
  "All the fractions have the same bottom. What about the top?",
  "Add all the tops in pairs. Then divide.",
  "$1 + 2014$, $2 + 2013, \\ldots$ How many pairs are there? Then cancel before you multiply."
 ],
 "steps": [
  "Combine all fractions over their common denominator $2014$ to rewrite the sum as $\\frac{1 + 2 + 3 + \\dots + 2014}{2014}$.",
  "Apply Gauss's sum formula $1 + 2 + \\dots + n = \\frac{n(n + 1)}{2}$ with $n = 2014$ to express the numerator as $\\frac{2014 \\times 2015}{2}$.",
  "Place that numerator over $2014$, cancel the common factor of $2014$ from the numerator and denominator, and divide $2015$ by $2$ to get the final value."
 ],
 "remember": "Sum from 1 to $n$: half of $n(n + 1)$."
},
{
 "n": 21,
 "topic": "Logic & Patterns",
 "q": "In the cryptarithm $A8BC - 3D98 = 2014$, find the value of $A + B + C + D$.",
 "options": [
  "18",
  "16",
  "14",
  "15",
  "12"
 ],
 "answer": "D",
 "solution": "Rewriting as $3D98 + 2014 = A8BC$: $C = 2$, $B = 1$, $D = 7$, $A = 5$. Sum = $5 + 1 + 2 + 7 = 15$.",
 "idea": "Turn it into an addition",
 "hints": [
  "Subtraction with gaps is hard. How can you write it as an addition?",
  "What is taken away + the result = the first number.",
  "Add from the right: $8 + 4$, write and carry. In the hundreds, D is missing: what makes 8?"
 ],
 "steps": [
  "Rewrite the subtraction cryptarithm $A8BC - 3D98 = 2014$ as an addition problem: $3D98 + 2014 = A8BC$.",
  "Add column by column from right to left while tracking carries:\n• Units column: $8 + 4 = 12$, so $C = 2$ with a carry of $1$ to the tens column.\n• Tens column: $9 + 1 + 1\\text{ (carry)} = 11$, so $B = 1$ with a carry of $1$ to the hundreds column.\n• Hundreds and thousands columns: $D + 0 + 1\\text{ (carry)} = 8$ (note that if there were a carry into the thousands column, $D + 1 = 18$ would require $D = 17$, which is impossible for a single digit, so there is no carry into the thousands column).",
  "Solve $D + 1 = 8$ to find $D$ and $3 + 2 = A$ to find $A$, then calculate the sum $A + B + C + D$."
 ],
 "remember": "Turn a subtraction puzzle into an addition."
},
{
 "n": 22,
 "topic": "Algebra & Word Problems",
 "q": "Find the sum of the terms in the $n$-th pair of brackets: $(1, 2), (3, 4), (5, 6), (7, 8), \\dots$",
 "options": [
  "4n - 1",
  "2n - 1",
  "2n + 1",
  "4n",
  "4n + 1"
 ],
 "answer": "A",
 "solution": "The sums form the arithmetic progression $3, 7, 11, 15, \\dots$ with term formula $T_n = 3 + 4(n-1) = 4n - 1$.",
 "idea": "Look at the sums",
 "hints": [
  "What are the sums of the first four brackets?",
  "By how much do they grow each time?",
  "The sums go up by the same step. Test each formula with $n = 1$ and $n = 2$."
 ],
 "steps": [
  "Calculate the sum of the two numbers in each of the first few pairs of brackets: $1 + 2 = 3$, $3 + 4 = 7$, $5 + 6 = 11$, and $7 + 8 = 15$.",
  "Recognize that the sums $3, 7, 11, 15, \\dots$ form an arithmetic sequence with first term $a_1 = 3$ and common difference $d = 4$ (alternatively, notice the $n$-th pair consists of $(2n - 1, 2n)$).",
  "Use the arithmetic sequence formula $T_n = a_1 + (n - 1)d = 3 + 4(n - 1)$ (or add $(2n - 1) + 2n$) and simplify the expression in terms of $n$."
 ],
 "remember": "Test a formula with $n = 1$ and $n = 2$."
},
{
 "n": 23,
 "topic": "Geometry & Spatial",
 "q": "In the diagram, $PQ \\parallel RS$, $PA=PB$, and $RB=RC$. Given $\\angle BCA = 60^\\circ$, find $\\angle BAC$.",
 "options": [
  "45°",
  "30°",
  "60°",
  "40°",
  "20°"
 ],
 "answer": "B",
 "solution": "Using parallel and isosceles triangle properties shows $\\angle ABC = 90^\\circ$. In $\\triangle ABC$, $\\angle BAC = 180^\\circ - 90^\\circ - 60^\\circ = 30^\\circ$.",
 "idea": "Mark the equal angles",
 "hints": [
  "Which triangles have two equal sides?",
  "The angles at P and R between the parallel lines add up to $180^\\circ$.",
  "Find the two angles at B from the two isosceles triangles. What is left for angle ABC?"
 ],
 "hold": "The diagram is missing.",
 "steps": [
  "In the diagram, line segment $PBR$ is a transversal connecting parallel lines $PQ \\parallel RS$ (with $A$ on $PQ$ and $C$ on $RS$). Because co-interior angles between parallel lines add up to $180^\\circ$, we have $\\angle APB + \\angle CRB = 180^\\circ$.",
  "Use the isosceles triangles $\\triangle PAB$ ($PA = PB$) and $\\triangle RBC$ ($RB = RC$) to find their base angles: $\\angle PBA = \\frac{180^\\circ - \\angle APB}{2}$ and $\\angle RBC = \\frac{180^\\circ - \\angle CRB}{2}$. Adding these gives $\\angle PBA + \\angle RBC = 180^\\circ - \\frac{\\angle APB + \\angle CRB}{2} = 180^\\circ - 90^\\circ = 90^\\circ$. Along the straight line $PBR$, this leaves $\\angle ABC = 180^\\circ - 90^\\circ = 90^\\circ$.",
  "Now apply the angle sum of $\\triangle ABC$: knowing $\\angle ABC = 90^\\circ$ and $\\angle BCA = 60^\\circ$, subtract their sum from $180^\\circ$ to find $\\angle BAC$."
 ],
 "remember": "Between parallel lines, the angles on the same side add up to $180^\\circ$."
},
{
 "n": 24,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the remainder when $2^{2014}$ is divided by 7.",
 "options": [
  "2",
  "3",
  "4",
  "1",
  "5"
 ],
 "answer": "A",
 "solution": "Powers of 2 modulo 7 cycle every 3 steps: $2, 4, 1$. Since $2014 = 3 \\times 671 + 1$, $2^{2014} \\equiv 2^1 \\equiv 2 \\pmod 7$.",
 "idea": "Watch the remainders",
 "hints": [
  "What are the remainders of 2, 4, 8, 16 when divided by 7?",
  "They repeat. How long is the cycle?",
  "Divide 2014 by the length of the cycle. What is the remainder?"
 ],
 "steps": [
  "Compute the remainders when the first few powers of $2$ are divided by $7$: $2^1 = 2$ leaves remainder $2$, $2^2 = 4$ leaves remainder $4$, $2^3 = 8$ leaves remainder $1$, and $2^4 = 16$ leaves remainder $2$.",
  "Notice that the remainders repeat in a cycle of length $3$ ($2, 4, 1, 2, 4, 1, \\dots$) because $2^3 \\equiv 1 \\pmod 7$. Divide the exponent $2014$ by the cycle length $3$ to find the remainder of $2014 \\div 3$.",
  "Use the remainder from dividing $2014$ by $3$ to match $2^{2014}$ to the corresponding power ($2^1$, $2^2$, or $2^3$) in your cycle from Step 1, and read off its remainder modulo $7$."
 ],
 "remember": "$8 = 7 + 1$, so after three doublings the remainder is 1 again."
},
{
 "n": 25,
 "topic": "Geometry & Spatial",
 "q": "In $\\triangle ABC$, $AB=AC$, $BC=AD$, and $\\angle BAC = 20^\\circ$. Find $\\angle ADB$.",
 "options": [
  "120°",
  "150°",
  "140°",
  "130°",
  "160°"
 ],
 "answer": "B",
 "solution": "Constructing an equilateral triangle on $BC$ inside $\\triangle ABC$ shows $\\angle ABD = 10^\\circ$. Thus $\\angle ADB = 180^\\circ - 20^\\circ - 10^\\circ = 150^\\circ$.",
 "idea": "Add an equilateral triangle",
 "hints": [
  "Find the angles at B and C first.",
  "The angles 80° and 20° hide a 60°. Draw an equilateral triangle on BC, inside the triangle.",
  "Call its top E. Compare triangle ABD with triangle BAE: which sides and which angle are equal?"
 ],
 "steps": [
  "Because $\\triangle ABC$ is isosceles with $AB = AC$ and $\\angle BAC = 20^\\circ$, calculate its two equal base angles: $\\angle ABC = \\angle ACB = \\frac{180^\\circ - 20^\\circ}{2} = 80^\\circ$.",
  "Construct an equilateral triangle $\\triangle EBC$ inside $\\triangle ABC$ on side $BC$ (so $EB = EC = BC$ and $\\angle EBC = 60^\\circ$). Then $\\angle EBA = 80^\\circ - 60^\\circ = 20^\\circ$. Comparing $\\triangle ABD$ and $\\triangle BAE$, we have $AD = BC = BE$, $\\angle BAD = 20^\\circ = \\angle EBA$, and $AB = BA$, so $\\triangle ABD \\cong \\triangle BAE$ by SAS—meaning $\\angle ADB = \\angle AEB$.",
  "By symmetry, $AE$ bisects $\\angle BAC = 20^\\circ$, so $\\angle BAE = 10^\\circ$. In $\\triangle ABE$, you know $\\angle EBA = 20^\\circ$ and $\\angle BAE = 10^\\circ$; subtract their sum from $180^\\circ$ to find $\\angle AEB$, which equals $\\angle ADB$."
 ],
 "remember": "If 80° and 20° appear, try adding an equilateral triangle."
}
]);
