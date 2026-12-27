addPaper("amc8-2014", [
{
 "n": 1,
 "topic": "Algebra & Word Problems",
 "q": "Harry and Terry are each told to calculate $8-(2+5)$. Harry gets the correct answer. Terry ignores the parentheses and calculates $8-2+5$. If Harry's answer is H and Terry's answer is T, what is $H-T$?",
 "options": [
  "-10",
  "-6",
  "0",
  "6",
  "10"
 ],
 "answer": "A",
 "solution": "Harry's answer is $H = 8 - 7 = 1$. Terry's answer is $T = 8 - 2 + 5 = 11$. The difference $H - T$ is $1 - 11 = -10$.",
 "idea": "With and without brackets",
 "hints": [
  "What does Harry do first? What does Terry do first?",
  "Do both sums, step by step, each in its own order.",
  "Harry: brackets first. Terry: from left to right. Then find H − T in this order. Can it be negative?"
 ],
 "steps": [
  "Find Harry's value $H$ by simplifying inside the parentheses first: $2 + 5 = 7$, so $H = 8 - 7 = 1$.",
  "Find Terry's value $T$ by working strictly from left to right without parentheses: $8 - 2 = 6$, and then add $5$ to get $T = 6 + 5 = 11$.",
  "Subtract Terry's answer from Harry's answer by computing $H - T = 1 - 11$ (be careful with the negative sign!)."
 ],
 "remember": "Brackets first, otherwise from left to right. A minus before a bracket changes everything inside."
},
{
 "n": 2,
 "topic": "Algebra & Word Problems",
 "q": "Paul owes Paula 35 cents and has a pocket full of 5-cent coins, 10-cent coins, and 25-cent coins that he can use to pay her. What is the difference between the largest and the smallest number of coins he can use to pay her?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "5"
 ],
 "answer": "E",
 "solution": "To use the largest number of coins, Paul uses only 5-cent coins ($35 = 5 \\times 7$, so 7 coins). To use the smallest number, he uses one 25-cent and one 10-cent coin (2 coins). The difference is $7 - 2 = 5$.",
 "idea": "Most coins, fewest coins",
 "hints": [
  "When do you need many coins? With small coins or with big ones?",
  "Find the most coins and the fewest coins, then subtract.",
  "Most: use only 5-cent coins. Fewest: start with the biggest coin that fits."
 ],
 "steps": [
  "To get the **largest** number of coins, use only the smallest coin value ($5$ cents): divide $35 \\div 5 = 7$ coins.",
  "To get the **smallest** number of coins, use the largest coin values first: start with one $25$-cent coin, leaving $35 - 25 = 10$ cents, which takes just one $10$-cent coin ($1 + 1 = 2$ coins total).",
  "Find the difference between the largest and smallest coin counts by subtracting $7 - 2$."
 ],
 "remember": "Small coins give many, big coins give few."
},
{
 "n": 3,
 "topic": "Algebra & Word Problems",
 "q": "Isabella had a week to read a book for a school assignment. She read an average of 36 pages per day for the first three days and an average of 44 pages per day for the next three days. She then finished the book by reading 10 pages on the last day. How many pages were in the book?",
 "options": [
  "240",
  "250",
  "260",
  "270",
  "280"
 ],
 "answer": "B",
 "solution": "The total number of pages is $3 \\times 36 + 3 \\times 44 + 10 = 3(80) + 10 = 250$.",
 "idea": "Turn averages into totals",
 "hints": [
  "Three days with 36 on average: how many pages is that?",
  "Average × days = pages. Do it for each part and don't forget the last day.",
  "You can add $36 + 44$ first and then multiply by 3. Why?"
 ],
 "image": "amc8-2014/q3.png",
 "imageWidth": 300,
 "steps": [
  "Calculate the total pages read in the first $3$ days: $3 \\times 36 = 108$ pages.",
  "Calculate the total pages read in the next $3$ days: $3 \\times 44 = 132$ pages (or pair them together as $3 \\times (36 + 44) = 3 \\times 80 = 240$ pages for the first $6$ days).",
  "Add the $10$ pages read on the $7\\text{th}$ day to the $6$-day total by computing $240 + 10$ (or $108 + 132 + 10$)."
 ],
 "remember": "Average × number of days = total."
},
{
 "n": 4,
 "topic": "Number Theory & Arithmetic",
 "q": "The sum of two prime numbers is 85. What is the product of these two prime numbers?",
 "options": [
  "85",
  "91",
  "115",
  "133",
  "166"
 ],
 "answer": "E",
 "solution": "Since the sum 85 is odd, one of the primes must be the only even prime, which is 2. The other prime is 83, and their product is $2 \\times 83 = 166$.",
 "idea": "Odd or even?",
 "hints": [
  "85 is odd. What two kinds of numbers add up to it?",
  "One of the primes must be even. Which primes are even?",
  "If you know one prime, subtract to find the other. Is it a prime? Then multiply."
 ],
 "steps": [
  "Notice that the sum $85$ is an **odd** number. When two whole numbers add up to an odd number, one must be **even** and the other must be **odd**.",
  "Recall that $2$ is the **only** even prime number. Since one prime must be $2$, find the other prime by subtracting: $85 - 2 = 83$ (and check that $83$ is indeed prime).",
  "Multiply the two prime numbers together by calculating $2 \\times 83$."
 ],
 "remember": "A sum of two primes that is odd must contain the 2."
},
{
 "n": 5,
 "topic": "Algebra & Word Problems",
 "q": "Margie's car can go 32 miles on a gallon of gas, and gas currently costs 4 dollars per gallon. How many miles can Margie drive on 20 dollars worth of gas?",
 "options": [
  "64",
  "128",
  "160",
  "320",
  "640"
 ],
 "answer": "C",
 "solution": "With 20 dollars, Margie can buy $20 / 4 = 5$ gallons of gas. Driving 32 miles per gallon gives $32 \\times 5 = 160$ miles.",
 "idea": "Gallons, then miles",
 "hints": [
  "What can you find first with \\$20?",
  "From dollars to gallons, then from gallons to miles.",
  "How many gallons can she buy? Each one takes her 32 miles."
 ],
 "image": "amc8-2014/q5.png",
 "imageWidth": 300,
 "steps": [
  "Find out how many gallons of gas Margie can buy with $\\$20$ at $\\$4$ per gallon: compute $20 \\div 4 = 5$ gallons.",
  "Since her car travels $32$ miles for each gallon of gas, each of those $5$ gallons gives her another $32$ miles of driving.",
  "Multiply the number of gallons by the miles per gallon: compute $5 \\times 32$."
 ],
 "remember": "Go step by step through the thing that links both facts."
},
{
 "n": 6,
 "topic": "Algebra & Word Problems",
 "q": "Six rectangles each with a common base width of 2 have lengths of 1, 4, 9, 16, 25, and 36. What is the sum of the areas of the six rectangles?",
 "options": [
  "91",
  "93",
  "162",
  "182",
  "202"
 ],
 "answer": "D",
 "solution": "The sum of areas is $2(1 + 4 + 9 + 16 + 25 + 36) = 2 \\times 91 = 182$.",
 "idea": "Take out the common part",
 "hints": [
  "What is the same in all six rectangles?",
  "Don't multiply six times. Put the rectangles in one long row with width 2.",
  "Add all the lengths, looking for tens. Then multiply once."
 ],
 "steps": [
  "Write the area of each rectangle as $\\text{width} \\times \\text{length}$, and notice that every rectangle shares the same width of $2$: $2 \\times 1 + 2 \\times 4 + 2 \\times 9 + 2 \\times 16 + 2 \\times 25 + 2 \\times 36$.",
  "Factor out the common $2$ to add all the lengths first: $1 + 4 + 9 + 16 + 25 + 36 = 91$.",
  "Multiply the sum of the lengths by the common width of $2$: compute $2 \\times 91$."
 ],
 "remember": "A common factor can wait: add first, multiply once."
},
{
 "n": 7,
 "topic": "Algebra & Word Problems",
 "q": "There are four more girls than boys in Ms. Raub's class of 28 students. What is the ratio of the number of girls to the number of boys in her class?",
 "options": [
  "3 : 4",
  "4 : 3",
  "3 : 2",
  "7 : 4",
  "2 : 1"
 ],
 "answer": "B",
 "solution": "There are 16 girls and 12 boys in the class. The ratio is $16:12$, which simplifies to $4:3$.",
 "idea": "Take the extra away",
 "hints": [
  "If the 4 extra girls left, how many of each would there be?",
  "Take the 4 away, share the rest equally, then give them back.",
  "How many are left? Half of them are boys. Keep the order of the ratio: girls first."
 ],
 "steps": [
  "Remove the \"extra\" $4$ girls from the total of $28$ students so that the remaining girls and boys are equal in number: $28 - 4 = 24$.",
  "Split those $24$ students equally to find the number of boys: $24 \\div 2 = 12$ boys. Then add the $4$ extra back to find the number of girls: $12 + 4 = 16$ girls.",
  "Write the ratio of girls to boys as $16 : 12$, and simplify by dividing both numbers by their greatest common factor, $4$."
 ],
 "remember": "Sum and difference known: remove the difference and halve."
},
{
 "n": 8,
 "topic": "Algebra & Word Problems",
 "q": "Eleven members of the Middle School Math Club each paid the same amount for a guest speaker to talk about problem solving at their math club meeting. They paid their guest speaker 1A2 dollars. What is the missing digit A of this 3-digit number?",
 "options": [
  "0",
  "1",
  "2",
  "3",
  "4"
 ],
 "answer": "D",
 "solution": "Multiples of 11 between 102 and 192 include 132, where the middle digit is 3.",
 "idea": "A multiple of 11",
 "hints": [
  "Eleven people paid the same. What does this say about the number?",
  "Find a multiple of 11 that begins with 1 and ends in 2.",
  "Say the multiples of 11 after 100. Which one ends in 2?"
 ],
 "image": "amc8-2014/q8.png",
 "imageWidth": 300,
 "steps": [
  "Since $11$ members shared the total cost of $1A2$ dollars equally, the $3$-digit number $1A2$ must be a multiple of $11$.",
  "Notice the units digit is $2$, so look for a $2$-digit number ending in $2$ to multiply by $11$ that lands between $100$ and $200$ (try $11 \\times 12$), or use the divisibility rule for $11$ where the middle digit $A$ equals the sum of the outer digits ($1 + 2$).",
  "Compute $11 \\times 12$ (or add the two outer digits $1 + 2$) to find the middle digit $A$."
 ],
 "remember": "Three digits: multiple of 11 if first + last = middle."
},
{
 "n": 9,
 "topic": "Geometry & Spatial",
 "q": "In $\\triangle ABC$, D is a point on side $\\overline{AC}$ such that $BD=DC$ and $\\angle BCD$ measures $70^{\\circ}$. What is the degree measure of $\\angle ADB$?",
 "options": [
  "100",
  "120",
  "135",
  "140",
  "150"
 ],
 "answer": "D",
 "solution": "Triangle BCD is isosceles, so $\\angle CBD = 70^{\\circ}$ and $\\angle BDC = 40^{\\circ}$. Thus, $\\angle ADB = 180^{\\circ} - 40^{\\circ} = 140^{\\circ}$.",
 "idea": "Mark the equal angles",
 "hints": [
  "Two sides are equal. Which angles are equal?",
  "Fill in the triangle BDC. Then look at the straight line AC.",
  "Two angles of BDC are the same. Find the third one, at D. What is on the other side of BD?"
 ],
 "image": "amc8-2014/q9.png",
 "imageWidth": 300,
 "steps": [
  "Look at $\\triangle BDC$. Because $BD = DC$, it is an isosceles triangle, so the base angles opposite those equal sides are equal: $\\angle CBD = \\angle BCD = 70^{\\circ}$.",
  "Find the third angle in $\\triangle BDC$ using the $180^{\\circ}$ angle sum of a triangle: $\\angle BDC = 180^{\\circ} - 70^{\\circ} - 70^{\\circ} = 40^{\\circ}$.",
  "Since $A$, $D$, and $C$ lie on a straight line, $\\angle ADB$ and $\\angle BDC$ are supplementary (they add up to $180^{\\circ}$). Subtract $180^{\\circ} - 40^{\\circ}$ to find $\\angle ADB$ (or use the Exterior Angle Theorem: $70^{\\circ} + 70^{\\circ}$)."
 ],
 "remember": "Equal sides face equal angles. Angles on a straight line make $180^\\circ$."
},
{
 "n": 10,
 "topic": "Algebra & Word Problems",
 "q": "The first AMC 8 was given in 1985 and it has been given annually since that time. Samantha turned 12 years old the year that she took the seventh AMC 8. In what year was Samantha born?",
 "options": [
  "1979",
  "1980",
  "1981",
  "1982",
  "1983"
 ],
 "answer": "A",
 "solution": "The seventh AMC 8 was given in $1985 + 6 = 1991$. Samantha was born in $1991 - 12 = 1979$.",
 "idea": "Count the years carefully",
 "hints": [
  "If the first was in 1985, when was the second? And the third?",
  "From the first to the seventh there are fewer than seven steps.",
  "How many years after 1985 was the seventh? She was 12 in that year."
 ],
 "steps": [
  "Find the year of the seventh AMC 8 carefully. The $1\\text{st}$ AMC 8 was in $1985$, the $2\\text{nd}$ in $1986$, so from the $1\\text{st}$ to the $7\\text{th}$ test only $7 - 1 = 6$ years pass.",
  "Add those $6$ years to the starting year to find when Samantha took the seventh AMC 8: $1985 + 6 = 1991$.",
  "Since Samantha turned $12$ years old in $1991$, subtract her age from that year: compute $1991 - 12$."
 ],
 "remember": "From the first to the $n$th there are $n - 1$ steps."
},
{
 "n": 11,
 "topic": "Counting & Probability",
 "q": "Jack wants to bike from his house to Jill's house, which is located three blocks east and two blocks north of Jack's house. After biking each block, Jack can continue either east or north, but he needs to avoid a dangerous intersection one block east and one block north of his house. In how many ways can he reach Jill's house by biking a total of five blocks?",
 "options": [
  "4",
  "5",
  "6",
  "8",
  "10"
 ],
 "answer": "A",
 "solution": "To avoid the dangerous intersection, the first two moves must be EE or NN, leaving 4 valid paths.",
 "idea": "Numbers at the corners",
 "hints": [
  "Draw the streets. Mark the corner he must avoid.",
  "At each corner write in how many ways he can get there. The bad corner gets 0.",
  "Along the bottom street and the left street, each corner has 1 way. Every other corner is the sum of the one to its left and the one below it."
 ],
 "image": "amc8-2014/q11.png",
 "imageWidth": 300,
 "steps": [
  "Find the total number of $5$-block paths from $(0,0)$ to $(3,2)$ with no restrictions by choosing which $2$ of the $5$ steps go North ($N$) and the rest East ($E$): $\\binom{5}{2} = \\frac{5 \\times 4}{2 \\times 1} = 10$ total paths.",
  "Count the forbidden paths that pass through the dangerous intersection at $(1,1)$. To reach $(1,1)$ takes $2$ paths ($EN$ or $NE$), and from $(1,1)$ to $(3,2)$ ($2$ East and $1$ North) takes $3$ paths ($EEN$, $ENE$, $NEE$), giving $2 \\times 3 = 6$ forbidden paths.",
  "Subtract the forbidden paths from the total paths by computing $10 - 6$."
 ],
 "remember": "Count routes by adding at the corners. A closed corner counts 0."
},
{
 "n": 12,
 "topic": "Counting & Probability",
 "q": "A magazine printed photos of three celebrities along with three photos of the celebrities as babies. The baby pictures did not identify the celebrities. Readers were asked to match each celebrity with the correct baby picture. What is the probability that a reader guessing at random will match all three correctly?",
 "options": [
  "1/9",
  "1/6",
  "1/4",
  "1/3",
  "1/2"
 ],
 "answer": "B",
 "solution": "There are $3! = 6$ possible orderings, and only one is correct, giving a probability of $1/6$.",
 "idea": "Count the matchings",
 "hints": [
  "How many babies can the first star get?",
  "After the first star has a baby picture, fewer are left. Multiply the choices.",
  "Three choices, then how many, then how many? Only one matching is completely right."
 ],
 "steps": [
  "Count how many choices a reader has when matching the $1\\text{st}$ celebrity to a baby photo: there are $3$ possible baby photos.",
  "After the $1\\text{st}$ photo is used, there are $2$ choices left for the $2\\text{nd}$ celebrity and $1$ choice left for the $3\\text{rd}$ celebrity, so the total number of equally likely ways to match all three is $3 \\times 2 \\times 1 = 6$.",
  "Since only $1$ of those $6$ matchings is completely correct, write the probability as the fraction $\\frac{\\text{favorable outcomes}}{\\text{total outcomes}}$."
 ],
 "remember": "Matching $n$ things: $n \\times (n-1) \\times \\ldots \\times 1$ ways."
},
{
 "n": 13,
 "topic": "Algebra & Word Problems",
 "q": "If n and m are integers and $n^2 + m^2$ is even, which of the following is impossible?",
 "options": [
  "n and m are even",
  "n and m are odd",
  "$n+m$ is even",
  "$n+m$ is odd",
  "none of these is impossible"
 ],
 "answer": "D",
 "solution": "If $n^2 + m^2$ is even, both n and m must have the same parity, meaning their sum $n+m$ is always even. Thus, $n+m$ being odd is impossible.",
 "idea": "Odd or even?",
 "hints": [
  "Is the square of an even number even or odd? And of an odd number?",
  "A number and its square are of the same kind.",
  "So for an even sum, $n$ and $m$ are both even or both odd. What is $n + m$ in these cases?"
 ],
 "steps": [
  "Remember that squaring an integer does not change whether it is even or odd: $(\\text{even})^2 = \\text{even}$ and $(\\text{odd})^2 = \\text{odd}$.",
  "For $n^2 + m^2$ to be **even**, either both $n^2$ and $m^2$ are even (meaning $n$ and $m$ are both even), or both $n^2$ and $m^2$ are odd (meaning $n$ and $m$ are both odd).",
  "Test the sum $n + m$ in both valid cases ($\\text{even} + \\text{even}$ and $\\text{odd} + \\text{odd}$). Since both cases always produce the same parity for $n + m$, identify which choice describes an impossible outcome."
 ],
 "remember": "Squaring doesn't change odd or even."
},
{
 "n": 14,
 "topic": "Geometry & Spatial",
 "q": "Rectangle ABCD and right triangle DCE have the same area. They are joined to form a trapezoid, with AB = 5, AD = 6, and rectangle area = 30. What is DE?",
 "options": [
  "12",
  "13",
  "14",
  "15",
  "16"
 ],
 "answer": "B",
 "solution": "The area of triangle DCE is 30, so $CE = 60 / 5 = 12$. By the Pythagorean Theorem on triangle DCE with legs 5 and 12, the hypotenuse $DE = \\sqrt{5^2 + 12^2} = 13$.",
 "idea": "Same area, then Pythagoras",
 "hints": [
  "You know the triangle's area. How long is the side it shares with the rectangle?",
  "Find the other short side from the area. Then you have a right triangle with two known sides.",
  "Area = $5 \\times CE \\div 2$. What must CE be? Now use the 90° angle."
 ],
 "image": "amc8-2014/q14.png",
 "imageWidth": 300,
 "steps": [
  "Since right triangle $DCE$ has the same area as rectangle $ABCD$, its area is $30$, and one leg is $DC = AB = 5$. Set up the triangle area equation: $\\frac{1}{2} \\times 5 \\times CE = 30$.",
  "Solve for the other leg $CE$: multiply $30 \\times 2 = 60$ and divide by $5$ to get $CE = 12$.",
  "Apply the Pythagorean Theorem to right triangle $DCE$ with legs $5$ and $12$: compute $\\sqrt{5^2 + 12^2} = \\sqrt{25 + 144}$ to find the hypotenuse $DE$."
 ],
 "remember": "Area gives a missing side, Pythagoras gives the slanted one."
},
{
 "n": 15,
 "topic": "Geometry & Spatial",
 "q": "The circumference of the circle with center O is divided into 12 equal arcs, marked with letters A through L. What is the number of degrees in the sum of angles x and y?",
 "options": [
  "75",
  "80",
  "90",
  "120",
  "150"
 ],
 "answer": "C",
 "solution": "Both triangles are isosceles, and the sum of angles is $(60^{\\circ} + 120^{\\circ}) / 2 = 90^{\\circ}$.",
 "idea": "Lines to the centre",
 "hints": [
  "How many degrees is one of the 12 arcs, seen from the centre?",
  "The two triangles have two radii as sides. So they are isosceles.",
  "How many arcs belong to each angle at the centre? Find that angle, take it from 180° and halve it. Then add $x$ and $y$."
 ],
 "image": "amc8-2014/q15.png",
 "imageWidth": 300,
 "steps": [
  "Since the circle's $360^{\\circ}$ circumference is divided into $12$ equal arcs, find the central angle of $1$ arc: $360^{\\circ} \\div 12 = 30^{\\circ}$.",
  "Use the number of arcs between the vertices in each triangle to find the two central angles at $O$: one spans $2$ arcs ($2 \\times 30^{\\circ} = 60^{\\circ}$) and the other spans $4$ arcs ($4 \\times 30^{\\circ} = 120^{\\circ}$). Because all radii from center $O$ are equal, both triangles are isosceles, so their base angles are $\\frac{180^{\\circ} - 120^{\\circ}}{2} = 30^{\\circ}$ and $\\frac{180^{\\circ} - 60^{\\circ}}{2} = 60^{\\circ}$.",
  "Add the two angle measures together by computing $30^{\\circ} + 60^{\\circ}$ (or $\\frac{60^{\\circ} + 120^{\\circ}}{2}$)."
 ],
 "remember": "Two radii make an isosceles triangle. That's the most useful fact in circles."
},
{
 "n": 16,
 "topic": "Algebra & Word Problems",
 "q": "The Middle School Eight basketball conference has 8 teams. Every season, each team plays every other conference team twice (home and away), and each team also plays 4 games against non-conference opponents. What is the total number of games in a season involving Middle School Eight teams?",
 "options": [
  "60",
  "88",
  "96",
  "144",
  "160"
 ],
 "answer": "B",
 "solution": "There are 32 non-conference games and 56 conference games, totaling $32 + 56 = 88$ games.",
 "idea": "Two kinds of games",
 "hints": [
  "Which games have two teams from the conference, and which have only one?",
  "Count the two kinds separately. Only the first kind is counted twice.",
  "8 teams, each plays 7 others, home and away: how many games? Then 4 more for every team."
 ],
 "image": "amc8-2014/q16.png",
 "imageWidth": 300,
 "steps": [
  "Count the **conference games** first. Each of the $8$ teams plays the other $7$ conference teams twice ($8 \\times 7 \\times 2 = 112$), but since every conference game involves $2$ conference teams, divide by $2$ to avoid counting each game twice: $\\frac{8 \\times 7 \\times 2}{2} = 8 \\times 7 = 56$ conference games.",
  "Next, count the **non-conference games**. Each of the $8$ teams plays $4$ games against teams *outside* the conference, so none of these games are shared between two Middle School Eight teams: $8 \\times 4 = 32$ non-conference games.",
  "Add the conference games and non-conference games together by computing $56 + 32$."
 ],
 "remember": "When counting per team, ask whether both teams are in your count."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "George walks 1 mile to school at 3 miles per hour. Today he walked the first half-mile at 2 miles per hour. At how many miles per hour must George run the last half-mile in order to arrive on time?",
 "options": [
  "4",
  "6",
  "8",
  "10",
  "12"
 ],
 "answer": "B",
 "solution": "George normally takes 20 minutes. The first half-mile takes 15 minutes, leaving 5 minutes (1/12 hour) to cover the remaining half-mile at 6 miles per hour.",
 "idea": "How much time is left?",
 "hints": [
  "How many minutes does he need on a normal day?",
  "Find the time he has already used today. What is left for the last half mile?",
  "3 miles an hour: how many minutes for 1 mile? Half a mile at 2 miles an hour: how many minutes? Now find the speed for the time left."
 ],
 "steps": [
  "Find George's usual total travel time for $1$ mile at $3\\text{ mph}$: $\\text{Time} = \\frac{1}{3}\\text{ hour}$, which is $\\frac{1}{3} \\times 60 = 20$ minutes.",
  "Find how long he took for the first $\\frac{1}{2}$ mile at $2\\text{ mph}$: $\\frac{1/2}{2} = \\frac{1}{4}\\text{ hour} = 15$ minutes. Subtract to find the remaining time: $20 - 15 = 5$ minutes, which is $\\frac{5}{60} = \\frac{1}{12}\\text{ hour}$.",
  "Calculate the required speed for the last $\\frac{1}{2}$ mile using $\\text{Speed} = \\frac{\\text{Distance}}{\\text{Time}}$: divide $\\frac{1}{2} \\div \\frac{1}{12}$."
 ],
 "remember": "Work with minutes. Being late in the first half costs a lot of speed later."
},
{
 "n": 18,
 "topic": "Algebra & Word Problems",
 "q": "Four children were born at City Hospital yesterday. Assume each child is equally likely to be a boy or a girl. Which of the following outcomes is most likely?",
 "options": [
  "all 4 are boys",
  "all 4 are girls",
  "2 are girls and 2 are boys",
  "3 are of one gender and 1 is of the other gender",
  "all of these outcomes are equally likely"
 ],
 "answer": "D",
 "solution": "There are 8 outcomes out of 16 that produce 3 of one gender and 1 of the other, making it the most likely outcome.",
 "idea": "Count the ways",
 "hints": [
  "Is \"2 and 2\" really the most likely? Count it.",
  "There are 16 equally likely orders of boys and girls. Count how many belong to each choice.",
  "For \"3 of one kind\": which child is the different one? And it can be 3 girls or 3 boys."
 ],
 "image": "amc8-2014/q18.png",
 "imageWidth": 300,
 "steps": [
  "Find the total number of equally likely boy/girl sequences for $4$ children: each child has $2$ possibilities, so there are $2 \\times 2 \\times 2 \\times 2 = 16$ total outcomes.",
  "Count how many of the $16$ outcomes match each choice: \"all $4$ boys\" has $1$ way ($BBBB$); \"all $4$ girls\" has $1$ way ($GGGG$); \"$2$ girls and $2$ boys\" has $\\binom{4}{2} = 6$ ways; and \"$3$ of one gender and $1$ of the other\" includes both \"$3$ boys, $1$ girl\" ($4$ ways to place the $1$ girl) and \"$3$ girls, $1$ boy\" ($4$ ways to place the $1$ boy).",
  "Add $4 + 4$ for the split-gender case and compare all four counts to identify which outcome occurs most often."
 ],
 "remember": "Count the orders for each case. A case with two halves counts both."
},
{
 "n": 19,
 "topic": "Geometry & Spatial",
 "q": "A cube with 3-inch edges is to be constructed from 27 smaller cubes with 1-inch edges. Twenty-one are red and 6 are white. If the 3-inch cube is constructed to have the smallest possible white surface area showing, what fraction of the surface area is white?",
 "options": [
  "5/54",
  "1/9",
  "5/27",
  "2/9",
  "1/3"
 ],
 "answer": "A",
 "solution": "Placing 5 white cubes inside/on faces appropriately yields 5 visible white square units out of 54 total surface units, resulting in $5/54$.",
 "idea": "Hide the white cubes",
 "hints": [
  "Where can a small cube be so that you don't see it at all?",
  "How many faces can you see of a cube in the middle, in the middle of a face, on an edge, in a corner?",
  "One white cube can be hidden. Where do you put the other five so that each shows as little as possible? How many squares are on the whole surface?"
 ],
 "steps": [
  "Calculate the total surface area of the $3 \\times 3 \\times 3$ cube: there are $6$ faces, each with area $3 \\times 3 = 9\\text{ in}^2$, giving $6 \\times 9 = 54$ square inches in total.",
  "Hide as many of the $6$ white unit cubes as possible inside or with the fewest visible faces: place $1$ white cube completely hidden in the very **center** ($0$ faces showing), and place the remaining $5$ white cubes in the **middle of outer faces** ($1$ face showing each, instead of $2$ at an edge or $3$ at a corner).",
  "Multiply the $5$ face-center white cubes by $1$ visible face each (plus $0$ from the hidden center cube) to get the minimum white surface area, then divide by the total surface area of $54$ to form the fraction."
 ],
 "remember": "Corner cubes show 3 faces, edge cubes 2, face centres 1, and the middle one 0."
},
{
 "n": 20,
 "topic": "Geometry & Spatial",
 "q": "Rectangle ABCD has sides CD = 3 and DA = 5. A circle of radius 1 is centered at A, a circle of radius 2 at B, and a circle of radius 3 at C. Which of the following is closest to the area of the rectangle outside all three circles?",
 "options": [
  "3.5",
  "4.0",
  "4.5",
  "5.0",
  "5.5"
 ],
 "answer": "B",
 "solution": "Total rectangle area is 15. The sum of the areas of the quarter/sector circles inside the rectangle is approximately 11, leaving $15 - 11 = 4.0$.",
 "idea": "Quarter circles",
 "hints": [
  "How much of each circle is inside the rectangle?",
  "Each circle has its centre in a corner. So a quarter of it is inside.",
  "Add $1 \\times 1$, $2 \\times 2$ and $3 \\times 3$, take a quarter and multiply by $\\pi$. Then subtract from the rectangle."
 ],
 "image": "amc8-2014/q20.png",
 "imageWidth": 300,
 "steps": [
  "Calculate the total area of rectangle $ABCD$: $\\text{Area} = 3 \\times 5 = 15$. Check that the three circles do not overlap inside the rectangle ($1 + 2 = 3 = AB$ and $2 + 3 = 5 = BC$, so they only touch at single points).",
  "Since each circle is centered at a $90^{\\circ}$ corner of the rectangle and has radius at most $3$ (the shorter side), each covers a **quarter-circle** ($\\frac{1}{4}\\pi r^2$) inside the rectangle. Add the areas of the three quarter-circles: $\\frac{1}{4}\\pi(1^2 + 2^2 + 3^2) = \\frac{1}{4}\\pi(1 + 4 + 9) = \\frac{14}{4}\\pi = 3.5\\pi$.",
  "Approximate $3.5\\pi$ using $\\pi \\approx 3.14$ (so $3.5 \\times 3.14 \\approx 11$), and subtract that circle area from the rectangle's area of $15$: compute $15 - 11$."
 ],
 "remember": "A circle around a corner has a quarter inside. Use $\\pi \\approx 3.14$ only at the end."
},
{
 "n": 21,
 "topic": "Algebra & Word Problems",
 "q": "The 7-digit numbers 74A52B1 and 326AB4C are each multiples of 3. Which of the following could be the value of C?",
 "options": [
  "1",
  "2",
  "3",
  "5",
  "8"
 ],
 "answer": "A",
 "solution": "Analyzing the sum of digits modulo 3 for both numbers shows that C must be 1.",
 "idea": "Add the digits",
 "hints": [
  "When is a number a multiple of 3?",
  "You don't know A and B, but you can find something about A + B.",
  "First number: $7 + 4 + 5 + 2 + 1$ and A + B. What must A + B leave when divided by 3? Use this in the second number."
 ],
 "steps": [
  "Apply the divisibility rule for $3$ to the first number, $74A52B1$: sum its known digits, $7 + 4 + 5 + 2 + 1 = 19$, so $19 + A + B$ must be a multiple of $3$.",
  "Since $19$ leaves a remainder of $1$ when divided by $3$ ($19 = 3 \\times 6 + 1$), $A + B$ must leave a remainder of $2$ when divided by $3$. Now sum the known digits of the second number, $326AB4C$: $3 + 2 + 6 + 4 = 15$, giving $15 + A + B + C$.",
  "Because $15$ is already a multiple of $3$ and $A + B$ leaves a remainder of $2$ when divided by $3$, find what remainder $C$ must leave when divided by $3$ so that $(A + B) + C$ is a multiple of $3$ (compute $3 - 2$), then pick the matching choice."
 ],
 "remember": "For 3, look at the digit sum. Only the remainders matter."
},
{
 "n": 22,
 "topic": "Number Theory & Arithmetic",
 "q": "A 2-digit number is such that the product of the digits plus the sum of the digits is equal to the number. What is the units digit of the number?",
 "options": [
  "1",
  "3",
  "5",
  "7",
  "9"
 ],
 "answer": "E",
 "solution": "Let the number be $10a + b$. Then $a + b + ab = 10a + b \\implies ab = 9a \\implies b = 9$.",
 "idea": "Test the endings",
 "hints": [
  "Try numbers that end in 1, like 21. How far away is it?",
  "If the digits are $a$ and $b$, the number is $10a + b$. Compare it with $a \\times b + a + b$.",
  "Both sides have $b$. Take it away. Now compare $10 \\times a$ with $a \\times b + a$."
 ],
 "steps": [
  "Represent the $2$-digit number algebraically using its tens digit $a$ ($a \\neq 0$) and units digit $b$: the number's value is $10a + b$.",
  "Translate the sentence into an equation: $ab + a + b = 10a + b$. Subtract $b$ from both sides to simplify it to $ab + a = 10a$.",
  "Subtract $a$ from both sides of $ab + a = 10a$, and then divide both sides by the nonzero tens digit $a$ to solve for the units digit $b$."
 ],
 "remember": "Write a two-digit number as $10a + b$. Then cancel what is equal."
},
{
 "n": 23,
 "topic": "Algebra & Word Problems",
 "q": "Ashley, Bethany and Caitlin play softball. Their uniform numbers are all 2-digit prime numbers. They notice:\n• The sum of Ashley's and Caitlin's numbers is the date of Bethany's birthday, which was earlier this month.\n• The sum of Ashley's and Bethany's numbers is the date of Caitlin's birthday, which is later this month.\n• The sum of Bethany's and Caitlin's numbers is today's date.\nWhat number does Caitlin wear?",
 "options": [
  "11",
  "13",
  "17",
  "19",
  "23"
 ],
 "answer": "A",
 "solution": "A date is at most 31, so any two of the numbers add up to at most 31. The smallest 2-digit primes are 11, 13, 17, 19. Only 11, 13 and 17 work, because $13 + 19 = 32$ is too big. Their sums are 24, 28 and 30. Caitlin's birthday is later than the other two dates, so it is the 30th, and it is the sum of the two **other** girls' numbers: $13 + 17$. So Caitlin wears 11.",
 "idea": "Small primes only",
 "hints": [
  "A date can be 31 at most. What does this say about the three primes?",
  "List the two-digit primes from the smallest. Any two of them must add up to 31 or less.",
  "Which three primes work? Find the three sums. Which one is the latest date? Who has the latest date, and whose numbers are in it?"
 ],
 "steps": [
  "List the smallest $2$-digit prime numbers in order ($11, 13, 17, 19, 23, \\dots$) and note that any pair of the three girls' uniform numbers must sum to a valid calendar day of the month (at most $31$).",
  "Check which three $2$-digit primes have all three pairwise sums $\\le 31$: notice that $13 + 19 = 32$ is too large for a calendar date, so only the three smallest $2$-digit primes ($11, 13, 17$) can work, giving pairwise sums $24$, $28$, and $30$.",
  "Match the largest sum ($13 + 17 = 30$) to the date \"later this month\" that Caitlin's two teammates sum to, and identify the remaining prime in $\\{11, 13, 17\\}$ that Caitlin wears."
 ],
 "remember": "Find the possible numbers with the limit first. Then put the clues in order."
},
{
 "n": 24,
 "topic": "Algebra & Word Problems",
 "q": "One day the Beverage Barn sold 252 cans of soda to 100 customers, and every customer bought at least one can of soda. What is the maximum possible median number of cans of soda bought per customer on that day?",
 "options": [
  "2.5",
  "3.0",
  "3.5",
  "4.0",
  "4.5"
 ],
 "answer": "C",
 "solution": "To maximize the median, minimize the lower 49 customers to 1 can each. Testing values yields a median of $(3 + 4) / 2 = 3.5$.",
 "idea": "Give the first ones little",
 "hints": [
  "100 people in a row, from few cans to many. Which ones are in the middle?",
  "To make the middle large, the people before it should buy as little as allowed.",
  "Give 1 can to each of the first 49. How many cans are left for the other 51? Share them as equally as you can."
 ],
 "steps": [
  "With $100$ customers sorted from fewest to most cans, the median is the average of the $50\\text{th}$ and $51\\text{st}$ values. To maximize these two middle values, give the first $49$ customers the minimum possible amount: $1$ can each ($49 \\times 1 = 49$ cans used).",
  "Subtract those $49$ cans from the total: $252 - 49 = 203$ cans remain for the last $51$ customers (from the $50\\text{th}$ to the $100\\text{th}$). Divide $203 \\div 51$: $51 \\times 3 = 153$, leaving $203 - 153 = 50$ extra cans.",
  "If all $51$ remaining customers start with $3$ cans, you have $50$ extra cans to add $1$ can each to the top $50$ customers ($51\\text{st}$ through $100\\text{th}$), making the $50\\text{th}$ value $3$ and the $51\\text{st}$ value $4$. Average them by computing $\\frac{3 + 4}{2}$."
 ],
 "remember": "To make a median large, make everything below it as small as possible."
},
{
 "n": 25,
 "topic": "Algebra & Word Problems",
 "q": "A straight one-mile stretch of highway, 40 feet wide, is closed. Robert rides his bike on a path composed of semicircles. If he rides at 5 miles per hour, how many hours will it take to cover the one-mile stretch?",
 "options": [
  "$\\frac{\\pi}{11}$",
  "$\\frac{\\pi}{10}$",
  "$\\frac{\\pi}{5}$",
  "$\\frac{2\\pi}{5}$",
  "$\\frac{2\\pi}{3}$"
 ],
 "answer": "B",
 "solution": "The total distance is $\\pi / 2$ miles. At 5 mph, the time required is $(\\pi / 2) \\div 5 = \\pi / 10$ hours.",
 "idea": "Around instead of straight",
 "hints": [
  "How much longer is a half circle than the straight line across it?",
  "For every half circle this is the same factor. So it doesn't matter how many there are.",
  "A half circle over diameter $d$ has length $\\pi d \\div 2$. All the diameters together are 1 mile. Then divide by the speed."
 ],
 "image": "amc8-2014/q25.png",
 "imageWidth": 300,
 "steps": [
  "Notice a useful geometric ratio: for any semicircle with diameter $d$, the straight distance across it is $d$, while the curved arc length along the semicircle is $\\frac{1}{2}(\\pi d) = \\frac{\\pi}{2} \\times d$.",
  "Because Robert's path is made of semicircles whose diameters add up to the full $1$-mile straight stretch (regardless of the $40$-foot width, as long as each semicircle fits across the road), his total curved distance is $\\frac{\\pi}{2} \\times 1 = \\frac{\\pi}{2}$ miles.",
  "Divide the total distance by Robert's riding speed of $5$ miles per hour by computing $\\frac{\\pi}{2} \\div 5$."
 ],
 "remember": "Half circles in a row: total length = $\\frac{\\pi}{2}$ × straight distance."
}
]);
