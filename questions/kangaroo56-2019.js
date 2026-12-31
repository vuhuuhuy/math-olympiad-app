addPaper("kangaroo56-2019", [
 {
  "n": 1,
  "topic": "Number Theory & Arithmetic",
  "q": "2 × 0 × 1 × 9 + 2 + 0 + 1 + 9 = ?",
  "options": [
   "2031",
   "2019",
   "0",
   "100",
   "12"
  ],
  "answer": "E",
  "idea": "Zero in a product",
  "how": "Multiply first. A product with a factor 0 is 0. Then add the rest.",
  "steps": [
   "$2 \\times 0 \\times 1 \\times 9 = 0$.",
   "Only the sum is left: $2 + 0 + 1 + 9$."
  ],
  "remember": "Do products first. A product with 0 is 0.",
  "solution": "$2 \\times 0 \\times 1 \\times 9 = 0$, and $2 + 0 + 1 + 9 = 12$. The result is $12$."
 },
 {
  "n": 2,
  "topic": "Number Theory & Arithmetic",
  "q": "The Mayan people wrote numbers with dots and bars. A dot is written for 1 and a bar for 5. The number 13 is shown at the top. How did the Mayans write 17?",
  "image": "kangaroo56-2019/q2.png",
  "imageWidth": 616,
  "options": [
   "Sign (A)",
   "Sign (B)",
   "Sign (C)",
   "Sign (D)",
   "Sign (E)"
  ],
  "answer": "C",
  "idea": "How many fives?",
  "how": "A bar is 5 and a dot is 1. Use as many bars as you can, and make the rest with dots.",
  "steps": [
   "How many fives fit into $17$? $3 \\times 5 = 15$, so you need $3$ bars.",
   "$17 - 15 = 2$. So how many dots do you need? Find the sign."
  ],
  "remember": "Take as many fives as you can, then ones.",
  "solution": "$17 = 3 \\times 5 + 2$, so it needs $3$ bars and $2$ dots: picture C."
 },
 {
  "n": 3,
  "topic": "Logic & Patterns",
  "q": "A digital clock shows the time 20:19. What will the clock show the next time it uses the same digits?",
  "options": [
   "01:29",
   "09:21",
   "21:09",
   "09:12",
   "02:19"
  ],
  "answer": "C",
  "idea": "Later today first",
  "how": "First look for a time later on the same day. Then the hour is 20, 21, 22 or 23. Use the digits 2, 0, 1 and 9.",
  "steps": [
   "With the hour $20$, the digits $1$ and $9$ are left: $20{:}19$ is the time now, and $20{:}91$ doesn't exist.",
   "With the hour $21$, the digits $0$ and $9$ are left. Which minutes can you make?"
  ],
  "remember": "\"The next time\" may still be on the same day.",
  "solution": "After $20{:}19$ on the same day the hour can be $20$, $21$, $22$ or $23$. With the digits $2, 0, 1, 9$ the time $21{:}09$ is possible, and it is the first one. (The minutes $91$ do not exist.)"
 },
 {
  "n": 4,
  "topic": "Logic & Patterns",
  "q": "Carrie has started to draw a cat (the picture at the top). She finishes her drawing by adding more colour. Which of the figures below can be her drawing?",
  "image": "kangaroo56-2019/q4.png",
  "imageWidth": 704,
  "options": [
   "Cat (A)",
   "Cat (B)",
   "Cat (C)",
   "Cat (D)",
   "Cat (E)"
  ],
  "answer": "C",
  "idea": "Nothing disappears",
  "how": "She only adds things. So everything in the first drawing must still be there, with the same shape and at least as black.",
  "steps": [
   "Look at the ears in the first drawing. Cross out the pictures where a black part of the ears is now white.",
   "Now look at the nose: it's a triangle that points down. Cross out the pictures with a different nose."
  ],
  "remember": "If something is only added, everything old must still be there.",
  "solution": "The ears must be at least as black as before, and the nose must be the triangle pointing down. Only picture C has the thick black ears and that nose."
 },
 {
  "n": 5,
  "topic": "Geometry & Spatial",
  "q": "The sum of the dots on opposite faces of an ordinary die is equal to 7. Which of the following shows the ordinary one?",
  "image": "kangaroo56-2019/q5.png",
  "imageWidth": 598,
  "options": [
   "Die (A)",
   "Die (B)",
   "Die (C)",
   "Die (D)",
   "Die (E)"
  ],
  "answer": "E",
  "idea": "Neighbours are not partners",
  "how": "Two faces that you can see at the same time are never opposite each other. So on an ordinary die, two visible faces never add up to 7.",
  "steps": [
   "The pairs that make $7$ are $1$ and $6$, $2$ and $5$, $3$ and $4$.",
   "Die A shows $2$ and $5$ next to each other. So it isn't ordinary. Test the others in the same way."
  ],
  "remember": "Two faces you see at the same time are never opposite.",
  "solution": "If two visible faces add up to $7$, the die is not ordinary. A shows $2$ and $5$, B shows $4$ and $3$, C shows $3$ and $4$, D shows $1$ and $6$. Only in E do no two visible faces add up to $7$."
 },
 {
  "n": 6,
  "topic": "Algebra & Word Problems",
  "q": "There are 14 fifth graders and 12 sixth graders who attend a school choir. If half of the children go on a trip, at least how many of them are fifth graders?",
  "options": [
   "5",
   "4",
   "3",
   "2",
   "1"
  ],
  "answer": "E",
  "idea": "As many of the others as possible",
  "how": "\"At least\" for one group means: send as many as possible from the other group. See how many places are left.",
  "steps": [
   "Half of $14 + 12 = 26$ children is $13$. So $13$ children go.",
   "Send all $12$ sixth graders first. How many places are left for fifth graders?"
  ],
  "remember": "For the smallest number of one kind, take as many of the other as you can.",
  "solution": "There are $26$ children, so $13$ go. At most $12$ of them are sixth graders. So at least $1$ is a fifth grader."
 },
 {
  "n": 7,
  "topic": "Counting & Probability",
  "q": "Laura wants to colour a 2 × 2 square in the figure. How many possibilities are there?",
  "image": "kangaroo56-2019/q7.png",
  "imageWidth": 85,
  "options": [
   "5",
   "6",
   "7",
   "8",
   "9"
  ],
  "answer": "D",
  "idea": "Go row by row",
  "how": "A 2 × 2 square always covers two rows that are next to each other. So go through the pairs of rows from top to bottom.",
  "steps": [
   "Rows 1 and 2: look where two squares lie next to each other in both rows. There are $2$ places.",
   "Do the same for rows 2 and 3, rows 3 and 4, and rows 4 and 5. Add all the places."
  ],
  "remember": "Move the square step by step, row by row, and count.",
  "solution": "Rows 1 and 2: $2$ places. Rows 2 and 3: $2$ places. Rows 3 and 4: $2$ places. Rows 4 and 5: $2$ places. Total $8$."
 },
 {
  "n": 8,
  "topic": "Number Theory & Arithmetic",
  "q": "Odd numbers 1, 3, 5, 7, 9 and 11 are written on the faces of a die. Toni throws it three times and adds the results. Which of the following numbers cannot be the sum?",
  "options": [
   "21",
   "3",
   "20",
   "19",
   "29"
  ],
  "answer": "C",
  "idea": "Odd or even?",
  "how": "You don't have to try all the throws. Look at odd and even.",
  "steps": [
   "odd + odd = even, and even + odd = odd. So three odd numbers always add up to an odd number.",
   "Which number in the choices isn't odd?"
  ],
  "remember": "Three odd numbers always add up to an odd number.",
  "solution": "The sum of three odd numbers is odd. $20$ is even, so it is impossible."
 },
 {
  "n": 9,
  "topic": "Algebra & Word Problems",
  "q": "The sum of the ages of a group of kangaroos is 36 years. In two years time the sum of their ages will be 60 years. How many kangaroos are in that group?",
  "options": [
   "10",
   "12",
   "15",
   "20",
   "24"
  ],
  "answer": "B",
  "idea": "Everybody gets 2 years older",
  "how": "You don't know the single ages, but you know how the sum changes: each kangaroo adds 2 years.",
  "steps": [
   "The sum grows by $60 - 36 = 24$ years.",
   "Each kangaroo gets $2$ years older. How many kangaroos make $24$ years?"
  ],
  "remember": "Everybody gets older by the same number of years.",
  "solution": "The sum grows by $60 - 36 = 24$. Each kangaroo adds $2$, so there are $24 \\div 2 = 12$ kangaroos."
 },
 {
  "n": 10,
  "topic": "Geometry & Spatial",
  "q": "Michael paints the following buildings made up of identical cubes. Which building needs the most paint?",
  "image": "kangaroo56-2019/q10.png",
  "imageWidth": 692,
  "options": [
   "Building (A)",
   "Building (B)",
   "Building (C)",
   "Building (D)",
   "Building (E)"
  ],
  "answer": "A",
  "idea": "Count free faces",
  "how": "More paint means more free faces. Count all the faces of the cubes and take away 2 for each place where two cubes touch.",
  "steps": [
   "Building A: $6$ cubes have $6 \\times 6 = 36$ faces. They touch at $5$ places, so $10$ faces are hidden: $26$ faces.",
   "Building C also has $6$ cubes, but they touch at $6$ places: $36 - 12 = 24$ faces.",
   "The others have fewer cubes. Count them in the same way and compare."
  ],
  "remember": "Free faces = 6 for each cube − 2 for each place where cubes touch.",
  "solution": "A has $6$ cubes and $5$ touching places: $36 - 10 = 26$ faces. B: $24 - 6 = 18$. C has $6$ cubes with $6$ touching places: $24$. D and E have $5$ cubes with $4$ touching places: $22$. A needs the most paint."
 },
 {
  "n": 11,
  "topic": "Number Theory & Arithmetic",
  "q": "On each of three pieces of paper a three digit number is written. Two of the digits are covered. The sum of the three numbers is 826. What is the sum of the two covered digits?",
  "image": "kangaroo56-2019/q11.png",
  "imageWidth": 139,
  "options": [
   "7",
   "8",
   "9",
   "10",
   "11"
  ],
  "answer": "C",
  "idea": "Which place is each hidden digit in?",
  "how": "Put 0 in place of each covered digit and add. What is missing to 826 comes from the covered digits. Look at which place each one is in.",
  "steps": [
   "$243 + 107 + 26 = 376$.",
   "Missing: $826 - 376 = 450$.",
   "One covered digit is in the tens place and one in the hundreds place. $450$ is $4$ hundreds and $5$ tens. Add these digits."
  ],
  "remember": "Ask what a hidden digit is worth: ones, tens or hundreds.",
  "solution": "$243 + 107 + 26 = 376$. Missing: $826 - 376 = 450$. The hidden tens digit is worth $10$ each and the hidden hundreds digit $100$ each: $450 = 400 + 50$. The digits are $4$ and $5$, with sum $9$."
 },
 {
  "n": 12,
  "topic": "Algebra & Word Problems",
  "q": "Riri the frog usually eats 5 spiders a day. When Riri is very hungry, she eats 10 spiders a day. She ate 60 spiders in 9 days. How many days was she very hungry?",
  "options": [
   "1",
   "2",
   "3",
   "6",
   "9"
  ],
  "answer": "C",
  "idea": "Start with ordinary days",
  "how": "Pretend that all the days are ordinary days. The spiders that are missing come from the very hungry days.",
  "steps": [
   "$9$ ordinary days: $9 \\times 5 = 45$ spiders.",
   "But she ate $60$, that's $15$ more. Each hungry day adds $10 - 5 = 5$ spiders. How many hungry days are there?"
  ],
  "remember": "Pretend every day is a normal day, then explain the extra.",
  "solution": "In $9$ ordinary days she eats $45$. The other $60 - 45 = 15$ spiders come from hungry days, $5$ extra each: $3$ days."
 },
 {
  "n": 13,
  "topic": "Number Theory & Arithmetic",
  "q": "Eight consecutive natural numbers are written on the blackboard. The sum of the three lowest numbers equals 66. How many numbers written on the blackboard are divisible by 3?",
  "options": [
   "1",
   "2",
   "3",
   "4",
   "5"
  ],
  "answer": "C",
  "idea": "Find the numbers",
  "how": "Three numbers in a row: the middle one is the average. So divide by 3 and you can write down all the numbers.",
  "steps": [
   "$66 \\div 3 = 22$. So the three lowest numbers are $21, 22, 23$.",
   "All eight numbers: $21, 22, 23, 24, 25, 26, 27, 28$. Which of them can be divided by $3$?"
  ],
  "remember": "The middle of three neighbours is their average.",
  "solution": "The middle of the lowest three is $66 \\div 3 = 22$, so the numbers are $21$ to $28$. Divisible by $3$: $21, 24, 27$. That is $3$ numbers."
 },
 {
  "n": 14,
  "topic": "Number Theory & Arithmetic",
  "q": "Five equal squares are divided into smaller squares. Which square has the largest black area?",
  "image": "kangaroo56-2019/q14.png",
  "imageWidth": 660,
  "options": [
   "Square (A)",
   "Square (B)",
   "Square (C)",
   "Square (D)",
   "Square (E)"
  ],
  "answer": "B",
  "idea": "Write fractions",
  "how": "Write the black part of each square as a fraction: black squares over all squares. Then compare the fractions with a half.",
  "steps": [
   "The fractions are $\\frac{2}{4}$, $\\frac{5}{9}$, $\\frac{8}{16}$, $\\frac{13}{25}$ and $\\frac{18}{36}$. Three of them are exactly a half.",
   "$\\frac{5}{9}$ and $\\frac{13}{25}$ are a little more than a half. $\\frac{5}{9}$ is half a ninth too much, $\\frac{13}{25}$ is half a twenty-fifth too much. Which is more?"
  ],
  "remember": "Compare with one half. Which one is more than half?",
  "solution": "The black parts are $\\frac{2}{4}$, $\\frac{5}{9}$, $\\frac{8}{16}$, $\\frac{13}{25}$ and $\\frac{18}{36}$. A, C and E are exactly one half. $\\frac{5}{9} \\approx 0.56$ is larger than $\\frac{13}{25} = 0.52$. So B."
 },
 {
  "n": 15,
  "topic": "Geometry & Spatial",
  "q": "A big triangle is divided into equilateral triangles as in the figure. The side of the grey triangle is 1 m. What is the perimeter of the big triangle?",
  "image": "kangaroo56-2019/q15.png",
  "imageWidth": 149,
  "options": [
   "15 m",
   "17 m",
   "18 m",
   "20 m",
   "21 m"
  ],
  "answer": "A",
  "idea": "Go from small to large",
  "how": "All the triangles have equal sides. So go from the grey triangle to its neighbours and write down the lengths of the sides.",
  "steps": [
   "The grey triangle has sides of $1$ m, and the small one next to it too.",
   "The larger ones at the bottom are as long as two small ones: $2$ m.",
   "The bottom side of the big triangle is $1 + 2 + 2 = 5$ m. It has three equal sides."
  ],
  "remember": "Write in the lengths you know and go on to the next triangle.",
  "solution": "The bottom triangles next to the small ones have side $2$ m. The bottom side is $1 + 2 + 2 = 5$ m, and the perimeter is $3 \\times 5 = 15$ m."
 },
 {
  "n": 16,
  "topic": "Algebra & Word Problems",
  "q": "In the garden of a witch there are 30 animals: dogs, cats and mice. The witch turns 6 dogs into cats. Then she turns 5 cats into mice. Now her garden has the same number of dogs, cats and mice. How many cats were there at the beginning?",
  "options": [
   "4",
   "5",
   "9",
   "10",
   "11"
  ],
  "answer": "C",
  "idea": "Work backwards",
  "how": "You know the end, so go backwards. You only need to follow the cats.",
  "steps": [
   "At the end there are $30$ animals in three equal groups: $10$ of each.",
   "The last spell turned $5$ cats into mice. So before that there were $10 + 5 = 15$ cats.",
   "The first spell turned $6$ dogs into cats. So take these $6$ away."
  ],
  "remember": "Go back from the end and undo each change.",
  "solution": "At the end there are $10$ cats. Before the second spell there were $10 + 5 = 15$. Before the first there were $15 - 6 = 9$."
 },
 {
  "n": 17,
  "topic": "Geometry & Spatial",
  "q": "With blocks of dimension 1 cm×1 cm×2 cm, one builds towers as shown in the picture. How high is a tower that is built in the same way with 28 blocks?",
  "image": "kangaroo56-2019/q17.png",
  "imageWidth": 351,
  "options": [
   "9 cm",
   "11 cm",
   "12 cm",
   "14 cm",
   "17 cm"
  ],
  "answer": "B",
  "idea": "How many rows?",
  "how": "First find how many rows the tower has. Then see how high each row is: a standing block is 2 cm high, a lying one 1 cm.",
  "steps": [
   "The rows have $1, 2, 3, \\ldots$ blocks. $1 + 2 + 3 + 4 + 5 + 6 + 7 = 28$, so there are $7$ rows.",
   "The rows take turns: standing, lying, standing, and so on. The bottom row is standing. So $4$ rows are standing and $3$ are lying.",
   "Add the heights: $4 \\times 2 + 3 \\times 1$."
  ],
  "remember": "Rows with 1, 2, 3, … pieces: add until you reach the number.",
  "solution": "$1 + 2 + \\dots + 7 = 28$, so there are $7$ rows. From the bottom: upright, flat, upright, flat, ... So $4$ rows are $2$ cm high and $3$ rows are $1$ cm high: $8 + 3 = 11$ cm."
 },
 {
  "n": 18,
  "topic": "Geometry & Spatial",
  "q": "Bridget folded a square sheet of paper twice, and then cut it twice as shown in the figure. How many pieces of paper will she get?",
  "image": "kangaroo56-2019/q18.png",
  "imageWidth": 332,
  "options": [
   "6",
   "8",
   "9",
   "12",
   "16"
  ],
  "answer": "C",
  "idea": "Unfold the cuts",
  "how": "Think of the paper unfolded. Each cut goes through several layers, so it shows up as more than one line.",
  "steps": [
   "The paper is folded once in each direction. So a cut goes through two layers side by side and gives two parallel lines after unfolding.",
   "There are $2$ lines from left to right and $2$ lines from top to bottom.",
   "Two lines cut the paper into $3$ strips. So how many pieces do both directions give?"
  ],
  "remember": "A cut through folded paper shows up several times when you unfold it.",
  "solution": "After unfolding, each cut shows as two parallel lines. There are $2$ lines in one direction and $2$ in the other. They split the paper into $3 \\times 3 = 9$ pieces."
 },
 {
  "n": 19,
  "topic": "Algebra & Word Problems",
  "q": "Ali Baba and the 40 thieves shared 42 identical bags of gold coins equally. Each of them got one full bag and 2 coins. How many coins did a bag contain?",
  "options": [
   "42",
   "40",
   "82",
   "84",
   "41"
  ],
  "answer": "C",
  "idea": "Share the last bag",
  "how": "First everybody takes one full bag. Then look at what is left: this is where the 2 coins come from.",
  "steps": [
   "Ali Baba and $40$ thieves are $41$ people. They take $41$ bags, so $42 - 41 = 1$ bag is left.",
   "This one bag is shared, and each of the $41$ people gets $2$ coins from it. How many coins were in it?"
  ],
  "remember": "After everybody has one bag, look at what is left.",
  "solution": "Each of the $41$ people takes one bag, and $1$ bag is left. It is shared, $2$ coins each: $41 \\times 2 = 82$ coins."
 },
 {
  "n": 20,
  "topic": "Number Theory & Arithmetic",
  "q": "Benjamin writes an integer in the first circle and then fills the other five circles by following the instructions. How many of the six numbers in the circles are divisible by 3?",
  "image": "kangaroo56-2019/q20.png",
  "imageWidth": 447,
  "options": [
   "1",
   "Both 1 and 2 are possible",
   "2",
   "Both 2 and 3 are possible",
   "Both 3 and 4 are possible"
  ],
  "answer": "C",
  "idea": "Three numbers in a row",
  "how": "Among three numbers in a row, exactly one is a multiple of 3. Follow the instructions and ask each time: is it still a multiple of 3?",
  "steps": [
   "The first three circles have three numbers in a row (each time $+1$). So exactly one of them can be divided by $3$.",
   "The fourth number is $3 \\times$ something, so it can be divided by $3$.",
   "The fifth is $2$ more than a multiple of $3$, and the sixth is the double of that. Can they be divided by $3$? Test it with a real number."
  ],
  "remember": "Among three numbers in a row, exactly one is a multiple of 3.",
  "solution": "Exactly one of three numbers in a row is divisible by $3$. The fourth number is $3$ times something, so it is divisible. The fifth is $2$ more, so it is not, and double of it is not either. Always $2$ numbers."
 },
 {
  "n": 21,
  "topic": "Number Theory & Arithmetic",
  "q": "The cube in the figure has a positive integer written on each face. The products of the two numbers on opposite faces are the same. What is the smallest possible sum of the six numbers on the cube?",
  "image": "kangaroo56-2019/q21.png",
  "imageWidth": 93,
  "options": [
   "36",
   "37",
   "41",
   "44",
   "60"
  ],
  "answer": "C",
  "idea": "The same product",
  "how": "Opposite faces multiply to the same number. So this number must be a multiple of every number that you can see.",
  "steps": [
   "You see $5$, $10$ and $15$. The smallest number that all three divide is $30$.",
   "The opposite faces are $30 \\div 5 = 6$, $30 \\div 10 = 3$ and $30 \\div 15 = 2$.",
   "Add all six faces."
  ],
  "remember": "Equal products: look for a common multiple.",
  "solution": "The product must be a multiple of $5$, $10$ and $15$. The smallest is $30$. The hidden faces are $6$, $3$ and $2$. The sum is $5 + 10 + 15 + 6 + 3 + 2 = 41$."
 },
 {
  "n": 22,
  "topic": "Algebra & Word Problems",
  "q": "Six identical black beads and three identical white beads are arranged on scales as shown in the picture. What is the total weight of these nine beads?",
  "image": "kangaroo56-2019/q22.png",
  "imageWidth": 756,
  "options": [
   "100 g",
   "99 g",
   "96 g",
   "94 g",
   "90 g"
  ],
  "answer": "E",
  "idea": "Simplify the second scale",
  "how": "Take the same beads away from both sides of a scale. It stays balanced, and it gets simpler.",
  "steps": [
   "Second scale: take one black bead away from both sides. Then $2$ black and $1$ white weigh $30$ g.",
   "First scale: $2$ black weigh as much as $2$ white and $6$ g. So $3$ white and $6$ g weigh $30$ g, and one white bead is $24 \\div 3 = 8$ g.",
   "$2$ black are $30 - 8 = 22$ g, so one black is $11$ g. Now add $6$ black and $3$ white beads."
  ],
  "remember": "Take the same thing away from both sides. The scale stays balanced.",
  "solution": "From the second scale, $2$ black and $1$ white weigh $30$ g. From the first, $2$ black weigh $2$ white and $6$ g. So $3$ white and $6$ g are $30$ g, and a white bead is $8$ g. A black bead is $11$ g. Total $6 \\times 11 + 3 \\times 8 = 90$ g."
 },
 {
  "n": 23,
  "topic": "Logic & Patterns",
  "q": "Alex, Bob and Carl go for a walk every day. If Alex doesn't wear a hat, then Bob wears a hat. If Bob doesn't wear a hat, then Carl wears a hat. Today Bob is not wearing a hat. Who is wearing a hat?",
  "options": [
   "Both Alex and Carl",
   "Only Alex",
   "Only Carl",
   "Only Bob",
   "It is not possible to determine"
  ],
  "answer": "A",
  "idea": "What if Alex had no hat?",
  "how": "Use the rules one at a time. For the first rule ask: what if Alex had no hat?",
  "steps": [
   "If Alex had no hat, then Bob would wear one. But Bob has no hat today. So Alex must have a hat.",
   "Second rule: Bob has no hat, so Carl wears one. Who wears a hat now?"
  ],
  "remember": "\"If not A, then B\": when B is false, A must be true.",
  "solution": "Bob has no hat. If Alex had none, Bob would wear one, so Alex must wear a hat. And because Bob has none, Carl wears one. So both Alex and Carl."
 },
 {
  "n": 24,
  "topic": "Geometry & Spatial",
  "q": "Each of the following pictures shows the net of a cube. Only one of the resulting cubes has a closed line on it. Which one?",
  "image": "kangaroo56-2019/q24.png",
  "imageWidth": 760,
  "options": [
   "Net (A)",
   "Net (B)",
   "Net (C)",
   "Net (D)",
   "Net (E)"
  ],
  "answer": "D",
  "idea": "Where do the ends meet?",
  "how": "The line is closed when its two ends meet after folding. So find which edges of the net come together.",
  "steps": [
   "Mark both ends of the line in each net. Each end lies at the middle of an edge.",
   "Fold the net in your head: two edges that make a corner of the net come together first. Go on from there, edge by edge.",
   "Look for the net where the edges with the two ends are glued to each other."
  ],
  "remember": "On a net, find out which edges meet when you fold it.",
  "solution": "Follow the two ends of the line. When net D is folded, the edge at the top and the edge at the far left are glued together, at their midpoints, so the line closes. In the other nets the two ends land on different edges."
 },
 {
  "n": 25,
  "topic": "Logic & Patterns",
  "q": "A family has four children. Their names are Ka, La, Ma and Na. Their mother once said:\n• among La, Ma and Na there are one girl and two boys,\n• among Ka, La and Ma there are one boy and two girls,\n• among Ka and La there are one boy and one girl.\nWhich ones are the boys?",
  "options": [
   "La and Na",
   "Ka and La",
   "Ka and Ma",
   "Ka and Na",
   "Ma and Na"
  ],
  "answer": "A",
  "idea": "Compare two groups",
  "how": "Compare two groups that have two children in common. The difference tells you about the third child.",
  "steps": [
   "Ka and La are one boy and one girl. Ka, La and Ma have only one boy. So Ma must be a girl.",
   "La, Ma and Na have only one girl, and that's Ma. So what are La and Na?"
  ],
  "remember": "Compare two groups that differ by only one person.",
  "solution": "Ka, La and Ma have one boy, and he is Ka or La. So Ma is a girl. In the group La, Ma, Na there is only one girl, Ma. So La and Na are boys (and Ka is a girl)."
 },
 {
  "n": 26,
  "topic": "Counting & Probability",
  "q": "Emily took selfies with her 8 cousins. Each of the 8 cousins is in two or three pictures. In each picture there are exactly 5 cousins. How many selfies did Emily take?",
  "options": [
   "3",
   "4",
   "5",
   "6",
   "7"
  ],
  "answer": "B",
  "idea": "Count appearances",
  "how": "Count how often a cousin appears in a picture, all together. You can count it in two ways: by cousins and by pictures.",
  "steps": [
   "Each of the $8$ cousins appears $2$ or $3$ times. So there are between $8 \\times 2 = 16$ and $8 \\times 3 = 24$ appearances.",
   "Each picture has $5$ cousins. So the number of appearances is a multiple of $5$.",
   "Which multiple of $5$ lies between $16$ and $24$? Divide it by $5$."
  ],
  "remember": "Count all appearances in two ways.",
  "solution": "The number of appearances is between $8 \\times 2 = 16$ and $8 \\times 3 = 24$, and it is $5$ times the number of selfies. The only multiple of $5$ there is $20$, so $4$ selfies."
 },
 {
  "n": 27,
  "topic": "Logic & Patterns",
  "q": "Jette and Willi are throwing balls at two identical pyramids of 15 cans. Jette knocks down 6 cans with a total of 25 points. Willi knocks down 4 cans. How many points does Willi score?",
  "image": "kangaroo56-2019/q27.png",
  "imageWidth": 440,
  "options": [
   "22",
   "23",
   "25",
   "26",
   "28"
  ],
  "answer": "D",
  "idea": "Put the two pictures together",
  "how": "Both pyramids have the same numbers. So a can that is missing in one picture can still be seen in the other. Put the pictures together.",
  "steps": [
   "Jette knocked down $6$ cans. In Willi's picture you can still see five of them: $3, 8, 2, 3$ and $4$. That's $20$ points.",
   "The sixth one is the top can. Jette has $25$ points, so the top can is worth $25 - 20 = 5$.",
   "Willi knocked down the top can too, and three cans that you see in Jette's picture: $8, 4$ and $9$. Add them."
  ],
  "remember": "Put two pictures together to see the whole.",
  "solution": "Together the pictures give the rows $1, 9, 7, 3, 6$; $8, 6, 8, 2$; $4, 5, 3$; $9, 4$ and an unknown top. Jette knocked down $3, 8, 2, 3, 4$ and the top: $20 + 5 = 25$, so the top is $5$. Willi knocked down $8, 4, 9$ and $5$: $26$ points."
 },
 {
  "n": 28,
  "topic": "Algebra & Word Problems",
  "q": "There are 350 passengers traveling by the train of 11 wagons. In every 3 consecutive wagons there are precisely 99 passengers. How many passengers are traveling in the sixth wagon?",
  "options": [
   "53",
   "46",
   "39",
   "33",
   "32"
  ],
  "answer": "B",
  "idea": "Groups of three",
  "how": "Put the wagons in groups of three, because you know the sum of three. The rest tells you the single wagons.",
  "steps": [
   "Wagons $1$ to $9$ are three groups: $3 \\times 99 = 297$ passengers. So wagons $10$ and $11$ have $350 - 297 = 53$.",
   "Wagons $9, 10, 11$ have $99$. So wagon $9$ has $99 - 53 = 46$.",
   "Wagons $6, 7, 8$ have as many as wagons $7, 8, 9$. So compare wagon $6$ with wagon $9$."
  ],
  "remember": "If every three in a row have the same sum, the numbers repeat every three.",
  "solution": "Wagons $1$ to $9$ hold $3 \\times 99 = 297$, so wagons $10$ and $11$ hold $53$. Wagon $9$ has $99 - 53 = 46$. Numbers repeat every $3$ wagons, so wagon $6$ also has $46$."
 },
 {
  "n": 29,
  "topic": "Geometry & Spatial",
  "q": "Linas builds a 4 × 4 × 4 cube using 32 white and 32 black 1 × 1 × 1 cubes. He arranges the cubes so that as much of the surface of his large cube is white. What fraction of the surface of his cube is white?",
  "options": [
   "$\\frac{1}{4}$",
   "$\\frac{1}{2}$",
   "$\\frac{2}{3}$",
   "$\\frac{3}{4}$",
   "$\\frac{3}{8}$"
  ],
  "answer": "D",
  "idea": "Corners are worth most",
  "how": "Some small cubes show more faces than others. Put the white ones where they show the most.",
  "steps": [
   "A corner cube shows $3$ faces, and there are $8$. An edge cube shows $2$ faces, and there are $12 \\times 2 = 24$. That's exactly $32$ cubes.",
   "All of them white: $8 \\times 3 + 24 \\times 2 = 72$ white faces.",
   "The whole surface has $6 \\times 16 = 96$ faces. Write the fraction and simplify it."
  ],
  "remember": "Corner cubes show 3 faces. Use them first when you want to show much.",
  "solution": "There are $8$ corner cubes and $24$ edge cubes, exactly $32$. If all are white they show $8 \\times 3 + 24 \\times 2 = 72$ faces. The whole surface has $6 \\times 16 = 96$. The fraction is $\\frac{72}{96} = \\frac{3}{4}$."
 },
 {
  "n": 30,
  "topic": "Algebra & Word Problems",
  "q": "Zev has two machines: one exchanges 1 white token into 3 red tokens, while the other exchanges 1 red token into 2 white ones. At the beginning Zev had 3 white tokens. After exactly 9 exchanges, he has 16 tokens. How many of those are red?",
  "options": [
   "9",
   "7",
   "4",
   "12",
   "5"
  ],
  "answer": "B",
  "idea": "How does the number of tokens grow?",
  "how": "Look at how the number of tokens grows. One machine adds 2 tokens, the other one adds 1. That's like a puzzle with heads and legs.",
  "steps": [
   "White machine: $1$ token becomes $3$, so $2$ more. Red machine: $1$ token becomes $2$, so $1$ more.",
   "From $3$ to $16$ is $13$ more, with $9$ exchanges. If all were red ones, it would be $9$ more. So $13 - 9 = 4$ exchanges are with the white machine, and $5$ with the red one.",
   "Red tokens: $4$ exchanges bring $3$ each, and $5$ exchanges take $1$ each."
  ],
  "remember": "Pretend all steps are the same kind, then explain the difference.",
  "solution": "If all $9$ exchanges added $1$, there would be $9$ more. There are $13$ more, so $4$ exchanges used the first machine and $5$ the second. Red: $4 \\times 3 - 5 = 7$."
 }
]);
