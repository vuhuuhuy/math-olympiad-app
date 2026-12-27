addPaper("amc8-2003", [
{
 "n": 1,
 "topic": "Geometry & Spatial",
 "q": "Jamie counted the number of edges of a cube, Jimmy counted the number of corners, and Judy counted the number of faces. They then added the three numbers. What was the resulting sum?",
 "options": [
  "12",
  "16",
  "20",
  "22",
  "26"
 ],
 "answer": "E",
 "solution": "A standard cube has $12$ edges, $8$ corners (vertices), and $6$ faces. Adding these three quantities together gives $12 + 8 + 6 = 26$.",
 "idea": "Count in groups",
 "hints": [
  "Hold a box in your hands. What are edges, corners and faces?",
  "Don't count edges at random. Count the top, then the bottom, then the ones standing up.",
  "How many edges on the top face? The same number is on the bottom. How many join top and bottom?"
 ],
 "image": "amc8-2003/q1.png",
 "imageWidth": 300,
 "steps": [
  "Recall the basic geometric properties of a cube: count its edges, corners (vertices), and flat faces.",
  "A cube has $12$ edges, $8$ vertices, and $6$ faces.",
  "Add the three counts together: $12 + 8 + 6$."
 ],
 "remember": "To count parts of a solid, count the top, the bottom, and what joins them."
},
{
 "n": 2,
 "topic": "Number Theory & Arithmetic",
 "q": "Which of the following numbers has the smallest prime factor?",
 "options": [
  "55",
  "57",
  "58",
  "59",
  "61"
 ],
 "answer": "C",
 "solution": "The smallest prime number is $2$, which is a factor of every even number. Among the choices, $58$ is the only even number, so its smallest prime factor is $2$. For the other options: $55 = 5 \\times 11$ (smallest prime factor is $5$), $57 = 3 \\times 19$ (smallest prime factor is $3$), $59$ is prime (smallest is $59$), and $61$ is prime (smallest is $61$). Since $2$ is the smallest prime number of all, $58$ has the smallest prime factor.",
 "idea": "Odd or even?",
 "hints": [
  "What is the smallest prime number of all?",
  "A number with factor 2 is easy to spot. Do you need to factor all five numbers?",
  "Look only at the last digits. Which number is even?"
 ],
 "steps": [
  "Recall that the smallest prime number is $2$.",
  "Any even number has $2$ as a prime factor, whereas odd numbers only have prime factors of $3$ or greater.",
  "Scan the five answer choices to find the even number—its smallest prime factor is $2$."
 ],
 "remember": "2 is the smallest prime and the only even one. Check for even numbers first."
},
{
 "n": 3,
 "topic": "Algebra & Word Problems",
 "q": "A burger at Ricky C's weighs $120$ grams, of which $30$ grams are filler. What percent of the burger is not filler?",
 "options": [
  "60%",
  "65%",
  "70%",
  "75%",
  "90%"
 ],
 "answer": "D",
 "solution": "The weight of the burger that is not filler is $120 - 30 = 90$ grams. The percentage of the burger that is not filler is $\\frac{90}{120} = \\frac{3}{4} = 75\\%$.\n(Alternatively, the filler is $\\frac{30}{120} = 25\\%$, so the non-filler is $100\\% - 25\\% = 75\\%$.)",
 "idea": "Read \"not\"",
 "hints": [
  "The question asks about the part that is **not** filler. How many grams is that?",
  "Percent = part ÷ whole. Make sure you use the right part.",
  "Write the part that is not filler over 120. Simplify the fraction before you change it to a percent."
 ],
 "steps": [
  "Find the weight of the meat that is not filler by subtracting the filler from the total: $120 - 30 = 90\\text{ grams}$.",
  "Form the fraction of non-filler weight to total weight: $\\frac{90}{120}$.",
  "Simplify $\\frac{90}{120}$ to lowest terms and convert it to a percentage."
 ],
 "remember": "Underline the word \"not\". Find the wanted part first, then divide by the whole."
},
{
 "n": 4,
 "topic": "Algebra & Word Problems",
 "q": "A group of children riding on bicycles and tricycles rode past Billy Bob's house. Billy Bob counted $7$ children and $19$ wheels. How many tricycles were there?",
 "options": [
  "2",
  "4",
  "5",
  "6",
  "7"
 ],
 "answer": "C",
 "solution": "Let $b$ be the number of bicycles and $t$ be the number of tricycles. Since each child rides one vehicle, $b + t = 7 \\implies b = 7 - t$.\nEach bicycle has $2$ wheels and each tricycle has $3$ wheels, so $2b + 3t = 19$.\nSubstitute $b = 7 - t$:\n$2(7 - t) + 3t = 19 \\implies 14 - 2t + 3t = 19 \\implies 14 + t = 19 \\implies t = 5$.\nThus, there were $5$ tricycles (and $7 - 5 = 2$ bicycles: $2(2) + 3(5) = 4 + 15 = 19$ wheels).\n(Alternatively: If all 7 vehicles were 2-wheeled bicycles, there would be $7 \\times 2 = 14$ wheels. The extra $19 - 14 = 5$ wheels must belong to $5$ tricycles.)",
 "idea": "Pretend they are all bicycles",
 "hints": [
  "What if all 7 children rode bicycles? How many wheels would there be?",
  "Compare that number with the 19 wheels that were counted. Where do the extra wheels come from?",
  "How many wheels are you missing? How many does one tricycle add?"
 ],
 "image": "amc8-2003/q4.png",
 "imageWidth": 300,
 "steps": [
  "Assume all $7$ children were riding $2$-wheeled bicycles. That would account for $7 \\times 2 = 14$ wheels.",
  "Find how many extra wheels Billy Bob counted beyond $14$: $19 - 14$.",
  "Since each tricycle adds $1$ extra wheel compared to a bicycle ($3 - 2 = 1$), the number of extra wheels directly gives the number of tricycles."
 ],
 "remember": "Pretend everything is one kind, then use the difference to find the other kind."
},
{
 "n": 5,
 "topic": "Algebra & Word Problems",
 "q": "If $20\\%$ of a number is $12$, what is $30\\%$ of the same number?",
 "options": [
  "15",
  "18",
  "20",
  "24",
  "30"
 ],
 "answer": "B",
 "solution": "If $20\\%$ of a number $N$ is $12$, then $0.20 N = 12 \\implies N = 12 / 0.20 = 60$. Then $30\\%$ of $60$ is $0.30 \\times 60 = 18$.\n(Alternatively: Since $20\\%$ is $12$, then $10\\%$ of the number is $12 / 2 = 6$. Therefore, $30\\%$ of the number is $3 \\times 6 = 18$.)",
 "idea": "Go through $10\\%$",
 "hints": [
  "You know $20\\%$. Do you need the whole number to find $30\\%$?",
  "Find $10\\%$ first. It is a handy building block.",
  "How do you get from $20\\%$ to $10\\%$? And from $10\\%$ to $30\\%$?"
 ],
 "steps": [
  "Since $20\\%$ of the number is $12$, find $10\\%$ by dividing by $2$: $10\\%$ of the number is $12 \\div 2 = 6$.",
  "$30\\%$ is three times $10\\%$.",
  "Multiply your $10\\%$ value ($6$) by $3$ to find $30\\%$ of the number."
 ],
 "remember": "$10\\%$ is a building block. From it you can make almost any percent."
},
{
 "n": 6,
 "topic": "Geometry & Spatial",
 "q": "Given the areas of the three squares in the figure, what is the area of the interior triangle?",
 "options": [
  "13",
  "30",
  "60",
  "300",
  "1800"
 ],
 "answer": "B",
 "solution": "The three squares have areas $169, 144,$ and $25$. Their side lengths are $\\sqrt{169} = 13$, $\\sqrt{144} = 12$, and $\\sqrt{25} = 5$. Since $5^2 + 12^2 = 25 + 144 = 169 = 13^2$, the interior triangle with side lengths $5, 12, 13$ is a right triangle where the legs are $5$ and $12$, and the hypotenuse is $13$. The area of the triangle is $\\frac{1}{2} \\times \\text{leg}_1 \\times \\text{leg}_2 = \\frac{1}{2} \\times 12 \\times 5 = 30$ square units.",
 "idea": "From area to side",
 "hints": [
  "You know the area of each square. What is the length of its side?",
  "Each side of the triangle is a side of one square. Test whether the triangle has a right angle.",
  "Find the three square roots. Which two sides meet at the right angle? Use only those two for the area."
 ],
 "image": "amc8-2003/q6.png",
 "imageWidth": 300,
 "steps": [
  "Find the side lengths of the three squares by taking square roots of their areas: $\\sqrt{144} = 12$, $\\sqrt{25} = 5$, and $\\sqrt{169} = 13$.",
  "Notice that $5^2 + 12^2 = 25 + 144 = 169 = 13^2$, which confirms that the interior triangle is a right triangle with legs $5$ and $12$.",
  "Apply the right triangle area formula: $\\text{Area} = \\frac{1}{2} \\times 12 \\times 5$."
 ],
 "remember": "A square's side is the root of its area. For a right triangle's area, use the two short sides."
},
{
 "n": 7,
 "topic": "Algebra & Word Problems",
 "q": "Blake and Jenny each took four $100$-point tests. Blake averaged $78$ on the four tests. Jenny scored $10$ points higher than Blake on the first test, $10$ points lower than him on the second test, and $20$ points higher on both the third and fourth tests. What is the difference between Jenny's average and Blake's average on these four tests?",
 "options": [
  "10",
  "15",
  "20",
  "25",
  "40"
 ],
 "answer": "A",
 "solution": "Calculate the net difference in total points between Jenny and Blake across the four tests:\n• Test 1: $+10$\n• Test 2: $-10$\n• Test 3: $+20$\n• Test 4: $+20$\nTotal net point difference is $10 - 10 + 20 + 20 = 40$ points.\nSince there were four tests, the difference between their averages is the total point difference divided by $4$:\n$\\frac{40}{4} = 10$ points.",
 "idea": "Work with differences only",
 "hints": [
  "Do you need to know every score? What do you really know about Jenny?",
  "Look only at how much more or less she got on each test, compared with Blake.",
  "Add her four differences, with minus for \"lower\". Then share the total over the four tests."
 ],
 "steps": [
  "Instead of calculating full scores, find the net change in Jenny's points across the $4$ tests: $(+10) + (-10) + (+20) + (+20)$.",
  "Sum the differences: $10 - 10 + 20 + 20 = 40$ more points total for Jenny.",
  "Divide the total point difference ($40$) by the number of tests ($4$) to find the average difference."
 ],
 "remember": "To compare two averages, average the differences."
},
{
 "n": 8,
 "topic": "Geometry & Spatial",
 "q": "Problems 8, 9 and 10 use the data found in the accompanying paragraph and figures.\n\n**Bake Sale:** Four friends, Art, Roger, Paul and Trisha, bake cookies, and all cookies have the same thickness. The shapes of the cookies differ, as shown. Each friend uses the same amount of dough, and Art makes exactly $12$ cookies.\n\nWho gets the fewest cookies from one batch of cookie dough?",
 "options": [
  "Art",
  "Paul",
  "Roger",
  "Trisha",
  "There is a tie for fewest."
 ],
 "answer": "A",
 "solution": "Since all cookies have the same thickness and everyone uses the same amount of dough, the person whose cookies have the largest area per cookie will make the fewest cookies. We calculate the area of each person's cookie:\n• Art (trapezoid): $\\frac{3 + 5}{2} \\times 3 = 4 \\times 3 = 12\\text{ in}^2$\n• Roger (rectangle): $4 \\times 2 = 8\\text{ in}^2$\n• Paul (parallelogram): $3 \\times 2 = 6\\text{ in}^2$\n• Trisha (triangle): $\\frac{1}{2} \\times 3 \\times 4 = 6\\text{ in}^2$\nSince Art's cookies have the largest area ($12\\text{ in}^2$), each of his cookies uses the most dough, so he gets the fewest cookies ($12$ cookies, compared to $18$ for Roger and $24$ for Paul and Trisha).",
 "idea": "Bigger cookies, fewer cookies",
 "hints": [
  "Everyone has the same dough. If your cookies are big, do you get more or fewer?",
  "Same thickness means you only need to compare the areas of the shapes.",
  "Find the area of each cookie: trapezoid, rectangle, parallelogram, triangle. Which one is biggest?"
 ],
 "image": "amc8-2003/q8.png",
 "imageWidth": 600,
 "steps": [
  "Since each friend uses the same volume of dough with equal thickness, the person with the largest cookie area makes the fewest cookies.",
  "Calculate the area of each shape: Art's trapezoid $= \\frac{3+5}{2} \\times 3$; Roger's rectangle $= 4 \\times 2$; Paul's parallelogram $= 3 \\times 2$; Trisha's triangle $= \\frac{1}{2} \\times 3 \\times 4$.",
  "Compare the four areas to identify which friend has the largest cookie area, and therefore makes the fewest cookies."
 ],
 "remember": "With a fixed total, bigger pieces mean fewer pieces."
},
{
 "n": 9,
 "topic": "Algebra & Word Problems",
 "q": "Art's cookies sell for $60¢$ each. To earn the same amount from a single batch, how much should one of Roger's cookies cost?",
 "options": [
  "18¢",
  "25¢",
  "40¢",
  "75¢",
  "90¢"
 ],
 "answer": "C",
 "solution": "Art makes $12$ cookies of area $12\\text{ in}^2$ each, so a batch of dough covers $12 \\times 12 = 144\\text{ in}^2$. Selling all $12$ cookies at $60¢$ each brings in $12 \\times \\$0.60 = \\$7.20$.\nRoger's cookies have an area of $8\\text{ in}^2$ each, so he makes $144 / 8 = 18$ cookies.\nTo earn $\\$7.20$ from $18$ cookies, Roger should charge $\\$7.20 / 18 = \\$0.40 = 40¢$ per cookie.",
 "idea": "Compare the sizes",
 "hints": [
  "Same dough and same money for a batch. So what should the price of a cookie depend on?",
  "A cookie with more dough should cost more, in the same proportion.",
  "Find the areas of Art's and Roger's cookies. What fraction of Art's cookie is Roger's? Take that fraction of 60¢."
 ],
 "context": "Four friends, Art, Roger, Paul and Trisha, bake cookies of the same thickness in the shapes shown. Each friend uses the same amount of dough, and Art makes exactly $12$ cookies.",
 "image": "amc8-2003/q9.png",
 "imageWidth": 600,
 "steps": [
  "Find Art's total revenue from one batch: $12\\text{ cookies} \\times 60\\text{¢} = 720\\text{¢} = \\$7.20$.",
  "Determine how many cookies Roger makes: each of Roger's cookies has area $8\\text{ in}^2$, and the total batch area is $144\\text{ in}^2$, so Roger makes $144 \\div 8 = 18$ cookies.",
  "Divide the target revenue ($720\\text{¢}$) by Roger's cookie count ($18$) to find his price per cookie."
 ],
 "remember": "If two totals are equal, compare one piece with one piece."
},
{
 "n": 10,
 "topic": "Geometry & Spatial",
 "q": "How many cookies will be in one batch of Trisha's cookies?",
 "options": [
  "10",
  "12",
  "16",
  "18",
  "24"
 ],
 "answer": "E",
 "solution": "The total area of a dough batch is $144\\text{ in}^2$ (since Art makes $12$ cookies of area $12\\text{ in}^2$ each). Trisha's triangular cookies each have an area of $\\frac{1}{2} \\times 3 \\times 4 = 6\\text{ in}^2$. The number of cookies in Trisha's batch is $144 / 6 = 24$.\n(Alternatively: Since Trisha's cookie area is $6\\text{ in}^2$, which is exactly half of Art's cookie area of $12\\text{ in}^2$, Trisha makes twice as many cookies as Art: $2 \\times 12 = 24$.)",
 "idea": "Find the whole batch",
 "hints": [
  "How much dough does Art use for all 12 of his cookies?",
  "Everyone has that same amount. Divide it by the size of one of Trisha's cookies.",
  "Find Art's cookie area, then the whole batch. What is the area of Trisha's triangle?"
 ],
 "context": "Four friends, Art, Roger, Paul and Trisha, bake cookies of the same thickness in the shapes shown. Each friend uses the same amount of dough, and Art makes exactly $12$ cookies.",
 "image": "amc8-2003/q10.png",
 "imageWidth": 600,
 "steps": [
  "Recall that each batch contains $144\\text{ square inches}$ of dough (Art makes $12$ cookies of area $12\\text{ in}^2$).",
  "Trisha's triangular cookie has an area of $\\frac{1}{2} \\times 3 \\times 4 = 6\\text{ in}^2$.",
  "Divide the total batch area ($144\\text{ in}^2$) by Trisha's cookie area ($6\\text{ in}^2$) to find how many cookies she makes."
 ],
 "remember": "Find the total first, then divide by the new piece."
},
{
 "n": 11,
 "topic": "Algebra & Word Problems",
 "q": "Business is a little slow at Lou's Fine Shoes, so Lou decides to have a sale. On Friday, Lou increases all of Thursday's prices by $10\\%$. Over the weekend, Lou advertises the sale: \"Ten percent off the listed price. Sale starts Monday.\" How much does a pair of shoes cost on Monday that cost \\$40 on Thursday?",
 "options": [
  "\\$36",
  "\\$39.60",
  "\\$40",
  "\\$40.40",
  "\\$44"
 ],
 "answer": "B",
 "solution": "On Friday, the $\\$40$ price goes up by $10\\%$: $40 + 4 = \\$44$.\nOn Monday, the price goes down by $10\\%$ of $\\$44$: $44 - 4.40 = \\$39.60$.\n(Using multipliers: $40 \\times 1.10 \\times 0.90 = 40 \\times 0.99 = \\$39.60$.)",
 "idea": "Each percent has its own start",
 "hints": [
  "Up $10\\%$, then down $10\\%$. Are you sure it goes back to \\$40?",
  "The first $10\\%$ is taken from the old price, the second from the new price.",
  "Find Friday's price. Then take $10\\%$ of that new price and subtract it."
 ],
 "steps": [
  "Compute Friday's increased price: a $10\\%$ increase on \\$40 adds \\$4, giving \\$44.",
  "Calculate the $10\\%$ discount applied to the new \\$44 price: $10\\%$ of $44$ is \\$4.40.",
  "Subtract the \\$4.40 discount from \\$44.00 to find the Monday price."
 ],
 "remember": "A percent is always \"of\" something. After a change, the \"of\" is different."
},
{
 "n": 12,
 "topic": "Counting & Probability",
 "q": "When a fair six-sided die is tossed on a table top, the bottom face cannot be seen. What is the probability that the product of the numbers on the five faces that can be seen is divisible by $6$?",
 "options": [
  "$\\dfrac{1}{3}$",
  "$\\dfrac{1}{2}$",
  "$\\dfrac{2}{3}$",
  "$\\dfrac{5}{6}$",
  "1"
 ],
 "answer": "E",
 "solution": "A standard die has faces numbered $1, 2, 3, 4, 5, 6$. Exactly one face is hidden on the bottom. For the product of the five visible faces to be divisible by $6$, the product must be a multiple of both $2$ and $3$:\n• If the hidden face is NOT $6$, then $6$ is among the visible faces, so the product is automatically a multiple of $6$.\n• If the hidden face IS $6$, then the visible faces are $1, 2, 3, 4,$ and $5$. Their product is $1 \\times 2 \\times 3 \\times 4 \\times 5 = 120$. Since $120$ is divisible by $6$ ($120 / 6 = 20$), the product is still a multiple of $6$!\nIn all $6$ possible cases, the product of the visible faces is divisible by $6$. Therefore, the probability is $1$.",
 "idea": "Check both cases",
 "hints": [
  "When can a product be divided by 6? Which factors must it have?",
  "The hidden number is either 6 or not 6. Look at these two cases.",
  "If the 6 is hidden, which numbers do you see? Is there still a 2 and a 3 among them?"
 ],
 "steps": [
  "A product is divisible by $6$ if it has prime factors $2$ and $3$, or contains the number $6$.",
  "Case 1: If the hidden bottom face is $1, 2, 3, 4,$ or $5$, then $6$ is visible, making the product automatically divisible by $6$.",
  "Case 2: If the hidden face is $6$, the visible faces are $1, 2, 3, 4, 5$. Check whether their product is also divisible by $6$, and determine the probability when an event happens in every possible case."
 ],
 "remember": "Divisible by 6 means there is a factor 2 and a factor 3. You don't need a 6 itself."
},
{
 "n": 13,
 "topic": "Geometry & Spatial",
 "q": "Fourteen white cubes are put together to form the figure on the right. The complete surface of the figure, including the bottom, is painted red. The figure is then separated into individual cubes. How many of the individual cubes have exactly four red faces?",
 "options": [
  "4",
  "6",
  "8",
  "10",
  "12"
 ],
 "answer": "B",
 "solution": "Each cube has $6$ faces. A cube has exactly $4$ painted red faces if and only if exactly $6 - 4 = 2$ of its faces are glued to neighboring cubes.\nLet's analyze the structure of $14$ cubes:\n• Top layer ($4$ towers): Each of the $4$ top cubes is glued to only $1$ cube below it. So each top cube has $6 - 1 = 5$ red faces.\n• Bottom layer ($3 \\times 3$ grid with $1$ center cube missing = 8 outer cubes, plus 2 cubes in the second layer? Let's check the figure):\nThe bottom base is $3 \\times 3$ (9 cubes) or $10$ cubes in the lower layers: $14$ total cubes.\n- The $4$ top corner cubes each touch only $1$ other cube $\\implies 5$ red faces.\n- The $4$ bottom corner cubes each touch $3$ other cubes (2 adjacent sides and 1 on top) $\\implies 6 - 3 = 3$ red faces.\n- The remaining cubes each touch exactly $2$ other cubes $\\implies 6 - 2 = 4$ red faces.\nCounting the remaining cubes: $14 - (4 + 4) = 6$ cubes have exactly four red faces.",
 "idea": "Count the glued faces",
 "hints": [
  "A cube has 6 faces. If 4 are red, how many are not red?",
  "A face stays white only where it touches another cube. So count the neighbours of each cube.",
  "You are looking for cubes that touch exactly two others. Go through them: corners of the figure, middle cubes, top cubes."
 ],
 "image": "amc8-2003/q13.png",
 "imageWidth": 300,
 "steps": [
  "A cube has $6$ total faces. For an individual cube to have exactly $4$ painted red faces, exactly $6 - 4 = 2$ of its faces must be glued to other cubes.",
  "The $4$ highest cubes on top only touch $1$ cube underneath (so they have $5$ red faces). The $4$ bottom corner cubes each touch $3$ neighboring cubes (so they have $3$ red faces).",
  "Subtract these non-qualifying cubes ($4$ top and $4$ bottom corners) from the total of $14$ cubes."
 ],
 "remember": "Painted faces = 6 − touching faces. Count the neighbours."
},
{
 "n": 14,
 "topic": "Logic & Patterns",
 "q": "In this addition problem, each letter stands for a different digit.\n\nIf $T = 7$ and the letter $O$ represents an even number, what is the only possible value for $W$?",
 "options": [
  "0",
  "1",
  "2",
  "3",
  "4"
 ],
 "answer": "D",
 "solution": "Substitute $T = 7$:\n$$\\begin{array}{rccc} & 7 & W & O \\\\ + & 7 & W & O \\\\ \\hline F & O & U & R \\end{array}$$\nIn the thousands place, $7 + 7 = 14$ or $7 + 7 + 1 = 15$. This means $F = 1$ and $O$ is either $4$ or $5$.\nWe are given that $O$ is an even number, so $O = 4$ (and there was no carry from the hundreds column, which means $W + W < 10 \\implies W < 5$).\nSince $O = 4$, $O + O = 4 + 4 = 8$, so $R = 8$ with no carry into the tens column.\nNow look at the tens column: $W + W = U$. Since each letter represents a distinct digit:\n• Digits used so far: $T = 7$, $F = 1$, $O = 4$, $R = 8$.\n• Available digits for $W$: $\\{0, 2, 3\\}$ (since $W < 5$ and $W \\ne 1, 4$).\n- If $W = 0$, then $U = 0$, but letters must be different ($W \\ne U$).\n- If $W = 2$, then $U = 2 \\times 2 = 4$, but $O = 4$, so $U \\ne O$.\n- If $W = 3$, then $U = 2 \\times 3 = 6$. All digits are distinct: $T=7, W=3, O=4, F=1, U=6, R=8$.\nThus, the only possible value for $W$ is $3$.",
 "idea": "Look for the forced digits",
 "hints": [
  "T is 7. What can $7 + 7$ give at the front? So what must F be?",
  "Work from the letters you know. O is even, and that decides between two possibilities.",
  "Now find R from $O + O$. For W: it may not give a carry, and its double must be a new digit. Try the small digits."
 ],
 "image": "amc8-2003/q14.png",
 "imageWidth": 300,
 "steps": [
  "Since $T = 7$, the sum of the leading digits $7 + 7$ produces $14$ (or $15$ with a carry). So $F = 1$ and $O$ must be $4$ or $5$. Because $O$ is even, $O = 4$.",
  "Since $O = 4$, $O + O = 4 + 4 = 8 \\implies R = 8$. Also, there was no carry from the hundreds column to the thousands, so $2W < 10 \\implies W < 5$.",
  "Test the remaining unused digits for $W$ from $\\{0, 1, 2, 3\\}$ (remembering all letters represent distinct digits and $U = 2W$) to find the only valid value of $W$."
 ],
 "remember": "In letter sums, begin where only one digit is possible, and keep a list of used digits."
},
{
 "n": 15,
 "topic": "Geometry & Spatial",
 "q": "A figure is constructed from unit cubes. Each cube shares at least one face with another cube. What is the minimum number of cubes needed to build a figure with the front and side views shown?",
 "options": [
  "3",
  "4",
  "5",
  "6",
  "7"
 ],
 "answer": "B",
 "solution": "From the front view, the shape has two columns: the left column has height $2$ and the right column has height $1$.\nFrom the side view, the shape has two columns: the left column has height $1$ and the right column has height $2$.\nCan this be built with $3$ cubes? The front view requires at least $2 + 1 = 3$ squares, and the side view requires at least $1 + 2 = 3$ squares. However, the cube at height $2$ must be in the front-left and side-right. If we place a column of $2$ cubes at $(x=1, y=2)$, its front view shows height $2$ on the left, and its side view shows height $2$ on the right. But to satisfy the remaining width-1 requirements while sharing faces, at least $2$ more cubes are required on the base level.\nSpecifically, placing a column of $2$ cubes at $(1, 2)$, $1$ cube at $(1, 1)$, and $1$ cube at $(2, 1)$ gives a connected solid of $4$ cubes whose front view has heights $(2, 1)$ and side view has heights $(1, 2)$. No connected 3-cube solid can produce both views. Thus, the minimum number of cubes is $4$.",
 "idea": "Build it in your head",
 "hints": [
  "One cube can be seen from the front **and** from the side. How can that save cubes?",
  "Build the front view with as few cubes as you can. Then add only what the side view still needs.",
  "Try with 3 cubes. Do both views work, and does every cube share a face with another? If not, add one."
 ],
 "image": "amc8-2003/q15.png",
 "imageWidth": 300,
 "steps": [
  "Both the front view and side view show a maximum height of $2$ cubes, so start with a $2$-cube vertical stack.",
  "To match the width of both views, additional cubes must be placed adjacent to the bottom of the stack so the structure remains face-connected.",
  "Test whether $3$ cubes can satisfy both views while staying face-connected; if not, check the next integer up."
 ],
 "remember": "For the fewest cubes, let one cube do two jobs. Then check every rule."
},
{
 "n": 16,
 "topic": "Algebra & Word Problems",
 "q": "Ali, Bonnie, Carlo and Dianna are going to drive together to a nearby theme park. The car they are using has four seats: one driver's seat, one front passenger seat and two back seats. Bonnie and Carlo are the only two who can drive the car. How many possible seating arrangements are there?",
 "options": [
  "2",
  "4",
  "6",
  "12",
  "24"
 ],
 "answer": "D",
 "solution": "We fill the seats step by step:\n1. **Driver's seat:** Only Bonnie or Carlo can drive, giving $2$ choices.\n2. **Front passenger seat:** Any of the remaining $3$ people can sit here: $3$ choices.\n3. **Back left seat:** Any of the remaining $2$ people can sit here: $2$ choices.\n4. **Back right seat:** The last person sits here: $1$ choice.\nThe total number of seating arrangements is $2 \\times 3 \\times 2 \\times 1 = 12$.",
 "idea": "Fill the special seat first",
 "hints": [
  "Which seat has a rule?",
  "Choose for the special seat first. After that the others can sit anywhere.",
  "How many people can drive? With the driver seated, how many choices are there for the next seat, and the next, and the last?"
 ],
 "steps": [
  "Start with the restricted position: the driver's seat. Since only Bonnie or Carlo can drive, there are $2$ choices for the driver.",
  "Once the driver is seated, the other three people can fill the remaining three distinct seats in any order ($3!$ ways).",
  "Multiply the $2$ driver choices by $3!$ to find the total number of seating arrangements."
 ],
 "remember": "Fill the place with a rule first, then multiply the choices."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "The six children listed below are from two families of three siblings each. Each child has blue or brown eyes and black or blond hair. Children from the same family have at least one of these characteristics in common. Which two children are Jim's siblings?\n\n| Child | Eye Color | Hair Color |\n|---|---|---|\n| Benjamin | Blue | Black |\n| Jim | Brown | Blond |\n| Nadeen | Brown | Black |\n| Austin | Blue | Blond |\n| Tevyn | Blue | Black |\n| Sue | Blue | Blond |",
 "options": [
  "Nadeen and Austin",
  "Benjamin and Sue",
  "Benjamin and Austin",
  "Nadeen and Tevyn",
  "Austin and Sue"
 ],
 "answer": "E",
 "solution": "Jim has Brown eyes and Blond hair. Any sibling of Jim must share at least one characteristic with him (either Brown eyes or Blond hair).\n• Benjamin and Tevyn have Blue eyes and Black hair. They share NEITHER eye color nor hair color with Jim! Therefore, neither Benjamin nor Tevyn can be Jim's sibling.\nSince there are only $5$ other children and $2$ of them (Benjamin and Tevyn) cannot be Jim's siblings, the remaining three children are Nadeen, Austin, and Sue.\n• Could Nadeen be in Jim's family with Austin and Sue? Nadeen has Brown eyes and Black hair, while Austin and Sue both have Blue eyes and Blond hair. Nadeen shares NEITHER eye color nor hair color with Austin or Sue! So Nadeen cannot be in the same family as Austin and Sue.\nTherefore, the two families must be:\n- Family 1: Benjamin, Nadeen, Tevyn (all share Black hair)\n- Family 2: Jim, Austin, Sue (all share Blond hair)\nThus, Jim's siblings are Austin and Sue.",
 "idea": "Cross out who can't match",
 "hints": [
  "What are Jim's eye and hair colours? Who shares nothing with him?",
  "Cross out the children who have neither of his colours. Then test the ones who are left.",
  "Brothers and sisters must match each other too, not only Jim. Which two of those left also share something?"
 ],
 "steps": [
  "Jim has Brown eyes and Blond hair. Any sibling of Jim must have either Brown eyes or Blond hair. Benjamin and Tevyn have Blue eyes and Black hair, so neither can be Jim's sibling.",
  "This leaves Nadeen, Austin, and Sue as the only candidates for Jim's family. Compare Nadeen's traits (Brown eyes, Black hair) against Austin and Sue's traits (Blue eyes, Blond hair).",
  "Split the $6$ children into two families of $3$ so that everyone in the same family shares at least one trait, then identify Jim's two siblings."
 ],
 "remember": "In logic tables, cross out the impossible first. Then check that all the pairs work."
},
{
 "n": 18,
 "topic": "Geometry & Spatial",
 "q": "Each of the twenty dots on the graph below represents one of Sarah's classmates. Classmates who are friends are connected with a line segment. For her birthday party, Sarah is inviting only the following: all of her friends and all of those classmates who are friends with at least one of her friends. How many classmates will not be invited to Sarah's party?",
 "options": [
  "1",
  "4",
  "5",
  "6",
  "7"
 ],
 "answer": "D",
 "solution": "Sarah invites everyone who is at distance $1$ (direct friends) or distance $2$ (friends of friends) from her on the graph.\nLooking at the graph, classmates who are NOT invited are those at distance $\\ge 3$ from Sarah or completely disconnected:\n• The isolated dot with no edges: $1$ student.\n• The triangle of three vertices in the upper left: one vertex is connected to someone who is at distance 2, but the other vertices are at distance $\\ge 3$: tracing carefully, $3$ students in that separate component.\n• In the bottom loops: $2$ dots at the bottom are $3$ or more steps away from Sarah.\nCounting all vertices that are not connected to Sarah directly or via a single intermediary gives exactly $6$ uninvited classmates.",
 "idea": "Colour the dots in rounds",
 "hints": [
  "Who gets invited first? And who comes next?",
  "Round 1: mark dots joined to Sarah. Round 2: mark dots joined to a dot from round 1.",
  "After round 2, stop. Count the dots without a mark. Don't miss a dot that has no lines at all."
 ],
 "image": "amc8-2003/q18.png",
 "imageWidth": 300,
 "steps": [
  "Mark all dots with direct connections to Sarah (Distance 1: Sarah's direct friends).",
  "Mark all dots connected to any of the Distance 1 friends (Distance 2: friends of friends). These students are also invited.",
  "Count all remaining unmarked dots (including any isolated dot and those $3$ or more edges away from Sarah) to find how many classmates are not invited."
 ],
 "remember": "For \"friends of friends\", mark step by step and count what is left."
},
{
 "n": 19,
 "topic": "Number Theory & Arithmetic",
 "q": "How many integers between $1000$ and $2000$ have all three of the numbers $15, 20$ and $25$ as factors?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "5"
 ],
 "answer": "C",
 "solution": "A number has $15, 20,$ and $25$ as factors if and only if it is a multiple of their least common multiple (LCM). Find the prime factorizations:\n• $15 = 3 \\times 5$\n• $20 = 2^2 \\times 5$\n• $25 = 5^2$\n$\\text{LCM}(15, 20, 25) = 2^2 \\times 3 \\times 5^2 = 4 \\times 3 \\times 25 = 300$.\nWe need the multiples of $300$ strictly between $1000$ and $2000$:\n• $300 \\times 4 = 1200$\n• $300 \\times 5 = 1500$\n• $300 \\times 6 = 1800$\n• ($300 \\times 7 = 2100 > 2000$).\nThere are exactly $3$ such integers ($1200, 1500, 1800$).",
 "idea": "One number for all three",
 "hints": [
  "If 15, 20 and 25 all divide a number, what else must divide it?",
  "Find the smallest number that all three divide. Every other one is a multiple of it.",
  "Break 15, 20 and 25 into primes and build the smallest common multiple. Then list its multiples between 1000 and 2000."
 ],
 "steps": [
  "Find the prime factorization of each number: $15 = 3 \\times 5$, $20 = 2^2 \\times 5$, and $25 = 5^2$.",
  "Compute their LCM: $\\text{LCM} = 2^2 \\times 3 \\times 5^2 = 4 \\times 3 \\times 25 = 300$.",
  "List all multiples of $300$ that lie strictly between $1000$ and $2000$, and count how many there are."
 ],
 "remember": "\"Divisible by all of them\" means divisible by their least common multiple."
},
{
 "n": 20,
 "topic": "Geometry & Spatial",
 "q": "What is the measure of the acute angle formed by the hands of a clock at 4:20 a.m.?",
 "options": [
  "$0^\\circ$",
  "$5^\\circ$",
  "$8^\\circ$",
  "$10^\\circ$",
  "$12^\\circ$"
 ],
 "answer": "D",
 "solution": "At 4:20, the minute hand points directly at the $4$ (which is $20 \\times 6^\\circ = 120^\\circ$ from the $12$).\nThe hour hand starts at the $4$ at 4:00 and moves toward the $5$ as minutes pass.\nIn $60$ minutes, the hour hand moves across one $5$-minute segment ($30^\\circ$). In $20$ minutes, the hour hand moves:\n$\\frac{20}{60} \\times 30^\\circ = \\frac{1}{3} \\times 30^\\circ = 10^\\circ$.\nSince the minute hand is exactly on the $4$, the angle between the hour hand and minute hand is simply the $10^\\circ$ that the hour hand has moved past the $4$.",
 "idea": "Both hands move",
 "hints": [
  "Where is the minute hand at 20 past? Is the hour hand still exactly on 4?",
  "The hour hand creeps from one number to the next in 60 minutes. How far does it get in 20?",
  "The angle between two numbers on the clock is $360^\\circ \\div 12$. What part of that has the hour hand moved?"
 ],
 "image": "amc8-2003/q20.png",
 "imageWidth": 300,
 "steps": [
  "At 4:20, the minute hand points precisely at the number $4$ on the clock face.",
  "At 4:00, the hour hand was also pointing at $4$. In the $20$ minutes that elapsed, the hour hand moved a fraction of the way toward the $5$.",
  "The hour hand travels $30^\\circ$ every $60$ minutes ($0.5^\\circ$ per minute). Multiply $20$ minutes by $0.5^\\circ$ per minute to find the angle."
 ],
 "remember": "The hour hand moves too: $30^\\circ$ in one hour, $1^\\circ$ every two minutes."
},
{
 "n": 21,
 "topic": "Geometry & Spatial",
 "q": "The area of trapezoid $ABCD$ is $164\\text{ cm}^2$. The altitude is $8\\text{ cm}$, $AB$ is $10\\text{ cm}$, and $CD$ is $17\\text{ cm}$. What is $BC$, in centimeters?",
 "options": [
  "9",
  "10",
  "12",
  "15",
  "20"
 ],
 "answer": "B",
 "solution": "Drop perpendicular altitudes from $B$ and $C$ to the lower base $\\overline{AD}$, meeting $\\overline{AD}$ at $E$ and $F$ respectively. Then $BE = CF = 8\\text{ cm}$ and $EF = BC$.\nIn right $\\triangle ABE$, the hypotenuse is $AB = 10$ and leg $BE = 8$, so by the Pythagorean Theorem: $AE = \\sqrt{10^2 - 8^2} = \\sqrt{100 - 64} = 6\\text{ cm}$.\nIn right $\\triangle CDF$, the hypotenuse is $CD = 17$ and leg $CF = 8$, so: $FD = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15\\text{ cm}$.\nLet $BC = x$, then $EF = x$, and the bottom base is $AD = AE + EF + FD = 6 + x + 15 = x + 21$.\nThe area of the trapezoid is given by:\n$\\text{Area} = \\frac{BC + AD}{2} \\times h = \\frac{x + (x + 21)}{2} \\times 8 = 4(2x + 21)$.\nWe are given that the area is $164$:\n$4(2x + 21) = 164 \\implies 2x + 21 = 41 \\implies 2x = 20 \\implies x = 10\\text{ cm}$.\nTherefore, $BC = 10\\text{ cm}$.",
 "idea": "Drop the heights",
 "hints": [
  "Draw the two heights from B and C. Which shapes do you get?",
  "There are two right triangles and a rectangle. Each triangle has height 8 and a known slanted side.",
  "Find the short bottom side of each triangle with Pythagoras. Then use the area to find the rectangle's width."
 ],
 "image": "amc8-2003/q21.png",
 "imageWidth": 600,
 "steps": [
  "Drop altitudes of length $8$ from $B$ and $C$ to base $AD$. Use the Pythagorean Theorem to find the two outer base segments: $AE = \\sqrt{10^2 - 8^2} = 6$ and $FD = \\sqrt{17^2 - 8^2} = 15$.",
  "Let the upper base $BC = x$. Then the lower base is $AD = 6 + x + 15 = x + 21$.",
  "Set up the trapezoid area formula: $\\frac{x + (x + 21)}{2} \\times 8 = 164$. Solve for $x$."
 ],
 "remember": "Cut a trapezoid into a rectangle and two right triangles."
},
{
 "n": 22,
 "topic": "Geometry & Spatial",
 "q": "The following figures are composed of squares and circles. Which figure has a shaded region with largest area?",
 "options": [
  "A only",
  "B only",
  "C only",
  "both A and B",
  "all are equal"
 ],
 "answer": "C",
 "solution": "All three figures have an overall width of $2\\text{ cm}$:\n• **Figure A:** A square of side $2\\text{ cm}$ (area $4$) with an inscribed circle of diameter $2\\text{ cm}$ (radius $1$, area $\\pi(1^2) = \\pi$). The shaded region is outside the circle: $\\text{Area}(A) = 4 - \\pi \\approx 4 - 3.1416 = 0.8584\\text{ cm}^2$.\n• **Figure B:** A square of side $2\\text{ cm}$ (area $4$) with four circles of diameter $1\\text{ cm}$ (radius $1/2$). The combined area of the four circles is $4 \\times \\pi(1/2)^2 = \\pi$. The shaded area outside the circles is $\\text{Area}(B) = 4 - \\pi \\approx 0.8584\\text{ cm}^2$. So $\\text{Area}(A) = \\text{Area}(B)$.\n• **Figure C:** A circle of diameter $2\\text{ cm}$ (radius $1$, area $\\pi(1^2) = \\pi$) with an inscribed square. The diagonal of the square is the diameter of the circle ($d = 2$). The area of a square with diagonal $d$ is $\\frac{1}{2} d^2 = \\frac{1}{2}(2^2) = 2\\text{ cm}^2$. The shaded region outside the square is $\\text{Area}(C) = \\pi - 2 \\approx 3.1416 - 2 = 1.1416\\text{ cm}^2$.\nComparing the shaded areas: $1.1416 > 0.8584$. Therefore, Figure C has the largest shaded area.",
 "idea": "Write each area",
 "hints": [
  "In every figure, what is shaded: square minus circle, or circle minus square?",
  "Find each area and keep $\\pi$ until the end. Then use $\\pi \\approx 3.14$.",
  "A: square minus one circle. B: square minus four small circles. C: circle minus a square whose diagonal you know."
 ],
 "image": "amc8-2003/q22.png",
 "imageWidth": 600,
 "steps": [
  "Calculate the shaded area in Figure A: Square area minus circle area $= 2^2 - \\pi(1^2) = 4 - \\pi \\approx 0.86$.",
  "Calculate Figure B: each of the 4 circles has radius $\\frac{1}{2}$, so four circles have area $4 \\times \\pi(\\frac{1}{2})^2 = \\pi$. Shaded area $= 4 - \\pi \\approx 0.86$ (equal to Figure A).",
  "Calculate Figure C: Circle area minus inscribed square area. The square has diagonal $2$, so its area is $\\frac{1}{2}(2^2) = 2$. Shaded area $= \\pi - 2 \\approx 3.14 - 2 = 1.14$. Compare $1.14$ to $0.86$."
 ],
 "remember": "Keep $\\pi$ in the answer and compare at the end. Four small circles can equal one big one."
},
{
 "n": 23,
 "topic": "Logic & Patterns",
 "q": "In the pattern below, the cat moves clockwise through the four squares and the mouse moves counterclockwise through the eight exterior segments of the four squares. If the pattern is continued, where would the cat and mouse be after the $247^{\\text{th}}$ move?",
 "options": [
  "Figure A",
  "Figure B",
  "Figure C",
  "Figure D",
  "Figure E"
 ],
 "answer": "A",
 "solution": "• **Cat's position:** The cat moves through $4$ squares in a cycle of length $4$ (top-left $\\to$ top-right $\\to$ bottom-right $\\to$ bottom-left). Find the remainder when $247$ is divided by $4$:\n$247 = 4 \\times 61 + 3$.\nSince the remainder is $3$, after $247$ moves the cat is $3$ steps clockwise from the initial position (top-left). Step 1 is top-right, Step 2 is bottom-right... let's trace from move 1 in the diagram: Move 1 has cat in top-left, Move 2 in top-right, Move 3 in bottom-right. Thus, position after 247 moves corresponds to move 3: the cat is in the bottom-right square.\n• **Mouse's position:** The mouse moves along $8$ exterior edge segments in a cycle of length $8$. Find the remainder when $247$ is divided by $8$:\n$247 = 8 \\times 30 + 7$.\nThe mouse is at the position of move 7. Tracing the mouse: Move 1 is at the bottom of the bottom-left square, Move 2 is at the right of the bottom-right square, Move 3 is at the right of the top-right square... following the counterclockwise cycle, after 7 steps the mouse is on the left edge of the bottom-left square.\nLooking at the options, Figure A shows the cat in the bottom-right square and the mouse on the left outer edge of the bottom-left square.",
 "idea": "Two separate cycles",
 "hints": [
  "The cat and the mouse repeat after different numbers of moves. How many for each?",
  "Look at them one at a time. Full rounds change nothing, only the leftover moves matter.",
  "Divide 247 by the cat's cycle and look at the remainder. Do the same for the mouse. Then find those places in the first pictures."
 ],
 "image": "amc8-2003/q23.png",
 "imageWidth": 900,
 "steps": [
  "The cat visits $4$ squares in a repeating cycle of $4$. Compute $247 \\pmod 4$: $247 = 4 \\times 61 + 3$, so the cat is in the $3^{\\text{rd}}$ position (bottom-right quadrant).",
  "The mouse travels along $8$ exterior segments in a repeating cycle of $8$. Compute $247 \\pmod 8$: $247 = 8 \\times 30 + 7$, so the mouse is in position $7$ of its cycle.",
  "Position $7$ counterclockwise places the mouse on the left edge of the lower-left square. Find the option with this exact cat and mouse arrangement."
 ],
 "remember": "For repeating patterns, divide by the length of the cycle and use the remainder."
},
{
 "n": 24,
 "topic": "Geometry & Spatial",
 "q": "A ship travels from point $A$ to point $B$ along a semicircular path, centered at Island $X$. Then it travels along a straight path from $B$ to $C$. Which of these graphs best shows the ship's distance from Island $X$ as it moves along its course?",
 "options": [
  "Graph A",
  "Graph B",
  "Graph C",
  "Graph D",
  "Graph E"
 ],
 "answer": "B",
 "solution": "• **From $A$ to $B$:** The ship moves along a circular arc centered at $X$. Since all points on a circle are equidistant from the center, the distance from $X$ is constant (a horizontal line on the graph).\n• **From $B$ to $C$:** The ship moves along a straight line segment. Line $BC$ passes closest to $X$ at the point $D$ where the perpendicular from $X$ meets $BC$. As the ship moves from $B$ toward $D$, its distance to $X$ decreases to a minimum. Then, as it continues from $D$ to $C$, its distance to $X$ increases again.\nGraph B is the only graph that shows an initial flat horizontal segment followed by a curve that decreases to a minimum and then increases.",
 "idea": "Tell the story of the distance",
 "hints": [
  "On a circle around X, does the distance to X change?",
  "Split the trip: the curved part, then the straight part.",
  "On the straight part, does the ship first come nearer to X or go further away? What happens after the nearest point?"
 ],
 "image": "amc8-2003/q24.png",
 "imageWidth": 900,
 "steps": [
  "For the path from $A$ to $B$, the ship travels along a semicircle centered at $X$. Every point on a circle is at a fixed radius $R$ from the center, so the graph must begin with a horizontal line.",
  "On the straight path from $B$ to $C$, the distance to $X$ first decreases as the ship approaches the closest point of approach (the perpendicular foot $D$), and then increases as it moves away toward $C$.",
  "Look for the graph that starts flat and horizontal, then dips downward to a minimum before rising again."
 ],
 "remember": "Along a circle the distance to the centre is constant. Along a straight line it can shrink, then grow."
},
{
 "n": 25,
 "topic": "Geometry & Spatial",
 "q": "In the figure, the area of square $WXYZ$ is $25\\text{ cm}^2$. The four smaller squares have sides $1\\text{ cm}$ long, either parallel to or coinciding with the sides of the large square. In $\\triangle ABC$, $AB = AC$, and when $\\triangle ABC$ is folded over side $\\overline{BC}$, point $A$ coincides with $O$, the center of square $WXYZ$. What is the area of $\\triangle ABC$, in square centimeters?",
 "options": [
  "$\\dfrac{15}{4}$",
  "$\\dfrac{21}{4}$",
  "$\\dfrac{27}{4}$",
  "$\\dfrac{21}{2}$",
  "$\\dfrac{27}{2}$"
 ],
 "answer": "C",
 "solution": "The square $WXYZ$ has area $25$, so its side length is $\\sqrt{25} = 5\\text{ cm}$.\nLet the left edge of square $WXYZ$ lie on the line $x = 0$. The center $O$ is at $(2.5, 0)$.\nThe four small squares each have side length $1\\text{ cm}$. Looking at the left side, two small squares of side $1$ are attached to the left edge of $WXYZ$. Segment $\\overline{BC}$ connects the inner corners of these small squares, so the length of $\\overline{BC}$ is the full side length minus the two corner cutouts: $BC = 5 - 1 - 1 = 3\\text{ cm}$.\nAlso, line $BC$ is shifted $1\\text{ cm}$ to the left of the small squares, at $x = -2\\text{ cm}$ (or relative to edge $WZ$: $BC$ is at distance $1 + 1 = 2\\text{ cm}$ from the edge $WZ$).\nThe center $O$ is at distance $5/2 = 2.5\\text{ cm}$ inside the edge $WZ$.\nSo the distance from line $BC$ to the center $O$ is $MO = 2.5 + 1 + 1 = 4.5 = \\frac{9}{2}\\text{ cm}$.\nSince folding $\\triangle ABC$ over $\\overline{BC}$ places $A$ onto $O$, the altitude of $\\triangle ABC$ to base $BC$ has length $AM = MO = \\frac{9}{2}\\text{ cm}$.\nThe area of $\\triangle ABC$ is:\n$\\text{Area} = \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2} \\times 3 \\times \\frac{9}{2} = \\frac{27}{4}\\text{ cm}^2$.",
 "idea": "What stays the same after folding?",
 "hints": [
  "When you fold, the triangle doesn't change size. So how far is A from BC, compared with O from BC?",
  "Find the base BC and the distance from O to line BC. Both come from the squares.",
  "BC is the big square's side without two small squares. To go from O to BC, add half of the big square's side and the small squares on the way."
 ],
 "image": "amc8-2003/q25.png",
 "imageWidth": 900,
 "steps": [
  "$BC$ is the side of the large square without two small squares: $5 - 1 - 1 = 3$ cm.",
  "From $O$ to line $BC$ it is half of the large square's side and two small squares: $2.5 + 2 = 4.5$ cm. Because $A$ folds onto $O$, the height of the triangle from $A$ is also $4.5$ cm.",
  "The area is $\\frac{1}{2} \\times 3 \\times 4.5$ square centimeters."
 ],
 "remember": "A fold is a mirror: distances to the fold line stay the same."
}
]);
