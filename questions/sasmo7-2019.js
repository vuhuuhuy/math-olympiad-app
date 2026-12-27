addPaper("sasmo7-2019", [
{
 "n": 1,
 "topic": "Number Theory & Arithmetic",
 "q": "The number 2019 can be written as $x^2 + x^2 + 41^2 = 2019$, where $x$ is a prime number. What is the value of $x$?",
 "options": [
  "19",
  "17",
  "13",
  "23",
  "None of the above"
 ],
 "answer": "C",
 "solution": "$2x^2 + 41^2 = 2019 \\implies 2x^2 + 1681 = 2019 \\implies 2x^2 = 338 \\implies x^2 = 169 \\implies x = 13$.",
 "idea": "Take away what you know",
 "hints": [
  "What is $41 \\times 41$?",
  "Subtract it from 2019. The rest is two equal squares.",
  "Halve the rest. Which number times itself gives this?"
 ],
 "steps": [
  "Combine the two identical terms into $2x^2$ and calculate the known square: $41^2 = 41 \\times 41 = 1681$, turning the equation into $2x^2 + 1681 = 2019$.",
  "Subtract $1681$ from $2019$ to find the value of $2x^2$, then divide that difference by $2$ to isolate $x^2$.",
  "Take the positive square root of your value for $x^2$ (finding the prime number that multiplies by itself to equal that result)."
 ],
 "remember": "Find the known part, take it away, then share the rest."
},
{
 "n": 2,
 "topic": "Algebra & Word Problems",
 "q": "Kinetic energy is given by $E = \\frac{p^2}{2m}$. What happens to $E$ if mass $m$ is reduced to half and momentum $p$ is doubled?",
 "options": [
  "Unchanged",
  "Double",
  "Four times the original",
  "Eight times the original",
  "None of the above"
 ],
 "answer": "D",
 "solution": "$E_{\\text{new}} = \\frac{(2p)^2}{2(m/2)} = \\frac{4p^2}{m} = 8 \\times \\frac{p^2}{2m} = 8E$.",
 "idea": "Put in numbers",
 "hints": [
  "Choose easy numbers for $p$ and $m$.",
  "Work out E before and after the change.",
  "Try $p = 1$ and $m = 1$. Then $p = 2$ and $m = \\frac12$. How many times as big is E?"
 ],
 "steps": [
  "Write down the new momentum and new mass in terms of the original variables: $p_{\\text{new}} = 2p$ and $m_{\\text{new}} = \\frac{m}{2}$.",
  "Substitute these into the formula to get $E_{\\text{new}} = \\frac{(2p)^2}{2 \\times (m/2)}$. Simplify the numerator $(2p)^2 = 4p^2$ and simplify the denominator $2 \\times \\frac{m}{2} = m$, giving $E_{\\text{new}} = \\frac{4p^2}{m}$.",
  "Compare $\\frac{4p^2}{m}$ to the original formula $E = \\frac{p^2}{2m}$ (try rewriting $\\frac{4p^2}{m}$ with $2m$ in the denominator by multiplying top and bottom by $2$) to see how many times larger $E_{\\text{new}}$ is than $E$."
 ],
 "remember": "If a formula changes, test it with easy numbers. Squares grow twice as strongly."
},
{
 "n": 3,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the sum of the prime factors of $2^8 - 1$.",
 "options": [
  "25",
  "60",
  "17",
  "9",
  "None of the above"
 ],
 "answer": "A",
 "solution": "$2^8 - 1 = (2^4-1)(2^4+1) = 15 \\times 17 = 3 \\times 5 \\times 17$. Prime factors are 3, 5, 17. Sum = $3 + 5 + 17 = 25$.",
 "idea": "Difference of squares",
 "hints": [
  "$2^8$ is a square. Of which number?",
  "$a^2 - 1 = (a - 1)(a + 1)$. Use it to split the number.",
  "With $a = 16$ you get two factors. Break them into primes and add."
 ],
 "steps": [
  "Use the difference of squares identity $a^2 - b^2 = (a - b)(a + b)$ by rewriting $2^8 - 1$ as $(2^4)^2 - 1^2 = (2^4 - 1)(2^4 + 1)$.",
  "Calculate $2^4 = 16$, so the two factors are $16 - 1 = 15$ and $16 + 1 = 17$. Break any composite factor into primes ($15 = 3 \\times 5$, while $17$ is already prime).",
  "Add all of the distinct prime factors you found together to compute their sum."
 ],
 "remember": "One less than a square always splits into $(a-1)(a+1)$."
},
{
 "n": 4,
 "topic": "Algebra & Word Problems",
 "q": "Consider integers from 1 to 100. Which of the following is NOT true?",
 "options": [
  "Number of even numbers equals number of odd numbers.",
  "Digit '0' is the least occurring digit.",
  "There are more even numbers than prime numbers.",
  "Number of multiples of 8 is the same as multiples of 9.",
  "Average of the 100 numbers is not an integer."
 ],
 "answer": "D",
 "solution": "There are 12 multiples of 8 ($8 \\times 12 = 96$) and 11 multiples of 9 ($9 \\times 11 = 99$). Thus statement D is NOT true.",
 "idea": "Check each statement",
 "hints": [
  "You are looking for the one that is **false**.",
  "Test the statements one by one. Begin with the easy ones.",
  "How many multiples of 8 are there up to 100? And of 9? How often is there a 0?"
 ],
 "steps": [
  "Test the quick number-sense statements first: from $1$ to $100$, half the numbers are even ($100 \\div 2 = 50$) and half are odd ($50$), the average of $1$ through $100$ is $\\frac{1 + 100}{2} = 50.5$, and all primes except $2$ are odd.",
  "Check the remaining counting statements carefully: count how many times the digit $0$ appears in $10, 20, \\dots, 100$ compared to a digit like $2$ (which appears in both the tens and ones places), and divide $100$ by $8$ and $100$ by $9$ to find how many multiples of each fit inside $1$ to $100$.",
  "Compare the whole-number quotients of $100 \\div 8$ and $100 \\div 9$ along with your earlier checks to pinpoint the single statement that is false."
 ],
 "remember": "\"Not true\" questions: test every choice and don't stop too early."
},
{
 "n": 5,
 "topic": "Number Theory & Arithmetic",
 "q": "What is the smallest 4-digit number divisible by all integers from 1 to 10?",
 "options": [
  "1260",
  "2520",
  "840",
  "5040",
  "None of the above"
 ],
 "answer": "B",
 "solution": "$\\text{LCM}(1, 2, 3, 4, 5, 6, 7, 8, 9, 10) = 2520$, which is the smallest 4-digit number satisfying the condition.",
 "idea": "Which primes do you need?",
 "hints": [
  "Must you multiply all ten numbers? If 8 divides it, does 4 as well?",
  "Take each prime as often as the number that needs it most.",
  "For 2, look at 8. For 3, look at 9. Which others are missing?"
 ],
 "steps": [
  "Write out the prime factorization of every integer from $1$ to $10$: $2, 3, 4 = 2^2, 5, 6 = 2 \\times 3, 7, 8 = 2^3, 9 = 3^2, 10 = 2 \\times 5$.",
  "To build $\\text{LCM}(1, 2, 3, \\dots, 10)$, select the highest power of each prime factor that appears in the list: $2^3$ (from $8$), $3^2$ (from $9$), $5$, and $7$.",
  "Multiply those highest prime powers together ($2^3 \\times 3^2 \\times 5 \\times 7$) and verify that the resulting product is already a $4$-digit number, making it the smallest such number."
 ],
 "remember": "Least common multiple: the highest power of each prime."
},
{
 "n": 6,
 "topic": "Number Theory & Arithmetic",
 "q": "Followers changed: +10% (Sept-Oct), -20% (Oct-Nov), +50% (Nov-Dec). What was the total percentage increase from September to December?",
 "options": [
  "80%",
  "62%",
  "56%",
  "32%",
  "None of the above"
 ],
 "answer": "D",
 "solution": "Overall factor = $1.10 \\times 0.80 \\times 1.50 = 1.32$, which represents a 32% increase.",
 "idea": "Start with 100",
 "hints": [
  "Can you just add 10, −20 and 50?",
  "Take 100 followers and make the changes one after another.",
  "After October: 110. Take $20\\%$ of this new number away. Then add half."
 ],
 "steps": [
  "Pretend there were $100$ followers in September, and turn each monthly change into a decimal multiplier: $+10\\% \\rightarrow \\times 1.10$, $-20\\% \\rightarrow \\times 0.80$, and $+50\\% \\rightarrow \\times 1.50$.",
  "Apply the first two changes step by step: in October you have $100 \\times 1.10 = 110$, and in November you have $110 \\times 0.80 = 88$ (or set up the combined expression $100 \\times 1.10 \\times 0.80 \\times 1.50$).",
  "Multiply November's count ($88$) by $1.50$ to find December's follower count, then subtract your starting $100$ to get the total percentage increase."
 ],
 "remember": "Each percent uses the new number. Begin with 100."
},
{
 "n": 7,
 "topic": "Algebra & Word Problems",
 "q": "A fully connected network has 10 nodes where every pair is connected by a line segment. How many connections are there?",
 "options": [
  "45",
  "55",
  "20",
  "66",
  "None of the above"
 ],
 "answer": "A",
 "solution": "Connections = $\\binom{10}{2} = \\frac{10 \\times 9}{2} = 45$.",
 "idea": "Everybody with everybody",
 "hints": [
  "How many lines start at one node?",
  "Multiply by the number of nodes. How often is each line counted?",
  "$10 \\times 9$ counts every line from both ends."
 ],
 "image": "sasmo7-2019/q7.png",
 "imageWidth": 300,
 "steps": [
  "Pick any single node and count how many other nodes it connects to: since there are $10$ nodes and a node does not connect to itself, each node has $10 - 1 = 9$ connections.",
  "Multiply $10 \\times 9 = 90$ to sum the connections from all $10$ nodes, and notice that every connection between two nodes (for example, between Node $1$ and Node $2$) has been counted twice.",
  "Divide $90$ by $2$ (following $\\frac{n(n-1)}{2}$) to remove the double-counting and find the exact number of connections."
 ],
 "remember": "Connections: $n \\times (n - 1) \\div 2$."
},
{
 "n": 8,
 "topic": "Algebra & Word Problems",
 "q": "The product of 46 integers is 1. Which of the following CANNOT be the sum of these 46 integers?",
 "options": [
  "38",
  "6",
  "0",
  "-14",
  "-46"
 ],
 "answer": "C",
 "solution": "To get sum 0, exactly 23 integers must be 1 and 23 must be -1. But $(-1)^{23} = -1 \\ne 1$, so the sum cannot be 0.",
 "idea": "Only 1 and −1",
 "hints": [
  "Which whole numbers can be in a product that gives 1?",
  "How many −1 can there be: any number, or only an even number?",
  "If all are 1, the sum is 46. What happens to the sum if you change two of them into −1? List some sums."
 ],
 "steps": [
  "Determine what values the $46$ integers can be: since the product of integers is $1$, every integer in the list must be either $+1$ or $-1$. Let $k$ be the count of $-1$'s, leaving $46 - k$ copies of $+1$.",
  "For the product $(-1)^k \\times 1^{46-k}$ to equal $+1$, $k$ must be an **even** integer. Write the sum in terms of $k$: $\\text{Sum} = (46 - k)(1) + k(-1) = 46 - 2k$.",
  "Test each option by solving $k = \\frac{46 - \\text{Sum}}{2}$ and find the one choice that forces $k$ to be an odd number (which would make the product $-1$ instead of $+1$)."
 ],
 "remember": "A product is positive if the number of minus signs is even."
},
{
 "n": 9,
 "topic": "Geometry & Spatial",
 "q": "In $\\triangle ABC$, $AB=BD=DE=EC$. Given $\\angle ABE = 120^\\circ$, what is $\\angle BDA$?",
 "options": [
  "65°",
  "60°",
  "45°",
  "15°",
  "None of the above"
 ],
 "answer": "C",
 "solution": "Setting up angle relations in isosceles triangles $\\triangle ABD$, $\\triangle BDE$, and $\\triangle DEC$ yields $\\angle BDA = 45^\\circ$.",
 "idea": "Mark the equal angles",
 "hints": [
  "Which triangles have two equal sides?",
  "Call the smallest angle $x$, at C. Fill in all the others with $x$.",
  "In a triangle with equal sides the angles are $x$ and $x$. The outside angle is then $2x$. Go on from C to A and use the $120^\\circ$."
 ],
 "image": "sasmo7-2019/q9.png",
 "imageWidth": 300,
 "steps": [
  "Let $\\angle ECD = x$. Because $DE = EC$ in isosceles $\\triangle DEC$, $\\angle EDC = x$, and by the Exterior Angle Theorem, $\\angle BED = \\angle EDC + \\angle ECD = 2x$.",
  "In isosceles $\\triangle BDE$ ($BD = DE$), $\\angle DBE = \\angle BED = 2x$, so $\\angle BDE = 180^\\circ - 4x$. Using the straight angle along $A\\text{-}D\\text{-}C$, find $\\angle BDA = 180^\\circ - (180^\\circ - 4x) - x = 3x$. Then in isosceles $\\triangle ABD$ ($AB = BD$), $\\angle BAD = 3x$, giving $\\angle ABD = 180^\\circ - 6x$.",
  "Set up the equation for the given angle $\\angle ABE = \\angle ABD + \\angle DBE = (180^\\circ - 6x) + 2x = 120^\\circ$, solve $180^\\circ - 4x = 120^\\circ$ for $x$, and multiply $x$ by $3$ to find $\\angle BDA$."
 ],
 "remember": "Chains of equal sides: call the small angle $x$ and use outside angles."
},
{
 "n": 10,
 "topic": "Logic & Patterns",
 "q": "The operator $\\otimes$ gives: $2\\otimes6=44$, $1\\otimes10=87$, $8\\otimes18=1613$, $16\\otimes22=2019$. What is $32\\otimes34$?",
 "options": [
  "3266",
  "6440",
  "3225",
  "3233",
  "None of the above"
 ],
 "answer": "D",
 "solution": "Pattern: $a \\otimes b = [b-2][(a+b)/2]$ concatenated. For $32 \\otimes 34$: $34-2 = 32$ and $(32+34)/2 = 33$, giving $3233$.",
 "idea": "Two answers side by side",
 "hints": [
  "Split 44 into 4 and 4, 1613 into 16 and 13. What do you see?",
  "The first part belongs to the second number. The other part belongs to both.",
  "How do you get 16 from 18, and 20 from 22? Which number is in the middle between 8 and 18?"
 ],
 "steps": [
  "Split each result into two smaller numbers placed side by side: $44 \\rightarrow 4 \\text{ and } 4$, $1613 \\rightarrow 16 \\text{ and } 13$, and $2019 \\rightarrow 20 \\text{ and } 19$.",
  "Compare the left part of each output to the second input $b$ ($6 \\rightarrow 4$, $18 \\rightarrow 16$, $22 \\rightarrow 20$) to spot the rule $b - 2$. Then compare the right part to the average of the two inputs $\\frac{a + b}{2}$ (check $\\frac{2 + 6}{2} = 4$, $\\frac{8 + 18}{2} = 13$, and $\\frac{16 + 22}{2} = 19$).",
  "Apply both rules to $32 \\otimes 34$ by computing $34 - 2$ for the left part and $\\frac{32 + 34}{2}$ for the right part, then concatenate the two numbers side by side."
 ],
 "remember": "If the result is long, split it and look for a rule for each part."
},
{
 "n": 11,
 "topic": "Algebra & Word Problems",
 "q": "In a camp, 12 played all 3 games, 33 played Scavenger Hunt, 29 played Animal Charades, 36 played Musical Chairs. Everyone played $\\ge 2$ games. Total students?",
 "options": [
  "62",
  "31",
  "43",
  "110",
  "None of the above"
 ],
 "answer": "C",
 "solution": "Using Venn diagram equations with single-game regions $= 0$: Total students $= 43$.",
 "idea": "How often is each one counted?",
 "hints": [
  "Add 33, 29 and 36. How often is a child counted who played two games?",
  "Children with 3 games are counted three times, all the others two times.",
  "Take away the counts of the 12 children. The rest is counted twice."
 ],
 "steps": [
  "Add the counts for all three games together: $33 + 29 + 36 = 98$ total game participations. Since every student played at least $2$ games, nobody played only $1$ game.",
  "Subtract the participations of the $12$ students who played all $3$ games—since each of them was counted $3$ times, they account for $12 \\times 3 = 36$ of the $98$ participations, leaving $98 - 36$ participations for students who played *exactly* $2$ games.",
  "Divide $98 - 36$ by $2$ (because each 2-game student was counted twice) to get the number of 2-game students, then add the $12$ students who played all $3$ games."
 ],
 "remember": "Think about how many times each person is counted."
},
{
 "n": 12,
 "topic": "Geometry & Spatial",
 "q": "Which cube is formed when folding the given net?",
 "options": [
  "Cube A",
  "Cube B",
  "Cube C",
  "Cube D",
  "Cube E"
 ],
 "answer": "C",
 "solution": "Analyzing adjacent face orientations shows Cube C is the uniquely valid folding.",
 "idea": "Opposite faces never meet",
 "hints": [
  "Which faces of the net are opposite each other on the cube?",
  "Opposite faces can't be seen together. Cross out such cubes.",
  "For the others look at one corner: go round the three faces. Is the order the same as on the net?"
 ],
 "image": "sasmo7-2019/q12.png",
 "imageWidth": 300,
 "steps": [
  "Pair up the three sets of opposite faces on the unfolded net (faces separated by one square in a straight line, or across an L-shape skip) — remember that opposite faces can never touch or be seen together on a folded cube.",
  "Cross out any cube choice that displays two opposite faces at the same time. For the remaining choices, fix one face as the front and mentally fold the two adjacent faces $90^\\circ$ backward until all three meet at a single corner.",
  "Trace how the markings, lines, or shading on those three faces orient around that shared corner (clockwise vs. counterclockwise) to identify the only valid cube."
 ],
 "remember": "In a row of a net, every second face is opposite."
},
{
 "n": 13,
 "topic": "Algebra & Word Problems",
 "q": "Find the numerator of the sum $\\frac{1}{2} + \\frac{3}{4} + \\frac{7}{8} + \\dots + \\frac{511}{512}$ in simplest form.",
 "options": [
  "512",
  "522",
  "3586",
  "4097",
  "None of the above"
 ],
 "answer": "D",
 "solution": "Sum $S = 9 - \\frac{511}{512} = \\frac{4097}{512}$. The numerator is 4097.",
 "idea": "How much is missing to 1?",
 "hints": [
  "$\\frac12$, $\\frac34$, $\\frac78$: how much is missing to 1 each time?",
  "Write each one as 1 minus something. Count the ones, then add the missing parts.",
  "$\\frac12 + \\frac14 + \\frac18 + \\ldots$ is always one last piece away from 1. How many terms are there?"
 ],
 "steps": [
  "Rewrite each term as $1$ minus a unit fraction: $\\frac{1}{2} = 1 - \\frac{1}{2}$, $\\frac{3}{4} = 1 - \\frac{1}{4}$, $\\frac{7}{8} = 1 - \\frac{1}{8}$, up to $\\frac{511}{512} = 1 - \\frac{1}{512}$. Since $512 = 2^9$, note that there are $9$ terms in total.",
  "Group the $1$'s together and the subtracted fractions together: $9 - \\left(\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots + \\frac{1}{512}\\right)$. Notice that adding $\\frac{1}{2} + \\frac{1}{4} + \\dots + \\frac{1}{512}$ always leaves $\\frac{1}{512}$ remaining before $1$, so the sum inside the parentheses equals $1 - \\frac{1}{512} = \\frac{511}{512}$.",
  "Simplify $9 - \\frac{511}{512} = 8 + \\frac{1}{512}$ into a single improper fraction $\\frac{8 \\times 512 + 1}{512}$, check that the numerator is odd (so it shares no factor of $2$ with $512$), and read off the numerator."
 ],
 "remember": "Fractions close to 1: count the ones and subtract what is missing."
},
{
 "n": 14,
 "topic": "Logic & Patterns",
 "q": "6 followers sit at a round table (2 adjacent truth-tellers, 2 adjacent liars, 2 alternating). Based on their claims, what is in the box?",
 "options": [
  "Mobile Phone",
  "Watch",
  "Wallet",
  "Bag",
  "Insufficient data"
 ],
 "answer": "A",
 "solution": "Logical seating assignment forces the two adjacent truth-tellers to point to 'Mobile Phone'.",
 "idea": "Test each answer",
 "hints": [
  "Suppose one thing is in the box. Who tells the truth then?",
  "Do the seats fit the rule?",
  "Go through all the things and cross out what doesn't fit."
 ],
 "image": "sasmo7-2019/q14.png",
 "imageWidth": 300,
 "hold": "The seating rules are cut short; both Mobile Phone and Watch fit.",
 "steps": [
  "Draw a $6$-seat circle and list the seating constraint: $2$ truth-tellers sit side-by-side, $2$ liars sit side-by-side, and the other $2$ seats are alternators (one truth, one lie).",
  "Compare the followers' claims about what is in the box and about their neighbors: any two people who name different items cannot both be telling the truth, and the two adjacent truth-tellers must agree on the true item inside the box.",
  "Test each possible item in the box (or each possible placement of the $2$ adjacent truth-tellers), eliminate any case that prevents fitting $2$ adjacent liars and $2$ alternators into the remaining seats, and take the item supported by the valid truth-teller pair."
 ],
 "remember": "In truth puzzles, test each possible answer."
},
{
 "n": 15,
 "topic": "Algebra & Word Problems",
 "q": "The calendar for the year 2019 is identical to the calendar for which year?",
 "options": [
  "2003",
  "2005",
  "2012",
  "2013",
  "2014"
 ],
 "answer": "D",
 "solution": "Accounting for leap year shifts, Jan 1 shifts back by 7 total days from 2019 to 2013.",
 "idea": "How far does the weekday move?",
 "hints": [
  "If a normal year passes, how does the weekday of 1 January change?",
  "A normal year moves it by 1, a leap year by 2. You need a full 7.",
  "Go back from 2019 and add the steps: 2018, 2017, 2016 (leap year), and so on. The year must be a normal one too."
 ],
 "steps": [
  "Note that $2019$ is a normal year ($365$ days), so a matching year must also be a normal year (eliminating leap years like $2012$). Remember that each normal year shifts January $1$ by $1$ weekday ($365 = 52 \\times 7 + 1$) and each leap year shifts it by $2$ weekdays ($366 = 52 \\times 7 + 2$).",
  "Step backward year by year from $2019$, adding up the weekday shifts: $2019 \\rightarrow 2018$ ($1$ shift), $2018 \\rightarrow 2017$ ($1$ shift), $2017 \\rightarrow 2016$ ($2$ shifts because $2016$ has Feb $29$), which totals $4$ shifts so far.",
  "Keep stepping backward ($1$ shift per normal year) until your total weekday shift reaches a multiple of $7$ (specifically $7$), and confirm that the year you land on is a non-leap year."
 ],
 "remember": "365 days are 52 weeks and 1 day."
},
{
 "n": 16,
 "topic": "Algebra & Word Problems",
 "q": "How many total triangles are in the given symmetric nested geometric diagram?",
 "options": [
  "36",
  "40",
  "32",
  "28",
  "34"
 ],
 "answer": "A",
 "solution": "Count by size. There are $32$ small triangles made of one piece, $8$ in each quarter of the figure. There are also $4$ large ones, one at each corner of the outer square: the long side of each is one of the four long slanted lines. $32 + 4 = 36$.",
 "idea": "Count by size",
 "hints": [
  "What is the smallest triangle in the picture?",
  "Count the triangles made of 1 piece, then of 2 pieces, 4 pieces, and so on.",
  "The figure has the same pattern in every quarter. Count one quarter and then those that lie across."
 ],
 "image": "sasmo7-2019/q16.png",
 "imageWidth": 300,
 "steps": [
  "Classify the triangles by how many smallest basic pieces (parts) they contain: $1$-part triangles, $4$-part triangles, $9$-part triangles, etc.",
  "Use the diagram's $4$-way symmetry: carefully count the $1$-part triangles inside a single quadrant (quarter) of the figure and multiply by $4$. Then check whether any $4$-part groupings form triangles, and count the larger $9$-part triangles spanning the figure.",
  "Add your verified counts from each size category together, making sure no triangle crossing a quadrant line is counted twice."
 ],
 "remember": "Use the symmetry: count one part and multiply, then add what crosses over."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "Average customers first 4 days was 65% of average last 3 days (134, 242, 164). Monday=83, Wed=129, Thu=155. How many on Tuesday?",
 "options": [
  "101",
  "95",
  "105",
  "98",
  "110"
 ],
 "answer": "A",
 "solution": "Last 3 days average $= 180$. First 4 days average $= 0.65 \\times 180 = 117$. $\\frac{83 + x + 129 + 155}{4} = 117 \\implies x = 101$.",
 "idea": "Totals and averages",
 "hints": [
  "Which average can you find at once?",
  "Find the average of the last three days, take $65\\%$ of it, and turn it into a total for four days.",
  "How many customers came in the first four days together? Take away the three days you know."
 ],
 "image": "sasmo7-2019/q17.png",
 "imageWidth": 300,
 "steps": [
  "Calculate the average number of customers for the last $3$ days: $\\frac{134 + 242 + 164}{3} = \\frac{540}{3} = 180$.",
  "Take $65\\%$ of $180$ to get the average for the first $4$ days ($0.65 \\times 180 = 117$), and multiply by $4$ to find the total customers across Monday through Thursday ($117 \\times 4 = 468$).",
  "Add the three given days ($83 + 129 + 155$) and subtract that sum from $468$ to find Tuesday's customer count."
 ],
 "remember": "Average → percent → total → missing value."
},
{
 "n": 18,
 "topic": "Algebra & Word Problems",
 "q": "Gold coins problem: $B=D$, $C = \\frac{A+B}{4}$, $C = D - 10$, $A = B/2$. Find their total gold coins after round 1.",
 "options": [
  "48",
  "46",
  "50",
  "54",
  "42"
 ],
 "answer": "B",
 "solution": "Solving system: $A = 8$, $B = 16$, $C = 6$, $D = 16$. Total $= 8 + 16 + 6 + 16 = 46$.",
 "idea": "Count in parts",
 "hints": [
  "Who has the fewest? Can you write the others as multiples?",
  "Choose parts for A so that everything stays whole.",
  "If A has 4 parts, how many has B? And C, D? The 10 coins are the difference between D and C."
 ],
 "steps": [
  "Choose a convenient number of units for $A$ to avoid fractions: since $A = \\frac{B}{2}$ and $C = \\frac{A + B}{4}$, let $A = 4u$ units, which gives $B = 8u$ and $D = B = 8u$.",
  "Substitute these into $C = \\frac{A + B}{4}$ to get $C = \\frac{4u + 8u}{4} = 3u$. Then use $C = D - 10$ to connect the unit difference to $10$: $8u - 3u = 5u = 10$.",
  "Divide $10$ by $5$ to find the value of $1$ unit ($u$), and multiply $u$ by the total number of units ($4u + 8u + 3u + 8u = 23u$) to find their total gold coins."
 ],
 "remember": "Choose a number of parts that avoids fractions."
},
{
 "n": 19,
 "topic": "Algebra & Word Problems",
 "q": "Find the missing number in the sequence: $311, 282, 313, 304, 315, 306, 317, ?, 309$.",
 "options": [
  "318",
  "308",
  "310",
  "328",
  "317"
 ],
 "answer": "A",
 "solution": "Numbers represent [days in month][month number]: August (month 8) has 31 days $\\implies 318$.",
 "idea": "Look at the calendar",
 "hints": [
  "Split each number: 31 and 1, 28 and 2, 31 and 3. What do you know with 31, 28, 31, 30?",
  "The last digit counts 1, 2, 3 and so on.",
  "What happens twelve times a year and has 28 only once?"
 ],
 "steps": [
  "Examine the last digit of each $3$-digit number in order: $1, 2, 3, 4, 5, 6, 7, ?, 9$. They simply count upward from $1$ to $9$, so the missing term corresponds to $8$.",
  "Look at the first two digits paired with each position: $(1 \\rightarrow 31)$, $(2 \\rightarrow 28)$, $(3 \\rightarrow 31)$, $(4 \\rightarrow 30)$, $(5 \\rightarrow 31)$, $(6 \\rightarrow 30)$, $(7 \\rightarrow 31)$, $(9 \\rightarrow 30)$. Recognize this as the number of days in each month of the year!",
  "Determine how many days are in the $8\\text{th}$ month (August), and place that $2$-digit number directly in front of the digit $8$."
 ],
 "remember": "Some sequences come from everyday life: calendars, clocks, letters."
},
{
 "n": 20,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the smallest positive integer $n$ for which $225n$ is a multiple of 4500.",
 "options": [
  "30",
  "25",
  "10",
  "15",
  "20"
 ],
 "answer": "E",
 "solution": "$225n = 4500k \\implies n = 20k$. The smallest positive integer is $n = 20$.",
 "idea": "What is missing?",
 "hints": [
  "Which primes are in 225? Which in 4500?",
  "$225n$ must contain all the primes of 4500.",
  "Or ask: how many times does 225 fit into 4500? Try $4 \\times 225$ first."
 ],
 "steps": [
  "Translate \"$225n$ is a multiple of $4500$\" into an equation: $225n = 4500k$, where $k$ is a positive integer ($1, 2, 3, \\dots$).",
  "Divide both sides by $225$ to isolate $n$: $n = \\frac{4500}{225}k$. Simplify $\\frac{4500}{225}$ step by step (for example, divide numerator and denominator by $25$ or by $9$ first).",
  "Substitute the smallest positive integer $k = 1$ into your simplified equation $n = (\\text{quotient}) \\times k$ to find the smallest positive integer $n$."
 ],
 "remember": "Smallest $n$ = the primes that are missing."
},
{
 "n": 21,
 "topic": "Geometry & Spatial",
 "q": "ABCD and DEFG are squares with $AB=15\\text{ cm}$ and $DE=11\\text{ cm}$. Find the area of the shaded quadrilateral.",
 "options": [
  "165 cm²",
  "175 cm²",
  "160 cm²",
  "150 cm²",
  "180 cm²"
 ],
 "answer": "A",
 "solution": "$CE = 15 + 11 = 26$ cm. Triangle $BCE$ has area $\\frac{1}{2} \\times 26 \\times 15 = 195$, and the white part in it has base $15$ and height $15$: $112.5$. So the left half of the shaded shape is $82.5$. Triangle $CEF$ has area $\\frac{1}{2} \\times 26 \\times 11 = 143$, and its white part is $\\frac{1}{2} \\times 11 \\times 11 = 60.5$. So the right half is $82.5$ too. Together $165$ square centimeters.",
 "idea": "Bigger triangle minus the white part",
 "hints": [
  "The upright line $CE$ cuts the shaded shape into two triangles. How long is $CE$?",
  "Look at the large triangle $BCE$. A part of it is shaded and a part is white. The other side works the same way with triangle $CEF$.",
  "Triangle $BCE$ has base $CE$ and height $BC$. The white part in it has base $BC$. How high is that white part?"
 ],
 "image": "sasmo7-2019/q21.png",
 "imageWidth": 300,
 "steps": [
  "The upright line $CE$ is one side of each square together: $15 + 11 = 26$ cm.",
  "Triangle $BCE$: $\\frac{1}{2} \\times 26 \\times 15 = 195$. Triangle $CEF$: $\\frac{1}{2} \\times 26 \\times 11 = 143$. The white parts are half of each square: $112.5$ and $60.5$.",
  "Take the two white parts away from the two large triangles: $195 + 143 - 112.5 - 60.5$."
 ],
 "remember": "A slanted piece is often a bigger, easier triangle minus a white one."
},
{
 "n": 22,
 "topic": "Algebra & Word Problems",
 "q": "How many 3-digit numbers are multiples of 6 and remain multiples of 6 when their tens and ones digits are swapped?",
 "options": [
  "72",
  "75",
  "80",
  "90",
  "60"
 ],
 "answer": "B",
 "solution": "Both tens and units digits must be even. Systematic counting yields 75 such numbers.",
 "idea": "What happens when you swap?",
 "hints": [
  "What does \"multiple of 6\" need?",
  "Swapping doesn't change the digit sum. But what about even?",
  "Both last digits must be even. How many pairs are there? For each pair, how many first digits make the sum a multiple of 3?"
 ],
 "steps": [
  "Use the divisibility rule for $6$: a $3$-digit number $\\overline{htu}$ is a multiple of $6$ if and only if it is even ($u$ is even) and $h + t + u$ is a multiple of $3$. Notice that swapping $t$ and $u$ to form $\\overline{hut}$ keeps the digit sum $h + u + t$ identical, so divisibility by $3$ is automatically preserved.",
  "For both $\\overline{htu}$ and $\\overline{hut}$ to be even, BOTH $t$ and $u$ must come from the $5$ even digits $\\{0, 2, 4, 6, 8\\}$. That gives $5 \\times 5 = 25$ possible pairs for $(t, u)$.",
  "For any fixed pair $(t, u)$, exactly $3$ choices of the hundreds digit $h \\in \\{1, 2, \\dots, 9\\}$ (one from $\\{1,2,3\\}$, one from $\\{4,5,6\\}$, and one from $\\{7,8,9\\}$) make $h + t + u$ divisible by $3$. Multiply $25$ by $3$ to find the total count."
 ],
 "remember": "Multiple of 6 = even and digit sum divisible by 3."
},
{
 "n": 23,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the sum of digits of the product $(333\\dots3) \\times 2019$, where there are 100 threes.",
 "options": [
  "810",
  "900",
  "990",
  "909",
  "891"
 ],
 "answer": "B",
 "solution": "$333\\dots3 \\times 2019 = 999\\dots9 \\times 673 = (10^{100}-1) \\times 673 = 67299\\dots9327$ (97 nines). Digit sum $= 6+7+2 + 97\\times 9 + 3+2+7 = 900$.",
 "idea": "Make nines",
 "hints": [
  "Can you divide 2019 by 3?",
  "Give this 3 to the long number. Then 333…3 becomes 999…9.",
  "999…9 is 1 less than a 1 with zeros. Try a short one first: $673 \\times 9999$. What do the digits look like?"
 ],
 "steps": [
  "Factor $3$ out of $2019$ ($2019 = 3 \\times 673$) and multiply that $3$ into the $100$-digit string of threes: $(333\\dots3 \\times 3) \\times 673 = \\underbrace{999\\dots9}_{100\\text{ nines}} \\times 673$.",
  "Rewrite $\\underbrace{999\\dots9}_{100\\text{ nines}}$ as $10^{100} - 1$, turning the product into $673 \\times 10^{100} - 673$ ($673$ followed by $100$ zeros, minus $673$). Performing the borrowing subtraction leaves $672$ at the front, $97$ nines in the middle, and $1000 - 673 = 327$ at the end.",
  "Add all the digits of this result together: $(6 + 7 + 2) + (97 \\times 9) + (3 + 2 + 7)$."
 ],
 "remember": "Try a short version of a long number first. $999\\ldots9 = 1000\\ldots0 - 1$."
},
{
 "n": 24,
 "topic": "Logic & Patterns",
 "q": "In the cryptarithm $RED + DEER = RDRA$, find the value of $R + E + D + A$.",
 "options": [
  "24",
  "20",
  "22",
  "26",
  "25"
 ],
 "answer": "A",
 "solution": "Solving digits: $E=8$, $R=7$, $D=6$, $A=3$. Sum $= 7 + 8 + 6 + 3 = 24$.",
 "idea": "Look at the front",
 "hints": [
  "DEER becomes RDRA. The first letter changes from D to R. Why?",
  "There must be a carry. So how much bigger than D is R?",
  "In the hundreds, R + E gives D and a carry. Use what you know about R and D. Then test the digits for E."
 ],
 "image": "sasmo7-2019/q24.png",
 "imageWidth": 300,
 "steps": [
  "Look at the thousands column of $\\text{DEER} + \\text{RED} = \\text{RDRA}$: since $\\text{RED} < 1000$ and $R \\ne D$, the hundreds column must carry $1$ into the thousands column, forcing $R = D + 1$.",
  "In the hundreds column, $R + E + (\\text{carry from tens}) = 10 + D$. Substituting $R = D + 1$ simplifies this to $E + (\\text{carry from tens}) = 9$. Because the tens column $E + E + (\\text{carry from ones})$ is at least $10$ when $E$ is $8$ or $9$, the carry into the hundreds column must be $1$, which forces $E = 8$.",
  "From the tens column $8 + 8 + (\\text{carry from ones}) = 10 + R$, test the two possible carries from the ones column ($0$ or $1$) to see which gives values of $R$ and $D = R - 1$ that satisfy $D + R = 10 + A$ in the ones column (with the matching carry), then calculate $R + E + D + A$."
 ],
 "remember": "If the first digit changes, there was a carry of 1."
},
{
 "n": 25,
 "topic": "Number Theory & Arithmetic",
 "q": "Given $159n + 49 = a^2$ is a 4-digit perfect square ($n$ positive integer), find $n$.",
 "options": [
  "17",
  "15",
  "19",
  "13",
  "11"
 ],
 "answer": "D",
 "solution": "Factorizing $159n = (a-7)(a+7)$ with prime factor 53 gives $a = 46$, so $n = \\frac{46^2-49}{159} = 13$.",
 "idea": "Test the choices",
 "hints": [
  "Take one of the choices for $n$. Is the result a square?",
  "Work out $159n + 49$ for each choice. What are square numbers like at the end?",
  "Squares near 2000: $44^2 = 1936$, $45^2 = 2025$, $46^2 = 2116$. Compare them."
 ],
 "steps": [
  "Subtract $49$ ($= 7^2$) from both sides and factor using the Difference of Squares: $159n = a^2 - 7^2 = (a - 7)(a + 7)$. Also factorize $159 = 3 \\times 53$.",
  "Since $a^2$ is a $4$-digit perfect square ($1000 \\le a^2 \\le 9999$), $a$ must satisfy $32 \\le a \\le 99$ (as $31^2 = 961$ and $100^2 = 10000$). Because $53$ is prime and divides $(a - 7)(a + 7)$, either $a - 7$ or $a + 7$ must be a multiple of $53$ (such as $53$ or $106$), giving a short list of candidate values for $a$ in $[32, 99]$.",
  "Check each candidate value of $a$ to find the one for which $(a - 7)(a + 7)$ is also divisible by $3$ (so that $3 \\times 53 = 159$ divides the product), and then divide $(a - 7)(a + 7)$ by $159$ to get $n$."
 ],
 "remember": "Few choices: test them. Squares never end in 2, 3, 7 or 8."
}
]);
