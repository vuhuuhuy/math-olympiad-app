addPaper("kangaroo56-2021", [
 {
  "n": 1,
  "topic": "Logic & Patterns",
  "q": "Sofie wants to write the word KENGU by using letters from the boxes. She can take only one letter from each box. What letter must Sofie take from box 4?",
  "image": "kangaroo56-2021/q1.png",
  "imageWidth": 287,
  "options": [
   "K",
   "E",
   "N",
   "G",
   "U"
  ],
  "answer": "D",
  "idea": "Boxes with few letters first",
  "how": "Begin with the box that has the fewest letters and with letters that are in only one box. Then the others are fixed.",
  "steps": [
   "Box 3 has only the letter N. So N comes from box 3. The letter K is only in box 2, so K comes from there.",
   "Box 1 has to give E now, because N is already taken. Box 5 has to give U.",
   "Which letter of KENGU is still missing? It comes from box 4."
  ],
  "remember": "Begin with the box that has only one possibility.",
  "solution": "Box $3$ gives N and only box $2$ has a K. Then box $1$ must give E, because N is already used. Box $5$ must give U, because E is used. The letter G is left for box $4$."
 },
 {
  "n": 2,
  "topic": "Logic & Patterns",
  "q": "In how many places in the picture are two children holding each other with their left hands?",
  "image": "kangaroo56-2021/q2.png",
  "imageWidth": 492,
  "options": [
   "1",
   "2",
   "3",
   "4",
   "5"
  ],
  "answer": "A",
  "idea": "Which way do they face?",
  "how": "Some children look at you, others are seen from behind. For a child that looks at you, the left hand is on the right side of the picture. From behind, it's on the left side.",
  "steps": [
   "Write under each child F (looks at you) or B (seen from behind): B, B, F, F, F, B, F.",
   "Two left hands meet when the left child is F (left hand on its right) and the next one is B (left hand on its left).",
   "Look for F followed by B in your row. How often is it there?"
  ],
  "remember": "People facing you have left and right swapped.",
  "solution": "Two left hands meet only where the left child faces you and the child to the right is seen from behind. This happens once in the row."
 },
 {
  "n": 3,
  "topic": "Logic & Patterns",
  "q": "In the square on the left you can see the digits from 1 to 9. A number is made by starting at the star, following the line and writing down the digits along the line. For example, the line on the right gives the number 42685. Which of the lines below gives the greatest number?",
  "image": "kangaroo56-2021/q3.png",
  "imageWidth": 660,
  "options": [
   "Line (A)",
   "Line (B)",
   "Line (C)",
   "Line (D)",
   "Line (E)"
  ],
  "answer": "E",
  "idea": "The first digit matters most",
  "how": "The first digit counts most. So compare the first digits, and only if they are equal the second ones, and so on.",
  "steps": [
   "Write down the first digit of each line, at the star: A $1$, B $9$, C $2$, D $6$, E $9$. Only B and E can be the greatest.",
   "The second digit is $8$ for both. Compare the third digits."
  ],
  "remember": "Compare the first digits, then the second ones.",
  "solution": "The numbers are A $15786$, B $98542$, C $26847$, D $65742$ and E $98651$. The greatest is E."
 },
 {
  "n": 4,
  "topic": "Geometry & Spatial",
  "q": "Which of the solid shapes can be made with these 6 bricks?",
  "image": "kangaroo56-2021/q4.png",
  "imageWidth": 646,
  "options": [
   "Shape (A)",
   "Shape (B)",
   "Shape (C)",
   "Shape (D)",
   "Shape (E)"
  ],
  "answer": "D",
  "idea": "Count the white bricks",
  "how": "She has 2 white and 4 grey bricks. So count the bricks of each colour in each solid. You see some bricks from the side and some from the end.",
  "steps": [
   "A brick is twice as long as it is wide. Decide for every face you see: is it the long side or the small end of a brick?",
   "Two faces next to each other around an edge often belong to the same brick. Mark them with the same number.",
   "Cross out a solid as soon as you find a third white brick, or fewer than two."
  ],
  "remember": "Count what you have of each colour, then check every solid.",
  "solution": "In each picture, find the bricks from the faces you see. Only solid D can be built with exactly $2$ white and $4$ grey bricks."
 },
 {
  "n": 5,
  "topic": "Logic & Patterns",
  "q": "When the 5 pieces shown are fitted together correctly, the result is a rectangle with a calculation written on it. What is the answer to this calculation?",
  "image": "kangaroo56-2021/q5.png",
  "imageWidth": 452,
  "options": [
   "22",
   "32",
   "41",
   "122",
   "203"
  ],
  "answer": "B",
  "idea": "Look at the edges",
  "how": "Pieces with a straight edge belong at the ends. The others fit together where a bump goes into a hole of the same shape.",
  "steps": [
   "Find the two pieces with a straight edge. One is the first piece, the other is the last one.",
   "Look at the right side of the first piece and find the piece that fits. Go on like this. You get the calculation $12 + 20$."
  ],
  "remember": "In a puzzle, find the end pieces first.",
  "solution": "Pieces with a straight edge go to the ends. Matching bumps and holes gives $12 + 20$, which is $32$."
 },
 {
  "n": 6,
  "topic": "Number Theory & Arithmetic",
  "q": "A measuring tape is wound around a cylinder. What is the number at the question mark?",
  "image": "kangaroo56-2021/q6.png",
  "imageWidth": 145,
  "options": [
   "53",
   "60",
   "69",
   "77",
   "81"
  ],
  "answer": "C",
  "idea": "One turn of the tape",
  "how": "After one full turn, the tape lies right above itself. So numbers above each other always have the same difference.",
  "steps": [
   "Find two numbers above each other in the lower rows: $6$ and $27$. One turn is $27 - 6 = 21$.",
   "The question mark is two turns above $27$. Add $21$ two times."
  ],
  "remember": "Find how much one full turn adds.",
  "solution": "Directly above each other are, for example, $6$ and $27$, so one turn is $21$ more. Two more turns up from $27$ gives $27 + 42 = 69$."
 },
 {
  "n": 7,
  "topic": "Logic & Patterns",
  "q": "The 5 figures on the grid can only move in the directions shown by the black arrows. Which figure can leave through gate G?",
  "image": "kangaroo56-2021/q7.png",
  "imageWidth": 256,
  "options": [
   "Figure A",
   "Figure B",
   "Figure C",
   "Figure D",
   "Figure E"
  ],
  "answer": "B",
  "idea": "Compare width and gap",
  "how": "The gate is 3 squares wide. While a figure goes through, it can move left and right a little. So look at each row of the figure alone: it must not be wider than the gate.",
  "steps": [
   "Figure C has a row that is $4$ squares wide. So it can't get through.",
   "Figure E has a row with squares that are $5$ apart from end to end. It can't get through either. Now measure the lowest rows of A and D.",
   "One figure has no row wider than $3$. It moves up two rows, then one square to the side, then up again."
  ],
  "remember": "Slide the shape step by step and watch its widest part.",
  "solution": "A figure can leave only if it can pass the gate step by step, using the four directions. When you try them, only figure B can get through."
 },
 {
  "n": 8,
  "topic": "Geometry & Spatial",
  "q": "Mary had a piece of paper. She folded it exactly in half. Then she folded it exactly in half again. She got the shape at the top. Which of the shapes P, Q, R could have been her original piece of paper?",
  "image": "kangaroo56-2021/q8.png",
  "imageWidth": 338,
  "options": [
   "only P",
   "only Q",
   "only R",
   "only P or Q",
   "any of P, Q or R"
  ],
  "answer": "E",
  "idea": "Unfold twice",
  "how": "Go backwards: unfold the triangle, then unfold once more. Each time the new half is the mirror image of the old one.",
  "steps": [
   "Unfold the triangle along a short side: you get a bigger triangle. Unfold it along the long side: you get a square.",
   "Now unfold the square. You get a rectangle. Is that one of the shapes?",
   "Unfold the bigger triangle in different ways, too. Which of P, Q and R do you get?"
  ],
  "remember": "Go backwards: unfold once, then again.",
  "solution": "Unfolding the triangle gives a larger triangle or a square. Unfolding again can give the rectangle P, the square Q or the large triangle R. So any of the three is possible."
 },
 {
  "n": 9,
  "topic": "Number Theory & Arithmetic",
  "q": "Carin is going to paint the walls in her room green. The green paint is too dark, so she mixes it with white paint. She tries different mixtures. Which of them gives the darkest green?",
  "options": [
   "1 part green + 3 parts white",
   "2 parts green + 6 parts white",
   "3 parts green + 9 parts white",
   "4 parts green + 12 parts white",
   "They will all be equally dark"
  ],
  "answer": "E",
  "idea": "Compare the mixtures",
  "how": "To compare mixtures, find how much white comes with one part of green.",
  "steps": [
   "$1$ part green and $3$ parts white: for each green there are $3$ white.",
   "$2$ parts green and $6$ parts white: $6 \\div 2 = 3$ white for each green. Do the same for the other mixtures and compare."
  ],
  "remember": "Go down to one part of green. Then compare.",
  "solution": "In every mixture there are $3$ parts of white for each part of green: $1 : 3$, $2 : 6$, $3 : 9$, $4 : 12$. So they are all equally dark."
 },
 {
  "n": 10,
  "topic": "Geometry & Spatial",
  "q": "There is a square with line segments drawn inside it. The segments are drawn from the vertices or from the midpoints of other segments. In which picture is $\\frac{1}{8}$ of the large square coloured?",
  "image": "kangaroo56-2021/q10.png",
  "imageWidth": 693,
  "options": [
   "Picture (A)",
   "Picture (B)",
   "Picture (C)",
   "Picture (D)",
   "Picture (E)"
  ],
  "answer": "D",
  "idea": "Halve again and again",
  "how": "Cut the big square step by step into halves. Each half of a piece is half of its fraction.",
  "steps": [
   "The small square at the top right is $\\frac{1}{4}$ of the big one.",
   "A triangle that is half of this small square is half of $\\frac{1}{4}$, that's $\\frac{1}{8}$. In which picture is just this part coloured?"
  ],
  "remember": "Half of a quarter is an eighth. Halve step by step.",
  "solution": "A quarter of the large square is the square at the top right. The triangle in D is half of that quarter, so it is $\\frac{1}{8}$. (C and E are $\\frac{1}{4}$, and A and B are smaller than $\\frac{1}{8}$.)"
 },
 {
  "n": 11,
  "topic": "Number Theory & Arithmetic",
  "q": "The number 5021972970 is written on a sheet of paper. Julian cuts the sheet twice, so he gets three numbers. What is the smallest sum he can get by adding these three numbers?",
  "options": [
   "3244",
   "3444",
   "5172",
   "5217",
   "5444"
  ],
  "answer": "B",
  "idea": "Short numbers are small",
  "how": "Short numbers are small. Ten digits in three numbers: the best is 3 + 3 + 4 digits. The number with 4 digits should begin with a small digit.",
  "steps": [
   "The three possible cuts are: $5021 + 972 + 970$, $502 + 1972 + 970$ and $502 + 197 + 2970$.",
   "The number with four digits counts most. Which one begins with the smallest digit? Add that one."
  ],
  "remember": "Fewer digits make a smaller number.",
  "solution": "The digits are $5021972970$. Cut it as $502 \\mid 1972 \\mid 970$. The sum is $502 + 1972 + 970 = 3444$. The other cuts give $5021 + 972 + 970$ and $502 + 197 + 2970$, which are larger."
 },
 {
  "n": 12,
  "topic": "Algebra & Word Problems",
  "q": "The map shows three bus stations at points A, B and C. A tour from A to the Zoo and the Port and back to A is 10 km long. A tour from B to the Park and the Zoo and back to B is 12 km. A tour from C to the Port and the Park and back to C is 13 km. A tour from the Zoo to the Park and the Port and back to the Zoo is 15 km. How long is the shortest tour from A to B and C and back to A?",
  "image": "kangaroo56-2021/q12.png",
  "imageWidth": 249,
  "options": [
   "18 km",
   "20 km",
   "25 km",
   "35 km",
   "50 km"
  ],
  "answer": "B",
  "idea": "Which roads are used?",
  "how": "Add the three small tours. Look at which roads you have used: the outer ones, and the inner ones between Zoo, Park and Port.",
  "steps": [
   "$10 + 12 + 13 = 35$ km.",
   "These three tours use every outer road once and every inner road once.",
   "The inner roads together are the tour Zoo–Park–Port–Zoo: $15$ km. Take them away."
  ],
  "remember": "Add the small tours and see which roads are used twice or not wanted.",
  "solution": "The three tours together are $10 + 12 + 13 = 35$ km. They contain all the outer roads and also the three inner roads, which are $15$ km. The outer tour is $35 - 15 = 20$ km."
 },
 {
  "n": 13,
  "topic": "Logic & Patterns",
  "q": "Rosa wants to start at the arrow, follow the line, and get out at the other arrow. Which piece can **not** be put in the middle for this?",
  "image": "kangaroo56-2021/q13.png",
  "imageWidth": 576,
  "options": [
   "Piece (A)",
   "Piece (B)",
   "Piece (C)",
   "Piece (D)",
   "Piece (E)"
  ],
  "answer": "D",
  "idea": "Follow the line to the middle",
  "how": "The line goes into the middle piece and must come out so that it leads to the other arrow. So follow it for each piece.",
  "steps": [
   "Start at the arrow on the left and follow the line to the edge of the empty square. Mark this place.",
   "Start at the other arrow and go backwards to the empty square. Mark this place too.",
   "Put each piece in and follow the line from the first mark. It may go out and come in again. With which piece do you never get to the second mark?"
  ],
  "remember": "Follow the line with your finger and test each piece.",
  "solution": "Put each piece in the middle and follow the line. With A, B, C and E you can reach the other arrow. With D the line leads somewhere else."
 },
 {
  "n": 14,
  "topic": "Number Theory & Arithmetic",
  "q": "The diagram shows three hexagons with numbers at their corners, but some numbers are invisible. The sum of the six numbers of each hexagon is 30. What is the number at the corner with the question mark?",
  "image": "kangaroo56-2021/q14.png",
  "imageWidth": 223,
  "options": [
   "3",
   "4",
   "5",
   "6",
   "7"
  ],
  "answer": "B",
  "idea": "Use the two lower hexagons",
  "how": "The hidden corners in the lower hexagons belong to the top hexagon too. So find how much they add up to together.",
  "steps": [
   "Left hexagon: $30 - (3 + 6 + 1 + 2) = 18$ for its two hidden numbers.",
   "Right hexagon: $30 - (4 + 6 + 9 + 4) = 7$ for its two hidden numbers.",
   "The top hexagon has these four numbers, the $1$ and the question mark: $18 + 7 + 1 +\\ ? = 30$."
  ],
  "remember": "Find the hidden numbers as a sum. You may not need each one.",
  "solution": "Left: $30 - (3 + 6 + 1 + 2) = 18$ for the two hidden numbers. Right: $30 - (4 + 6 + 9 + 4) = 7$. The top hexagon has these four numbers, the $1$ and the question mark: $30 - 18 - 7 - 1 = 4$."
 },
 {
  "n": 15,
  "topic": "Geometry & Spatial",
  "q": "Three rectangles of the same height are placed as shown. The numbers inside are their areas in cm². If $AB = 6$ cm, how long is $CD$?",
  "image": "kangaroo56-2021/q15.png",
  "imageWidth": 179,
  "options": [
   "7 cm",
   "7.5 cm",
   "8 cm",
   "8.2 cm",
   "8.5 cm"
  ],
  "answer": "C",
  "idea": "Find the height",
  "how": "All three rectangles have the same height. So find the height first, from the part where you know the area and the width.",
  "steps": [
   "The first two rectangles are $6$ cm wide together, and their area is $12 + 18 = 30$ cm².",
   "So the height is $30 \\div 6 = 5$ cm.",
   "The last two have the area $18 + 22 = 40$ cm² and the same height. How wide are they?"
  ],
  "remember": "Area and width give the height, and the height is shared.",
  "solution": "The first two have area $30$ and width $6$, so the height is $5$ cm. The last two have area $18 + 22 = 40$, so $CD = 40 \\div 5 = 8$ cm."
 },
 {
  "n": 16,
  "topic": "Logic & Patterns",
  "q": "A triangular pyramid is built with 10 identical balls, as shown. Each ball has one of the letters A, B, C, D and E on it. There are 2 balls with each letter. The picture shows three side views of the pyramid. What is the letter on the ball with the question mark?",
  "image": "kangaroo56-2021/q16.png",
  "imageWidth": 331,
  "options": [
   "Letter A",
   "Letter B",
   "Letter C",
   "Letter D",
   "Letter E"
  ],
  "answer": "A",
  "idea": "Count the letters",
  "how": "Every letter is on exactly two balls. So collect all the balls you see and find the letter that is there only once. A ball on an edge is seen in two views.",
  "steps": [
   "The ball on top is A. The three corners at the bottom are D, D and E.",
   "The three balls on the slanted edges are B, C and E. (You see each of them in two views.)",
   "In the middle of the bottom edges are B, C and the question mark. Now count: which letter is there only once?"
  ],
  "remember": "Mark what you know and cross out the letters that are used up.",
  "solution": "A ball on an edge of the pyramid is seen in two views. Matching the three views, you find both balls with B, C, D and E among the ones shown. A has been seen only once, at the top. So the hidden ball is A."
 },
 {
  "n": 17,
  "topic": "Logic & Patterns",
  "q": "Ronja had four white tokens and Wanja had four grey tokens. They took turns to place one of their tokens to make two piles. Ronja placed her first token first. Which pair of piles could they **not** make?",
  "image": "kangaroo56-2021/q17.png",
  "imageWidth": 613,
  "options": [
   "Piles (A)",
   "Piles (B)",
   "Piles (C)",
   "Piles (D)",
   "Piles (E)"
  ],
  "answer": "E",
  "idea": "Who plays first?",
  "how": "Ronja starts with white and they take turns. So the last token of all is grey. Look at the tops of the piles.",
  "steps": [
   "The order is white, grey, white, grey, and so on. With $8$ tokens the last one is grey.",
   "The last token lies on top of one of the piles. So at least one pile must have a grey token on top.",
   "Look at the two top tokens in each picture."
  ],
  "remember": "To test if something can be built, take it apart backwards.",
  "solution": "Take the tokens off again in the opposite order: grey, white, grey, ... always from the top of a pile. In A to D this works to the end. In E it gets stuck, so this pair is impossible."
 },
 {
  "n": 18,
  "topic": "Number Theory & Arithmetic",
  "q": "My little brother has a 4-digit bike lock with the digits 0 to 9 on each part, as shown. He started at the correct combination and turned each part by the same amount in the same direction. Now the lock shows 6348. Which of the following can **not** be the correct combination?",
  "image": "kangaroo56-2021/q18.png",
  "imageWidth": 96,
  "options": [
   "8560",
   "3015",
   "4906",
   "1893",
   "0782"
  ],
  "answer": "C",
  "idea": "The same turn for every part",
  "how": "All four parts were turned by the same amount. So for each choice, compare digit by digit with 6348: the four turns must be equal. After 9 comes 0.",
  "steps": [
   "Test $8560$: from $6$ to $8$ is $+2$, from $3$ to $5$ is $+2$, from $4$ to $6$ is $+2$, from $8$ to $0$ is $+2$. It works.",
   "Test the others in the same way. For $3015$ it's $-3$ each time.",
   "In one of them the four turns aren't equal."
  ],
  "remember": "The same turn for all: compare the differences. After 9 comes 0.",
  "solution": "Compare with $6348$: $8560$ is $+2$ on every part, $3015$ is $-3$, $1893$ is $+5$ and $0782$ is $+4$. For $4906$ the turns are $+8, +6, +6, +8$, which are not equal. So C cannot be right."
 },
 {
  "n": 19,
  "topic": "Algebra & Word Problems",
  "q": "There were 20 apples and 20 pears in a box. Carl randomly took 20 pieces of fruit and Luca took the rest. Which statement is always true?",
  "options": [
   "Carl got at least one pear.",
   "Carl got as many apples as pears.",
   "Carl got as many apples as Luca.",
   "Carl got as many pears as Luca got apples.",
   "Carl got as many pears as Luca."
  ],
  "answer": "D",
  "idea": "Try an example",
  "how": "Take an example with numbers. Then you see which statement is true, and you can check it with a second example.",
  "steps": [
   "Say Carl took $8$ apples. Then he has $20 - 8 = 12$ pears.",
   "Luca gets the rest: $20 - 8 = 12$ apples and $20 - 12 = 8$ pears.",
   "Compare Carl's pears with Luca's apples. Try another number of apples and see if it's the same."
  ],
  "remember": "Try an example with numbers, then ask if it is always so.",
  "solution": "If Carl has $a$ apples, he has $20 - a$ pears. Luca gets the remaining $20 - a$ apples. So Carl always has as many pears as Luca has apples. The other statements can be false."
 },
 {
  "n": 20,
  "topic": "Algebra & Word Problems",
  "q": "There is a single train track between X and Y. A train company wants one train to leave from X and one train to leave from Y at the same time every day. At constant speed a train needs 180 minutes from X to Y and 60 minutes from Y to X. The company wants to build a short double track so that the trains do not crash. Where should it be?",
  "image": "kangaroo56-2021/q20.png",
  "imageWidth": 713,
  "options": [
   "Track (A)",
   "Track (B)",
   "Track (C)",
   "Track (D)",
   "Track (E)"
  ],
  "answer": "B",
  "idea": "Where do they meet?",
  "how": "The double track must be where the trains meet. The faster train has gone further by then.",
  "steps": [
   "$180$ minutes and $60$ minutes: the train from Y is $180 \\div 60 = 3$ times as fast.",
   "When they meet, the train from X has gone $1$ part and the train from Y $3$ parts. So they meet after a quarter of the way from X.",
   "The track in the picture has $6$ equal parts. A quarter of $6$ is $1\\frac{1}{2}$ parts."
  ],
  "remember": "Speeds 1 : 3, so they share the way 1 : 3.",
  "solution": "The train from Y is $3$ times as fast. When they meet, the train from X has gone one quarter of the $6$ parts, which is $1.5$ parts. That is in the middle of the second part from X: picture B."
 },
 {
  "n": 21,
  "topic": "Logic & Patterns",
  "q": "Ann, Bob, Carina, Dan and Ed are sitting at a round table. Ann is not next to Bob, Dan is next to Ed, and Bob is not next to Dan. Which two people are sitting next to Carina?",
  "options": [
   "Ann and Bob",
   "Bob and Dan",
   "Dan and Ed",
   "Ed and Ann",
   "It is not possible to be certain"
  ],
  "answer": "A",
  "idea": "Put Dan and Ed down first",
  "how": "Draw five seats. Put down the two who sit next to each other, then use what is not allowed.",
  "steps": [
   "Dan and Ed sit side by side. Dan has another neighbour. It isn't Bob, so it is Ann or Carina.",
   "Suppose it is Carina. Then Ann and Bob get the last two seats, side by side. That isn't allowed.",
   "So Ann sits next to Dan. Bob can't sit next to Ann, so he sits next to Ed. Where is Carina?"
  ],
  "remember": "Place the pair that must be together first.",
  "solution": "If Carina were Dan's other neighbour, Ann and Bob would sit next to each other, which is not allowed. So Ann is next to Dan. Bob is not next to Ann, so he sits next to Ed, and Carina sits between Ann and Bob."
 },
 {
  "n": 22,
  "topic": "Algebra & Word Problems",
  "q": "Maurice asked the canteen chef for the recipe for his pancakes. Maurice has 6 eggs, 400 g flour, 0.5 liters of milk and 200 g butter. What is the largest number of pancakes he can make using this recipe?",
  "image": "kangaroo56-2021/q22.png",
  "imageWidth": 207,
  "options": [
   "6",
   "8",
   "10",
   "12",
   "15"
  ],
  "answer": "B",
  "idea": "Check every ingredient",
  "how": "The ingredient that runs out first decides. So for each ingredient, find how many pancakes it is enough for.",
  "steps": [
   "Flour: one pancake needs $50$ g. $400 \\div 50 = 8$ pancakes.",
   "Do the same for the eggs, the milk and the butter. They are enough for $24$, $12$ and $20$ pancakes.",
   "Which number is the limit?"
  ],
  "remember": "The ingredient that runs out first decides.",
  "solution": "One pancake needs $50$ g of flour, so $400$ g is enough for $8$. The eggs are enough for $24$, the milk for $12$ and the butter for $20$. So he can make $8$."
 },
 {
  "n": 23,
  "topic": "Geometry & Spatial",
  "q": "The picture at the top shows three gears with a black tooth on each. Which picture shows the correct position of the black teeth after the small gear has made a full turn clockwise?",
  "image": "kangaroo56-2021/q23.png",
  "imageWidth": 660,
  "options": [
   "Picture (A)",
   "Picture (B)",
   "Picture (C)",
   "Picture (D)",
   "Picture (E)"
  ],
  "answer": "A",
  "idea": "Neighbours turn the other way",
  "how": "Two gears that touch turn in opposite directions. And they always move on by the same number of teeth.",
  "steps": [
   "The small gear makes a full turn. So its black tooth is where it was at the start.",
   "Count the teeth of the small gear. The next gear moves on by just as many teeth, but anti-clockwise.",
   "The third gear moves on by the same number again, clockwise. Find the picture."
  ],
  "remember": "Gears that touch turn in opposite directions and move by the same number of teeth.",
  "solution": "After a full turn the black tooth of the small gear is where it was. The other two gears turn anti-clockwise and clockwise in turn, and each moves on by as many teeth as the small gear has. This gives picture A."
 },
 {
  "n": 24,
  "topic": "Logic & Patterns",
  "q": "Three pirates were asked how many coins and how many diamonds their friend Graybeard had. Each of the three told the truth about one of the two and lied about the other. Their answers were:\n• (1) He has 8 coins and 6 diamonds.\n• (2) He has 7 coins and 4 diamonds.\n• (3) He has 7 coins and 7 diamonds.\nWhat is the total number of coins and diamonds that Graybeard has?",
  "options": [
   "11",
   "12",
   "13",
   "14",
   "15"
  ],
  "answer": "C",
  "idea": "Test the number of coins",
  "how": "Each pirate is right about one thing and wrong about the other. Two pirates say the same number of coins. So test this number.",
  "steps": [
   "Suppose $7$ coins is wrong. Then pirates 2 and 3 are both right about the diamonds. But they say $4$ and $7$. That can't be.",
   "So he has $7$ coins.",
   "Pirate 1 says $8$ coins, that's wrong. So he is right about the diamonds. Add coins and diamonds."
  ],
  "remember": "Suppose one statement is true and look for a contradiction.",
  "solution": "If he had $8$ coins, pirates $2$ and $3$ would both have to be right about the diamonds, but they say different numbers. So pirates $2$ and $3$ are right about the $7$ coins. Pirate $1$ is wrong about the coins, so he is right about $6$ diamonds. Total $13$."
 },
 {
  "n": 25,
  "topic": "Geometry & Spatial",
  "q": "What is the smallest number of shaded squares that can be added to the diagram so that the whole diagram has four axes of symmetry?",
  "image": "kangaroo56-2021/q25.png",
  "imageWidth": 152,
  "options": [
   "1",
   "9",
   "12",
   "13",
   "21"
  ],
  "answer": "E",
  "idea": "Where must each square be copied?",
  "how": "An axis is a mirror. So every shaded square needs its mirror images on all four axes: up–down, left–right and the two diagonals.",
  "steps": [
   "Take one shaded square that doesn't lie on an axis. With all the mirrors, it appears in $8$ places.",
   "None of the three shaded squares lies on an axis. So in the end $3 \\times 8 = 24$ squares are shaded.",
   "$3$ of them are already there."
  ],
  "remember": "With four mirror lines, a square has up to 8 copies.",
  "solution": "Reflect each of the three shaded squares in all four axes. In the end $24$ squares are shaded. $3$ are there already, so $21$ must be added."
 },
 {
  "n": 26,
  "topic": "Algebra & Word Problems",
  "q": "An apple and an orange weigh as much as a pear and a peach. An apple and a pear weigh less than an orange and a peach. A pear and an orange weigh less than an apple and a peach. Which fruit is the heaviest?",
  "options": [
   "apple",
   "orange",
   "peach",
   "pear",
   "impossible to determine"
  ],
  "answer": "C",
  "idea": "Compare the sums",
  "how": "Write the sentences with letters: A, O, P (pear) and E (peach). Then add two of them to make things simpler.",
  "steps": [
   "A + P < O + E and P + O < A + E. Add both: A + P + P + O < O + E + A + E.",
   "A and O are on both sides, so take them away: P + P < E + E. The peach is heavier than the pear.",
   "A + O = P + E. Use this to compare the peach with the apple and with the orange in the same way."
  ],
  "remember": "Add or compare the facts until only two things are left.",
  "solution": "Add the two facts \"apple $+$ pear $<$ orange $+$ peach\" and \"pear $+$ orange $<$ apple $+$ peach\": twice the pear is less than twice the peach. Putting the equal sum into each fact also shows that the apple and the orange are lighter than the peach. The peach is the heaviest."
 },
 {
  "n": 27,
  "topic": "Algebra & Word Problems",
  "q": "Each shelf holds a total of 64 deciliters of apple juice. The bottles have three different sizes: large, medium and small. How many deciliters does a medium bottle contain?",
  "image": "kangaroo56-2021/q27.png",
  "imageWidth": 194,
  "options": [
   "3",
   "6",
   "8",
   "10",
   "14"
  ],
  "answer": "D",
  "idea": "Compare the shelves",
  "how": "All the shelves hold 64. So compare two shelves: what is different on them must be equally much.",
  "steps": [
   "Shelf 1: $3$ large and $4$ small. Shelf 2: $2$ large, $2$ medium and $3$ small. So $1$ large and $1$ small hold as much as $2$ medium.",
   "Three times this: $3$ large and $3$ small are $6$ medium. So shelf 1 is $6$ medium and $1$ small $= 64$.",
   "Shelf 3 is $4$ medium and $6$ small $= 64$. So $2$ medium are $5$ small, and shelf 1 is $15 + 1 = 16$ small. One small is $4$. Now find a medium one."
  ],
  "remember": "Compare two shelves with the same total: what is different must be equal.",
  "solution": "Shelf 1: $3$ large and $4$ small. Shelf 2: $2$ large, $2$ medium and $3$ small. Shelf 3: $4$ medium and $6$ small. From shelves 1 and 2, $1$ large and $1$ small equal $2$ medium. Doubling shelf 3 and comparing gives small $= 4$, medium $= 10$, large $= 16$. A medium bottle holds $10$ dl."
 },
 {
  "n": 28,
  "topic": "Number Theory & Arithmetic",
  "q": "In a group of 10 elves and trolls, each was given a token with a different number from 1 to 10. They were each asked what number was on their token, and all answered with a number from 1 to 10. The sum of the answers was 36. Each troll told a lie and each elf told the truth. What is the smallest number of trolls there could be?",
  "options": [
   "1",
   "3",
   "4",
   "5",
   "7"
  ],
  "answer": "B",
  "idea": "How much too small is the sum?",
  "how": "Find the sum if everybody told the truth. The difference must come from the lies. A few trolls with big numbers can take away the most.",
  "steps": [
   "$1 + 2 + \\ldots + 10 = 55$. The answers add up to $36$, so $19$ are missing.",
   "The troll with $10$ can say $1$: that's $9$ less. The troll with $9$ can say $1$: that's $8$ less. Two trolls take away at most $17$.",
   "$17$ isn't enough for $19$. How many trolls do you need?"
  ],
  "remember": "Find how much is missing and who can cause the most.",
  "solution": "The true sum is $55$, so the lies make it $19$ smaller. The troll with $10$ can take away at most $9$ and the one with $9$ at most $8$, together $17$. Two are not enough. Three trolls are: for example $9 + 8 + 2$."
 },
 {
  "n": 29,
  "topic": "Geometry & Spatial",
  "q": "A large cube has side length 7 cm. On each of its 6 faces, the two diagonals are drawn in red. The large cube is then cut into small cubes with side length 1 cm. How many small cubes will have at least one red line on them?",
  "options": [
   "54",
   "62",
   "70",
   "78",
   "86"
  ],
  "answer": "B",
  "idea": "One face first",
  "how": "Count the small squares with red on one face. Then be careful: a corner cube belongs to three faces, but it's only one cube.",
  "steps": [
   "Each diagonal crosses $7$ squares. They share the one in the middle: $7 + 7 - 1 = 13$ squares on one face.",
   "$4$ of these $13$ are corners. So each face has $9$ squares that aren't corners: $6 \\times 9 = 54$ cubes.",
   "Add the corner cubes of the big cube, each only once. It has $8$ corners."
  ],
  "remember": "Count one face, then take care of the pieces that belong to several faces.",
  "solution": "On each face the diagonals cross $7 + 7 - 1 = 13$ squares. Four of them are corners. The $8$ corner cubes are counted once, and each face has $9$ more: $8 + 6 \\times 9 = 62$."
 },
 {
  "n": 30,
  "topic": "Logic & Patterns",
  "q": "There are rectangular cards divided into four equal cells with different shapes: a square, a star, a circle and a triangle. Cards can be placed side by side only if the same shapes appear in touching cells. Nine cards are used to form a rectangle as shown. Which of the cards was definitely **not** used?",
  "image": "kangaroo56-2021/q30.png",
  "imageWidth": 618,
  "options": [
   "Card (A)",
   "Card (B)",
   "Card (C)",
   "Card (D)",
   "Card (E)"
  ],
  "answer": "E",
  "idea": "Go from card to card",
  "how": "Where two cards touch, the shapes are the same. So the first card tells you how its neighbours begin, and they tell you about the next ones.",
  "steps": [
   "The card to the right of the first one has a triangle above a square on its left side.",
   "The card below the first one has a star next to a square at its top.",
   "So the card in the middle has a square at its top left. To its right is a circle or a star, and below it is a circle or a triangle. Compare this with the choices that begin with a square."
  ],
  "remember": "Go from one card to the next and write down what is forced.",
  "solution": "Starting from the first card, the shapes on the common side are fixed for the next card, and each card has all four shapes. Writing down the possible cards for every place shows that A, B, C and D can occur, but E cannot."
 }
]);
