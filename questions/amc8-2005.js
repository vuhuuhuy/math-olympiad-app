addPaper("amc8-2005", [
{
 "n": 1,
 "topic": "Algebra & Word Problems",
 "q": "Connie multiplies a number by 2 and gets 60 as her answer. However, she should have divided the number by 2 to get the correct answer. What is the correct answer?",
 "options": [
  "7.5",
  "15",
  "30",
  "120",
  "240"
 ],
 "answer": "B",
 "solution": "If multiplying a number by 2 results in 60, then the number must be 30. If 30 is divided by 2, the correct answer is 15.",
 "idea": "Undo the mistake",
 "hints": [
  "What number did Connie start with?",
  "Go backwards: undo the multiplication. Then do what she should have done.",
  "Which number times 2 gives 60? Now divide that number by 2."
 ],
 "steps": [
  "Undo Connie's mistake to find her original starting number. Since multiplying the number by $2$ gave $60$, divide backwards: $60 \\div 2 = 30$.",
  "Now use that original starting number ($30$) and apply the operation Connie was supposed to perform: dividing by $2$.",
  "Compute $30 \\div 2$ to get the correct answer."
 ],
 "remember": "To repair a mistake, go back to the start and then do the right step."
},
{
 "n": 2,
 "topic": "Algebra & Word Problems",
 "q": "Karl bought five folders from Pay-A-Lot at a cost of \\$2.50 each. Pay-A-Lot had a 20%-off sale the following day. How much could Karl have saved on the purchase by waiting a day?",
 "options": [
  "\\$1.00",
  "\\$2.00",
  "\\$2.50",
  "\\$2.75",
  "\\$5.00"
 ],
 "answer": "C",
 "solution": "Karl spent $5 \\times \\$2.50 = \\$12.50$ on the folders. If he had purchased the folders a day later, he would have saved 20% of this total, or $0.20 \\times \\$12.50 = \\$2.50$.",
 "idea": "Only the saving",
 "hints": [
  "The question asks how much he saves, not how much he pays.",
  "Find the full price of five folders. The saving is $20\\%$ of it.",
  "$20\\%$ is one fifth. What is one fifth of five folders?"
 ],
 "image": "amc8-2005/q2.png",
 "imageWidth": 300,
 "steps": [
  "Find the total amount Karl spent on the five folders before any discount: $5 \\times \\$2.50 = \\$12.50$.",
  "The amount Karl could have saved is the $20\\%$ discount on his total purchase. Rewrite $20\\%$ as the fraction $\\frac{20}{100} = \\frac{1}{5}$ (or the decimal $0.20$).",
  "Multiply the total cost by the discount rate: calculate $\\frac{1}{5} \\times \\$12.50$ (or $0.20 \\times \\$12.50$) to find how much he would have saved."
 ],
 "remember": "Check if the question wants the saving or the new price. $20\\%$ is one fifth."
},
{
 "n": 3,
 "topic": "Geometry & Spatial",
 "q": "What is the minimum number of small squares that must be colored black so that a line of symmetry lies on the diagonal $\\overline{BD}$ of square ABCD?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "5"
 ],
 "answer": "D",
 "solution": "For diagonal BD to lie on a line of symmetry in square ABCD, the four small squares corresponding to the reflected positions across BD must be colored black.",
 "idea": "Fold along the diagonal",
 "hints": [
  "Imagine you fold the square along BD. Which squares land on each other?",
  "Every black square needs a black partner on the other side. Squares on the line are their own partner.",
  "Go through the black squares one at a time. Mark the partner. Is it black already?"
 ],
 "image": "amc8-2005/q3.png",
 "imageWidth": 300,
 "steps": [
  "Imagine folding square $ABCD$ along the diagonal line $\\overline{BD}$. Every small square on one side of $\\overline{BD}$ lands directly on a matching mirror-image square on the opposite side.",
  "Check each black square currently in the grid one by one. If a black square does not lie directly on the diagonal $\\overline{BD}$, locate its mirror-image square across $\\overline{BD}$ and check whether that matching square is already black or still white.",
  "Count how many currently white squares are mirror images of existing black squares across $\\overline{BD}$; that count is the minimum number of squares you must color black."
 ],
 "remember": "For a mirror line, check each square's partner."
},
{
 "n": 4,
 "topic": "Geometry & Spatial",
 "q": "A square and a triangle have equal perimeters. The lengths of the three sides of the triangle are 6.1 cm, 8.2 cm and 9.7 cm. What is the area of the square in square centimeters?",
 "options": [
  "24",
  "25",
  "36",
  "48",
  "64"
 ],
 "answer": "C",
 "solution": "The perimeter of the triangle is $6.1 + 8.2 + 9.7 = 24\\text{ cm}$. The perimeter of the square is also $24\\text{ cm}$, so each side of the square is $24 / 4 = 6\\text{ cm}$. The area of the square is $6^2 = 36\\text{ cm}^2$.",
 "idea": "What is shared?",
 "hints": [
  "Which one thing do the two shapes have in common?",
  "Go from the triangle to its perimeter, then to the square's side, then to the area.",
  "Add the three sides. The square has the same perimeter: how long is one of its four sides?"
 ],
 "steps": [
  "Calculate the perimeter of the triangle by adding its three side lengths: $6.1 + 8.2 + 9.7 = 24\\text{ cm}$.",
  "Since the square has the same perimeter ($24\\text{ cm}$) and $4$ equal sides, divide the perimeter by $4$ to find one side length $s$ of the square: $s = \\frac{24}{4} = 6\\text{ cm}$.",
  "Calculate the area of the square using $\\text{Area} = s^2$, which means multiplying $6\\text{ cm} \\times 6\\text{ cm}$."
 ],
 "remember": "Same perimeter: perimeter gives the side, and the side gives the area."
},
{
 "n": 5,
 "topic": "Algebra & Word Problems",
 "q": "Soda is sold in packs of 6, 12 and 24 cans. What is the minimum number of packs needed to buy exactly 90 cans of soda?",
 "options": [
  "4",
  "5",
  "6",
  "8",
  "15"
 ],
 "answer": "B",
 "solution": "To get the minimum number of packs, purchase as many 24-packs as possible: three 24-packs contain 72 cans, leaving $90 - 72 = 18$ cans. To get the remaining 18 cans, purchase one 12-pack and one 6-pack. The minimum number of packs is $3 + 1 + 1 = 5$.",
 "idea": "Use the biggest packs first",
 "hints": [
  "Few packs means big packs. How many packs of 24 fit into 90?",
  "After the biggest packs, use the next size for what is left. Check that it comes out exactly.",
  "Take as many 24-packs as you can without passing 90. How many cans are still missing?"
 ],
 "image": "amc8-2005/q5.png",
 "imageWidth": 300,
 "steps": [
  "To use as few packs as possible, take as many of the largest pack ($24$ cans) as you can without going over $90$. Since $4 \\times 24 = 96$ is too high, start with $3$ packs of $24$ cans: $3 \\times 24 = 72$ cans.",
  "Find how many cans are still needed: $90 - 72 = 18$ cans. Use the largest remaining pack that fits into $18$, which is one $12$-pack, leaving $18 - 12 = 6$ cans (covered by one $6$-pack).",
  "Add together the number of $24$-packs, $12$-packs, and $6$-packs you used ($3 + 1 + 1$) to get the minimum total number of packs."
 ],
 "remember": "For the fewest pieces, use the big ones first, and check that the rest works out."
},
{
 "n": 6,
 "topic": "Algebra & Word Problems",
 "q": "Suppose d is a digit. For how many values of d is $2.00d5 > 2.005$?",
 "options": [
  "0",
  "4",
  "5",
  "6",
  "10"
 ],
 "answer": "C",
 "solution": "The number $2.00d5$ is greater than $2.0050$ when the hundredths digit $d$ is greater than or equal to 5. Thus, $d = 5, 6, 7, 8, 9$, giving 5 valid values.",
 "idea": "Make the lengths equal",
 "hints": [
  "How can you write $2.005$ with four digits after the point?",
  "Line the numbers up and compare digit by digit from the left.",
  "The first difference is at the place of $d$. What if $d$ is less than 5, more than 5, or exactly 5?"
 ],
 "steps": [
  "Rewrite $2.005$ with four decimal places so both numbers line up cleanly: $2.005 = 2.0050$. Now compare $2.00d5$ against $2.0050$.",
  "The digits in the ones ($2$), tenths ($0$), and hundredths ($0$) places match, so compare starting at the thousandths place: $d$ versus $5$. Any $d > 5$ makes $2.00d5$ larger, and when $d = 5$, we get $2.0055 > 2.0050$, which also works.",
  "List every single-digit whole number $d$ from $0$ to $9$ that satisfies $d \\ge 5$, and count how many values are in your list."
 ],
 "remember": "Add zeros so both decimals are equally long, then compare from the left. Test the \"equal\" case too."
},
{
 "n": 7,
 "topic": "Algebra & Word Problems",
 "q": "Bill walks $\\frac{1}{2}$ mile south, then $\\frac{3}{4}$ mile east, and finally $\\frac{1}{2}$ mile south. How many miles is he, in a direct line, from his starting point?",
 "options": [
  "1",
  "1 1/4",
  "1 1/2",
  "1 3/4",
  "2"
 ],
 "answer": "B",
 "solution": "Bill's walk is equivalent to walking $1/2 + 1/2 = 1\\text{ mile}$ south and $3/4\\text{ mile}$ east. By the Pythagorean Theorem, the straight-line distance is $\\sqrt{1^2 + (3/4)^2} = \\sqrt{1 + 9/16} = \\sqrt{25/16} = 5/4 = 1\\frac{1}{4}\\text{ miles}$.",
 "idea": "Draw the walk",
 "hints": [
  "Draw it. Which parts of the walk go in the same direction?",
  "Put the two south parts together. Now it is one step south and one step east.",
  "South and east make a right angle. Use Pythagoras with these two lengths."
 ],
 "image": "amc8-2005/q7.png",
 "imageWidth": 300,
 "steps": [
  "Combine the two south segments to find Bill's total southward distance: $\\frac{1}{2} + \\frac{1}{2} = 1\\text{ mile}$ south, along with $\\frac{3}{4}\\text{ mile}$ east.",
  "Because south and east meet at a $90^\\circ$ right angle, the direct line from start to finish is the hypotenuse $c$ of a right triangle with legs $a = 1$ and $b = \\frac{3}{4}$. Set up $c^2 = 1^2 + \\left(\\frac{3}{4}\\right)^2 = 1 + \\frac{9}{16} = \\frac{25}{16}$.",
  "Take the square root $\\sqrt{\\frac{25}{16}}$ and write the resulting fraction as a mixed number."
 ],
 "remember": "Join steps in the same direction. Then you have a right triangle."
},
{
 "n": 8,
 "topic": "Number Theory & Arithmetic",
 "q": "Suppose m and n are positive odd integers. Which of the following must also be an odd integer?",
 "options": [
  "$m+3n$",
  "$3m-n$",
  "$3m^2+3n^2$",
  "$(nm+3)^2$",
  "$3mn$"
 ],
 "answer": "E",
 "solution": "The product of odd integers is always odd. Since 3, $m$, and $n$ are all odd, $3mn$ must always be odd.",
 "idea": "Try small odd numbers",
 "hints": [
  "\"Must be\" means it works for every odd $m$ and $n$. What can you test quickly?",
  "Put in $m = 1$ and $n = 1$ and cross out what is even.",
  "Think of the rules too: odd + odd is even. What is odd × odd?"
 ],
 "steps": [
  "Test the expressions with simple positive odd integers, such as $m = 1$ and $n = 1$, to rule out any choices that evaluate to an even number.",
  "Apply the general parity rules: $\\text{odd} + \\text{odd} = \\text{even}$, $\\text{odd} - \\text{odd} = \\text{even}$, and $\\text{odd} \\times \\text{odd} = \\text{odd}$. Notice that adding or subtracting two odd terms always produces an even result, and squaring an even number keeps it even.",
  "Inspect the five choices and select the single expression formed strictly by multiplying odd integers together, since a product of odd numbers is always odd."
 ],
 "remember": "To test \"must be\", try small numbers. A product is odd only if every factor is odd."
},
{
 "n": 9,
 "topic": "Geometry & Spatial",
 "q": "In quadrilateral ABCD, sides $\\overline{AB}$ and $\\overline{BC}$ both have length 10, sides $\\overline{CD}$ and $\\overline{DA}$ both have length 17, and the measure of angle ADC is $60^\\circ$. What is the length of diagonal $\\overline{AC}$?",
 "options": [
  "13.5",
  "14",
  "15.5",
  "17",
  "18.5"
 ],
 "answer": "D",
 "solution": "Triangle ACD is isosceles with $AD = CD = 17$ and vertex angle $\\angle ADC = 60^\\circ$. An isosceles triangle with a $60^\\circ$ angle is equilateral, so $AC = 17$.",
 "idea": "Look at one triangle only",
 "hints": [
  "The diagonal AC cuts the shape into two triangles. In which one do you know an angle?",
  "Use triangle ACD. Two of its sides are equal, so two of its angles are equal as well.",
  "If one angle is $60^\\circ$, what are the other two? What kind of triangle is that?"
 ],
 "image": "amc8-2005/q9.png",
 "imageWidth": 300,
 "steps": [
  "Focus on $\\triangle ACD$, which is formed by sides $\\overline{DA} = 17$, $\\overline{CD} = 17$, and the diagonal $\\overline{AC}$.",
  "Since $DA = CD = 17$, $\\triangle ACD$ is isosceles, so its two base angles $\\angle DAC$ and $\\angle DCA$ are equal. Because the three angles in a triangle sum to $180^\\circ$ and $\\angle ADC = 60^\\circ$, compute each base angle: $\\frac{180^\\circ - 60^\\circ}{2} = 60^\\circ$.",
  "Since all three angles of $\\triangle ACD$ measure $60^\\circ$, $\\triangle ACD$ is an equilateral triangle, so diagonal $\\overline{AC}$ has the exact same length as $DA$ and $CD$. State that shared length."
 ],
 "remember": "An isosceles triangle with a $60^\\circ$ angle has all sides equal."
},
{
 "n": 10,
 "topic": "Algebra & Word Problems",
 "q": "Joe had walked half way from home to school when he realized he was late. He ran the rest of the way to school. He ran 3 times as fast as he walked. Joe took 6 minutes to walk half way to school. How many minutes did it take Joe to get from home to school?",
 "options": [
  "7",
  "7.3",
  "7.7",
  "8",
  "8.3"
 ],
 "answer": "D",
 "solution": "Running the second half of the distance at 3 times his walking speed takes $1/3$ as long: $6 / 3 = 2\\text{ minutes}$. His total time is $6 + 2 = 8\\text{ minutes}$.",
 "idea": "Same distance, faster",
 "hints": [
  "Are the two halves of the way the same length?",
  "Three times as fast over the same distance: what happens to the time?",
  "How long does the running part take, if the walking part takes 6 minutes? Read again: the whole way is asked."
 ],
 "steps": [
  "Both halves of Joe's trip (walking and running) cover the exact same distance: half the way from home to school. The walking half took $6$ minutes.",
  "Over a fixed distance, traveling $3$ times as fast takes $\\frac{1}{3}$ as much time. Divide Joe's walking time by $3$ to find his running time for the second half: $\\frac{6}{3} = 2$ minutes.",
  "Add the walking time and the running time ($6 + 2$) to find Joe's total travel time in minutes."
 ],
 "remember": "Same distance, three times the speed: one third of the time."
},
{
 "n": 11,
 "topic": "Algebra & Word Problems",
 "q": "The sales tax rate in Bergville is 6%. During a sale at the Bergville Coat Closet, the price of a coat is discounted 20% from its \\$90.00 price. Two clerks, Jack and Jill, calculate the bill independently. Jack rings up \\$90.00 and adds 6% sales tax, then subtracts 20% from this total. Jill rings up \\$90.00, subtracts 20% of the price, then adds 6% of the discounted price for sales tax. What is Jack's total minus Jill's total?",
 "options": [
  "-\\$1.06",
  "-\\$0.53",
  "\\$0",
  "\\$0.53",
  "\\$1.06"
 ],
 "answer": "C",
 "solution": "Jack calculates $90 \\times 1.06 \\times 0.80 = 76.32$. Jill calculates $90 \\times 0.80 \\times 1.06 = 76.32$. Multiplication is commutative, so Jack's total minus Jill's total is \\$0.",
 "idea": "Percents as multipliers",
 "hints": [
  "Does it matter in which order you do the two changes?",
  "Adding $6\\%$ means multiplying by $1.06$. Taking $20\\%$ off means multiplying by something too.",
  "Write each bill as $90 \\times \\ldots \\times \\ldots$ and compare the two lines."
 ],
 "image": "amc8-2005/q11.png",
 "imageWidth": 300,
 "steps": [
  "Write both percentage changes as multipliers: adding $6\\%$ sales tax multiplies the price by $1 + 0.06 = 1.06$, and taking a $20\\%$ discount multiplies the price by $1 - 0.20 = 0.80$.",
  "Set up an expression for each clerk's final total. Jack calculates $(\\$90 \\times 1.06) \\times 0.80$, while Jill calculates $(\\$90 \\times 0.80) \\times 1.06$.",
  "Compare Jack's and Jill's expressions (using the fact that multiplication order does not change the product, or by computing each total) and subtract Jill's total from Jack's total."
 ],
 "remember": "Percent changes are multiplications, and the order of multiplying doesn't matter."
},
{
 "n": 12,
 "topic": "Algebra & Word Problems",
 "q": "Big Al, the ape, ate 100 bananas from May 1 through May 5. Each day he ate six more bananas than on the previous day. How many bananas did Big Al eat on May 5?",
 "options": [
  "20",
  "22",
  "30",
  "32",
  "34"
 ],
 "answer": "D",
 "solution": "The average number of bananas eaten per day is $100 / 5 = 20$, which equals the amount eaten on May 3. On May 5, Big Al ate $20 + 2(6) = 32\\text{ bananas}$.",
 "idea": "Look at the middle day",
 "hints": [
  "The numbers go up by the same amount each day. Which day is exactly average?",
  "With equal steps, the middle number is the average.",
  "Find the average for 5 days. That is May 3. How many steps is it to May 5?"
 ],
 "image": "amc8-2005/q12.png",
 "imageWidth": 300,
 "steps": [
  "Because Big Al's daily banana counts increase by the same amount ($6$) each day across $5$ consecutive days, the middle day (May 3) equals the average number of bananas per day: $\\frac{100}{5} = 20$ bananas.",
  "May 5 is $2$ days after May 3, and Big Al eats $6$ more bananas each day. Calculate the extra bananas eaten on May 5 compared to May 3: $2 \\times 6 = 12$ bananas.",
  "Add the $12$ extra bananas to the May 3 middle count ($20 + 12$) to find how many bananas Big Al ate on May 5."
 ],
 "remember": "In a list with equal steps, middle = average."
},
{
 "n": 13,
 "topic": "Geometry & Spatial",
 "q": "The area of polygon ABCDEF is 52 with $AB=8$, $BC=9$ and $FA=5$. What is $DE+EF$?",
 "options": [
  "7",
  "8",
  "9",
  "10",
  "11"
 ],
 "answer": "C",
 "solution": "Completing polygon ABCDEF into a full $8 \\times 9$ rectangle ABCG gives a total area of 72. The missing corner rectangle FEDG has area $72 - 52 = 20$. Its height $DE = 9 - 5 = 4$, so its width $EF = 20 / 4 = 5$. Thus, $DE + EF = 4 + 5 = 9$.",
 "idea": "Complete the rectangle",
 "hints": [
  "What piece is missing to make a full rectangle?",
  "Find the area of the full rectangle and subtract. That gives you the missing corner.",
  "You know the missing corner's area. One of its sides comes from 9 and 5. Then find the other side."
 ],
 "image": "amc8-2005/q13.png",
 "imageWidth": 300,
 "steps": [
  "Imagine completing polygon $ABCDEF$ into a full rectangle $ABCG$ of width $AB = 8$ and height $BC = 9$. Calculate the full rectangle's area: $8 \\times 9 = 72$.",
  "Subtract the polygon's area ($52$) from $72$ to find the area of the missing corner rectangle $FEDG$: $72 - 52 = 20$. Since $BC = 9$ and $FA = 5$, the height of that missing corner is $DE = 9 - 5 = 4$.",
  "Divide the missing corner's area ($20$) by its height $DE = 4$ to find $EF$, then add $DE + EF$ together."
 ],
 "remember": "For an L-shape, fill in the missing corner."
},
{
 "n": 14,
 "topic": "Algebra & Word Problems",
 "q": "The Little Twelve Basketball Conference has two divisions, with six teams in each division. Each team plays each of the other teams in its own division twice and every team in the other division once. How many conference games are scheduled?",
 "options": [
  "80",
  "96",
  "100",
  "108",
  "192"
 ],
 "answer": "B",
 "solution": "Each team plays 5 intra-division opponents twice ($5 \\times 2 = 10\\text{ games}$) and 6 inter-division opponents once ($6\\text{ games}$), totaling 16 games per team. Across 12 teams, the total scheduled games count is $(12 \\times 16) / 2 = 96$.",
 "idea": "Count for one team",
 "hints": [
  "How many games does one team play?",
  "Count for one team, multiply by the number of teams, and think: how many times is each game counted?",
  "One team plays 5 teams twice and 6 teams once. Every game has two teams in it."
 ],
 "image": "amc8-2005/q14.png",
 "imageWidth": 300,
 "steps": [
  "Pick one team and count how many games it plays: against the $5$ other teams in its own division twice ($5 \\times 2 = 10$ games), plus against all $6$ teams in the other division once ($6$ games), giving $10 + 6 = 16$ games per team.",
  "Since there are $6 + 6 = 12$ teams in the conference, multiplying $12 \\times 16 = 192$ counts every game twice—once from each of the two teams playing in that game.",
  "Divide $192$ by $2$ to get the actual number of scheduled conference games without double-counting."
 ],
 "remember": "Count per team, multiply, then divide by 2, because each game belongs to two teams."
},
{
 "n": 15,
 "topic": "Geometry & Spatial",
 "q": "How many different isosceles triangles have integer side lengths and perimeter 23?",
 "options": [
  "2",
  "4",
  "6",
  "9",
  "11"
 ],
 "answer": "C",
 "solution": "Let the side lengths be $a, a, b$ with $2a + b = 23$. Since $2a$ is even, $b$ must be an odd integer, and $b < 2a$ (by triangle inequality), so $b < 11.5$. The valid odd base lengths $b$ are 1, 3, 5, 7, 9, 11, giving 6 distinct isosceles triangles.",
 "idea": "Test the third side",
 "hints": [
  "Two sides are equal. If the total is 23, can the third side be even?",
  "Go through the possible third sides in order. The two equal sides together must be longer than the third side.",
  "Try third side 1, then 3, then 5. When do the two equal sides become too short?"
 ],
 "steps": [
  "Let the two equal sides each have length $a$ and the third side (the base) have length $b$, so $2a + b = 23$. Because $2a$ is even and $23$ is odd, the base $b$ must be a positive odd integer.",
  "By the Triangle Inequality, the sum of the two equal sides must be strictly greater than the base: $a + a > b$, or $2a > b$. Substitute $2a = 23 - b$ to get $23 - b > b$, which simplifies to $2b < 23$, or $b < 11.5$.",
  "List every positive odd integer $b$ smaller than $11.5$ (starting from $1, 3, \\dots$)—each valid $b$ produces a valid integer $a = \\frac{23 - b}{2}$—and count how many triangles are in your list."
 ],
 "remember": "In every triangle, two sides together are longer than the third."
},
{
 "n": 16,
 "topic": "Algebra & Word Problems",
 "q": "A five-legged Martian has a drawer full of socks, each of which is red, white or blue, and there are at least five socks of each color. The Martian pulls out one sock at a time without looking. How many socks must the Martian remove from the drawer to be certain there will be 5 socks of the same color?",
 "options": [
  "6",
  "9",
  "12",
  "13",
  "15"
 ],
 "answer": "D",
 "solution": "By the Pigeonhole Principle, pulling out at most $4 \\times 3 = 12$ socks could yield 4 of each color without reaching 5 of any single color. Selecting $12 + 1 = 13$ socks guarantees at least 5 socks of one color.",
 "idea": "Imagine the worst luck",
 "hints": [
  "He wants to be **certain**. What is the unluckiest thing that can happen?",
  "Think of the most socks he can take without having 5 of one colour.",
  "How many socks of each colour can he have before it happens? What does the next sock do?"
 ],
 "image": "amc8-2005/q16.png",
 "imageWidth": 300,
 "steps": [
  "Imagine the unluckiest possible sequence of pulls: find the greatest number of socks the Martian can remove *without* ever reaching $5$ socks of the same color.",
  "Since there are $3$ colors (red, white, blue), the Martian could pull out $4$ red, $4$ white, and $4$ blue socks—that is $4 \\times 3 = 12$ socks—and still have only $4$ of each color.",
  "Add $1$ more sock to that worst-case count ($12 + 1$) so that whichever color comes out next is guaranteed to make $5$ of that color."
 ],
 "remember": "For \"to be certain\", take the worst case and add one."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "The results of a cross-country team's training run are graphed below. Which student has the greatest average speed?",
 "options": [
  "Angela",
  "Briana",
  "Carla",
  "Debra",
  "Evelyn"
 ],
 "answer": "E",
 "solution": "Average speed is represented by the slope of the line from the origin $(0,0)$ to the runner's data point. Evelyn's point forms the steepest line (greatest distance per unit time), giving her the highest average speed.",
 "idea": "Speed is steepness",
 "hints": [
  "What do you need for speed: distance, time, or both?",
  "Speed = distance ÷ time. A line from the corner of the graph to a dot shows it.",
  "Draw a line from zero to each dot. Which line is the steepest?"
 ],
 "image": "amc8-2005/q17.png",
 "imageWidth": 600,
 "steps": [
  "Recall the formula $\\text{Average Speed} = \\frac{\\text{Distance}}{\\text{Time}}$, and check which axis on the graph shows distance and which shows time.",
  "Picture a straight line connecting the origin $(0,0)$ to each runner's data point. The steepness (slope) of that line equals $\\frac{\\text{Distance}}{\\text{Time}}$—a steeper line means a greater average speed.",
  "Compare the steepness of the lines from $(0,0)$ to each of the five runners' dots (or divide distance by time for each dot) and choose the student with the steepest line."
 ],
 "remember": "On a distance–time graph, steeper means faster."
},
{
 "n": 18,
 "topic": "Number Theory & Arithmetic",
 "q": "How many three-digit numbers are divisible by 13?",
 "options": [
  "7",
  "67",
  "69",
  "76",
  "77"
 ],
 "answer": "C",
 "solution": "The smallest three-digit multiple of 13 is $13 \\times 8 = 104$ and the largest is $13 \\times 76 = 988$. The total number of three-digit multiples is $76 - 8 + 1 = 69$.",
 "idea": "Count the multipliers",
 "hints": [
  "Every such number is $13 \\times \\ldots$. Which multipliers give three digits?",
  "Find the smallest and the largest multiplier. Then count from one to the other.",
  "What is the first multiple of 13 after 99? What is the last one before 1000? Count both ends."
 ],
 "steps": [
  "Three-digit numbers run from $100$ to $999$. Divide $100 \\div 13 = 7$ with remainder $9$, so the smallest three-digit multiple of $13$ is $13 \\times 8 = 104$.",
  "Next, divide $999 \\div 13 = 76$ with remainder $11$, so the largest three-digit multiple of $13$ is $13 \\times 76 = 988$. Thus, the three-digit multiples are $13 \\times 8, 13 \\times 9, \\dots, 13 \\times 76$.",
  "Count how many integers lie from $8$ to $76$ inclusive using $\\text{last} - \\text{first} + 1$, which means computing $76 - 8 + 1$."
 ],
 "remember": "To count from $a$ to $b$, use $b - a + 1$."
},
{
 "n": 19,
 "topic": "Geometry & Spatial",
 "q": "What is the perimeter of trapezoid ABCD?",
 "options": [
  "180",
  "188",
  "196",
  "200",
  "204"
 ],
 "answer": "A",
 "solution": "By the Pythagorean Theorem, $AE = \\sqrt{30^2 - 24^2} = 18$ and $FD = \\sqrt{25^2 - 24^2} = 7$. The top base $BC = 50$, so the bottom base $AD = 18 + 50 + 7 = 75$. The perimeter is $30 + 50 + 25 + 75 = 180$.",
 "idea": "Drop the heights",
 "hints": [
  "Which side is not given? You need it for the perimeter.",
  "Draw both heights. You get a rectangle in the middle and two right triangles.",
  "Each triangle has height 24 and a known slanted side. Find its bottom side. Then put the bottom together."
 ],
 "image": "amc8-2005/q19.png",
 "imageWidth": 300,
 "steps": [
  "Drop two vertical heights from top vertices $B$ and $C$ down to bottom base $\\overline{AD}$ at points $E$ and $F$. This splits the trapezoid into a central rectangle $BCFE$ (so $EF = BC = 50$) and two right triangles, $\\triangle ABE$ and $\\triangle DCF$, each with height $BE = CF = 24$.",
  "Apply the Pythagorean Theorem to each right triangle to find the two bottom side segments: $AE = \\sqrt{30^2 - 24^2}$ and $FD = \\sqrt{25^2 - 24^2}$. Then add $AE + 50 + FD$ to get the full length of bottom base $AD$.",
  "Add all four outer side lengths of the trapezoid together ($30 + 50 + 25 + AD$) to calculate its perimeter."
 ],
 "remember": "A trapezoid is a rectangle with two right triangles. Pythagoras finds the missing pieces."
},
{
 "n": 20,
 "topic": "Logic & Patterns",
 "q": "Alice and Bob play a game involving a circle whose circumference is divided by 12 equally-spaced points. The points are numbered clockwise, from 1 to 12. Both start on point 12. Alice moves clockwise and Bob, counterclockwise. In a turn of the game, Alice moves 5 points clockwise and Bob moves 9 points counterclockwise. The game ends when they stop on the same point. How many turns will this take?",
 "options": [
  "6",
  "8",
  "12",
  "14",
  "24"
 ],
 "answer": "A",
 "solution": "Moving 9 points counterclockwise is equivalent to moving 3 points clockwise ($12 - 9 = 3$). The relative distance closed between Alice and Bob per turn is $5 - 3 = 2$ points. To meet back together at 12 points relative distance requires $12 / 2 = 6\\text{ turns}$.",
 "idea": "Turn both the same way",
 "hints": [
  "9 steps backwards on a circle with 12 points: how many steps forwards is that?",
  "Now both move forwards. Look at how much Alice gains on Bob in one turn.",
  "How far must she get ahead to stand on the same point again?"
 ],
 "steps": [
  "Rewrite Bob's counterclockwise movement as an equivalent clockwise movement on the $12$-point circle: moving $9$ points counterclockwise lands on the exact same point as moving $12 - 9 = 3$ points clockwise.",
  "Now both players travel clockwise from point $12$: Alice moves $5$ points per turn and Bob moves $3$ points per turn. Each turn, Alice gains $5 - 3 = 2$ points ahead of Bob around the circle.",
  "They stop on the same point again once Alice is a full lap of $12$ points ahead of Bob. Divide $12$ by the $2$-point lead gained each turn ($12 \\div 2$) to find the number of turns."
 ],
 "remember": "On a circle, turn all moves into one direction and look at the gain per turn."
},
{
 "n": 21,
 "topic": "Counting & Probability",
 "q": "How many distinct triangles can be drawn using three of the dots below as vertices?",
 "options": [
  "9",
  "12",
  "18",
  "20",
  "24"
 ],
 "answer": "C",
 "solution": "With 3 dots in the top row and 3 in the bottom row, choose 2 dots from one row and 1 dot from the other row: $\\binom{3}{2} \\times \\binom{3}{1} = 3 \\times 3 = 9$ triangles with base on the top row, plus 9 triangles with base on the bottom row, totaling $9 + 9 = 18\\text{ triangles}$.",
 "idea": "Two from one row, one from the other",
 "hints": [
  "When do three dots not make a triangle?",
  "All three can't be in the same row. So a triangle uses two dots of one row and one of the other.",
  "How many ways are there to choose two of the three dots in a row? How many for the single dot? Then swap the rows."
 ],
 "image": "amc8-2005/q21.png",
 "imageWidth": 300,
 "steps": [
  "Notice the dots form $2$ parallel rows with $3$ dots in each row. Any $3$ dots make a triangle as long as they are not all in the same straight row, so each triangle must use $2$ dots from one row and $1$ dot from the other row.",
  "Count the triangles with $2$ vertices in the top row and $1$ vertex in the bottom row: there are $\\binom{3}{2} = 3$ ways to choose $2$ dots from the $3$ top dots, and $3$ ways to choose $1$ dot from the bottom row, giving $3 \\times 3 = 9$ triangles.",
  "By symmetry, there are the same number ($9$) of triangles with $2$ vertices in the bottom row and $1$ in the top row. Add the two cases together ($9 + 9$) to get the total number of distinct triangles."
 ],
 "remember": "To count triangles, count the choices and leave out dots in a line."
},
{
 "n": 22,
 "topic": "Algebra & Word Problems",
 "q": "A company sells detergent in three different sized boxes: small (S), medium (M) and large (L). The medium size costs 50% more than the small size and contains 20% less detergent than the large size. The large size contains twice as much detergent as the small size and costs 30% more than the medium size. Rank the three sizes from best to worst buy.",
 "options": [
  "SML",
  "LMS",
  "MSL",
  "LSM",
  "MLS"
 ],
 "answer": "E",
 "solution": "Let Small cost \\$1.00 for $10\\text{ oz}$ ($10\\text{¢}/\\text{oz}$). Large contains $20\\text{ oz}$ (twice S) and Medium contains $16\\text{ oz}$ (20% less than L). Medium costs $1.50 \\times Small = \\$1.50$ ($9.375\\text{¢}/\\text{oz}$). Large costs $1.30 \\times Medium = \\$1.95$ ($9.75\\text{¢}/\\text{oz}$). Comparing price per oz gives Medium, Large, Small (MLS).",
 "idea": "Give them easy numbers",
 "hints": [
  "No sizes or prices are given. Which small box would be easy to work with?",
  "Choose a size and a price for S, and work out L and M from it. Then compare the price per ounce.",
  "Let S hold 10 ounces for \\$1. How much does L hold? Then M? Next find the price of M, then L."
 ],
 "image": "amc8-2005/q22.png",
 "imageWidth": 300,
 "steps": [
  "Pick easy numbers for the Small ($S$) box: suppose $S$ contains $10\\text{ oz}$ of detergent and costs $\\$1.00$ (a unit price of $\\frac{\\$1.00}{10\\text{ oz}} = 10\\text{ cents/oz}$).",
  "Find the size and cost for $L$ and $M$: $L$ holds twice $S$ ($2 \\times 10 = 20\\text{ oz}$), and $M$ holds $20\\%$ less than $L$ ($0.80 \\times 20 = 16\\text{ oz}$). Meanwhile, $M$ costs $50\\%$ more than $S$ ($1.50 \\times \\$1.00 = \\$1.50$), and $L$ costs $30\\%$ more than $M$ ($1.30 \\times \\$1.50 = \\$1.95$).",
  "Compute the unit price ($\\text{cost} \\div \\text{ounces}$) for $M$ ($\\frac{\\$1.50}{16}$) and $L$ ($\\frac{\\$1.95}{20}$), compare them with $S$ ($\\frac{\\$1.00}{10}$), and rank the three letters from lowest cost per ounce (best buy) to highest cost per ounce (worst buy)."
 ],
 "remember": "If only percents are given, choose easy numbers. \"Best buy\" means lowest price for one unit."
},
{
 "n": 23,
 "topic": "Geometry & Spatial",
 "q": "Isosceles right triangle ABC encloses a semicircle of area $2\\pi$. The circle has its center O on hypotenuse $\\overline{AB}$ and is tangent to sides $\\overline{AC}$ and $\\overline{BC}$. What is the area of triangle ABC?",
 "options": [
  "6",
  "8",
  "$3\\pi$",
  "10",
  "$4\\pi$"
 ],
 "answer": "B",
 "solution": "Reflecting triangle ABC across hypotenuse $\\overline{AB}$ creates a square enclosing a full circle of area $4\\pi$. The radius is $r = 2$, so the side length of the square is $2r = 4$. The area of the square is 16, meaning the area of triangle ABC is $16 / 2 = 8$.",
 "idea": "Mirror it",
 "hints": [
  "Half a circle in half a square. What do you get if you mirror the picture in the long side?",
  "You get a full circle inside a full square. How does the square's side fit with the circle?",
  "Double the semicircle's area and find the radius. The square's side is the diameter."
 ],
 "image": "amc8-2005/q23.png",
 "imageWidth": 300,
 "steps": [
  "Reflect isosceles right triangle $ABC$ across its hypotenuse $\\overline{AB}$. This forms a square whose area is twice the triangle's area, enclosing a full circle of area $2 \\times 2\\pi = 4\\pi$.",
  "Use the circle area formula $\\pi r^2 = 4\\pi$ to find the radius $r$: $r^2 = 4$, so $r = 2$. Because the circle is tangent to all four sides of the square, the side length of the square equals the circle's diameter: $2r = 4$.",
  "Calculate the area of the full square ($4^2$), then divide by $2$ to find the area of triangle $ABC$."
 ],
 "remember": "If you see half a figure, complete it with a mirror."
},
{
 "n": 24,
 "topic": "Algebra & Word Problems",
 "q": "A certain calculator has only two keys $[+1]$ and $[\\times 2]$. Starting with the display \"1,\" what is the fewest number of keystrokes you would need to reach \"200\"?",
 "options": [
  "8",
  "9",
  "10",
  "11",
  "12"
 ],
 "answer": "B",
 "solution": "Working backward from 200: $200 / 2 = 100 / 2 = 50 / 2 = 25 - 1 = 24 / 2 = 12 / 2 = 6 / 2 = 3 - 1 = 2 / 2 = 1$. This sequence $[\\times 2][+1][\\times 2][\\times 2][\\times 2][+1][\\times 2][\\times 2][\\times 2]$ uses 9 keystrokes.",
 "idea": "Go backwards",
 "hints": [
  "From 1 there are many ways to go. How about starting from 200?",
  "Going backwards you can halve, or subtract 1. Halving is much faster, so do it whenever you can.",
  "200 is even, so halve it. When you get an odd number, you can only subtract 1. Count the steps to 1."
 ],
 "steps": [
  "Instead of going forward from $1$ to $200$, work backwards from $200$ to $1$ using the reverse operations: $[\\div 2]$ (when the number is even) and $[-1]$. To minimize keystrokes, always divide by $2$ whenever possible and subtract $1$ only when the number is odd.",
  "Start tracing backwards from $200$: $200 \\xrightarrow{\\div 2} 100 \\xrightarrow{\\div 2} 50 \\xrightarrow{\\div 2} 25 \\xrightarrow{-1} 24$. Continue applying the same rule (halve when even, subtract $1$ when odd) all the way down from $24$ until you reach $1$.",
  "Count the total number of backward steps (arrows) from $200$ down to $1$—that count equals the fewest forward keystrokes needed."
 ],
 "remember": "If the end is known and the start is simple, work backwards."
},
{
 "n": 25,
 "topic": "Geometry & Spatial",
 "q": "A square with side length 2 and a circle share the same center. The total area of the regions that are inside the circle and outside the square is equal to the total area of the regions that are outside the circle and inside the square. What is the radius of the circle?",
 "options": [
  "$\\frac{2}{\\sqrt{\\pi}}$",
  "$\\frac{1+\\sqrt{2}}{2}$",
  "$\\frac{3}{2}$",
  "$\\sqrt{3}$",
  "$\\sqrt{\\pi}$"
 ],
 "answer": "A",
 "solution": "Equal overlapping non-shared areas imply that the total area of the square equals the total area of the circle. The square area is $2^2 = 4$. Setting $\\pi r^2 = 4$ yields $r = \\frac{2}{\\sqrt{\\pi}}$.",
 "idea": "The shared part cancels",
 "hints": [
  "Both shapes share the middle part. What do you know about the parts that are not shared?",
  "If the extra parts are equal, compare the whole circle with the whole square.",
  "What is the area of the square? Write the circle's area with $r$ and set them equal."
 ],
 "image": "amc8-2005/q25.png",
 "imageWidth": 300,
 "steps": [
  "Let $S_{\\text{overlap}}$ be the shared area inside *both* the square and the circle. Notice that $\\text{Area(Square)} = S_{\\text{overlap}} + \\text{Area(inside square, outside circle)}$ and $\\text{Area(Circle)} = S_{\\text{overlap}} + \\text{Area(inside circle, outside square)}$.",
  "Because the two non-overlapping outer regions have equal area and both shapes share the exact same $S_{\\text{overlap}}$, the total area of the circle must equal the total area of the square. Compute the square's area ($2^2 = 4$) and set $\\pi r^2 = 4$.",
  "Solve $\\pi r^2 = 4$ for $r$ by isolating $r^2$, taking the positive square root, and simplifying the numerator."
 ],
 "remember": "Equal extras plus the same shared part means equal totals."
}
]);
