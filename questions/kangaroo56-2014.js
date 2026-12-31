addPaper("kangaroo56-2014", [
 {
  "n": 1,
  "topic": "Number Theory & Arithmetic",
  "q": "2014 is the current year. The sum of the digits of 2014 is equal to 7. After at least how many years the number of the year will have the sum of its digits equal to 7 again?",
  "options": [
   "18",
   "36",
   "90",
   "9",
   "990"
  ],
  "answer": "D",
  "idea": "Keep the first two digits",
  "how": "The next years all start with 20. So look only at the last two digits: they must add up to the rest of 7.",
  "steps": [
   "$2 + 0 = 2$, so the last two digits must add up to $7 - 2 = 5$.",
   "After $14$, the next two-digit number with digit sum $5$ is $23$ (you get it by one ten more and one unit less).",
   "So the year is $2023$. How many years after $2014$ is that?"
  ],
  "remember": "Keep the front digits and look for the next possible ending.",
  "solution": "The last two digits must add up to $5$. After $14$ comes $23$, so the year is $2023$. That is $2023 - 2014 = 9$ years later."
 },
 {
  "n": 2,
  "topic": "Algebra & Word Problems",
  "q": "A cake weighs 900 g. Paul cuts it in 4 pieces. The biggest piece is as heavy as the 3 others weigh altogether. What is the weight of the biggest piece?",
  "options": [
   "250 g",
   "300 g",
   "400 g",
   "450 g",
   "600 g"
  ],
  "answer": "D",
  "idea": "One piece equals the rest",
  "how": "The biggest piece weighs as much as all the rest. So the cake is split into two equal halves.",
  "steps": [
   "Put the biggest piece on one side and the three others on the other side. Both sides weigh the same.",
   "So the biggest piece is half of $900$ g."
  ],
  "remember": "If one part equals all the rest, it is half of the whole.",
  "solution": "The biggest piece equals the other three together, so it is half of the cake: $900 \\div 2 = 450$ g."
 },
 {
  "n": 3,
  "topic": "Geometry & Spatial",
  "q": "Two large rings, one grey and one white, are linked. Peter is in front of the rings and sees the picture at the top. Paul is behind the rings. What does he see?",
  "image": "kangaroo56-2014/q3.png",
  "imageWidth": 760,
  "options": [
   "Picture (A)",
   "Picture (B)",
   "Picture (C)",
   "Picture (D)",
   "Picture (E)"
  ],
  "answer": "D",
  "idea": "Behind means mirrored",
  "how": "From behind, two things change: left and right are swapped, and what was in front is now at the back.",
  "steps": [
   "For Peter the grey ring is on the right. So for Paul it is on the left. Cross out the pictures where it is on the right.",
   "At the upper crossing Peter sees white in front of grey. From behind it is the other way: grey is in front of white.",
   "At the lower crossing it is the opposite: Paul sees white in front. Find the picture with both."
  ],
  "remember": "From behind, left and right change places, and so do front and back.",
  "solution": "For Paul the grey ring is on the left. At the upper crossing Peter sees white in front of grey, so Paul sees grey in front there. At the lower crossing Paul sees white in front. That is picture D."
 },
 {
  "n": 4,
  "topic": "Number Theory & Arithmetic",
  "q": "In this addition some of the digits have been replaced by stars. What is the sum of the missing digits?\n$$\\begin{array}{r}1 \\ast 2\\\\ 1 \\ast 3\\\\ +\\;1 \\ast 4\\\\ \\hline 3\\,0\\,9\\end{array}$$",
  "options": [
   "0",
   "1",
   "2",
   "3",
   "10"
  ],
  "answer": "A",
  "idea": "Leave out the hidden digits first",
  "how": "Add only the digits you can see. Compare with the result, and you know what the stars must add.",
  "steps": [
   "Put $0$ in place of each star: $102 + 103 + 104 = 309$.",
   "The result in the question is $309$ too. So how much can the stars add?"
  ],
  "remember": "Put in what you know first and see what is missing.",
  "solution": "$102 + 103 + 104 = 309$ already. So all the hidden digits are $0$, and their sum is $0$."
 },
 {
  "n": 5,
  "topic": "Number Theory & Arithmetic",
  "q": "What is the difference of the smallest 5-digit number and the largest 4-digit number?",
  "options": [
   "1",
   "10",
   "1111",
   "9000",
   "9900"
  ],
  "answer": "A",
  "idea": "Write both numbers down",
  "how": "Write both numbers down and look at them. For the smallest number use small digits, for the largest use nines.",
  "steps": [
   "The smallest number with 5 digits is $10000$.",
   "The largest number with 4 digits is $9999$. Now subtract."
  ],
  "remember": "Write both numbers down. Big words can hide an easy question.",
  "solution": "The smallest 5-digit number is $10000$ and the largest 4-digit number is $9999$. The difference is $1$."
 },
 {
  "n": 6,
  "topic": "Geometry & Spatial",
  "q": "A square of perimeter 48 is cut into 2 pieces to make a rectangle (see picture). What is the perimeter of the rectangle?",
  "image": "kangaroo56-2014/q6.png",
  "imageWidth": 260,
  "options": [
   "24",
   "30",
   "48",
   "60",
   "72"
  ],
  "answer": "D",
  "idea": "Find the side first",
  "how": "From the perimeter of the square you get its side. Then see in the picture how long and how high the new rectangle is.",
  "steps": [
   "The square has $4$ equal sides: $48 \\div 4 = 12$.",
   "The square is cut into two halves, and they lie next to each other. So the rectangle is $12 + 12 = 24$ long and $12 \\div 2 = 6$ high.",
   "Perimeter $= 2 \\times (24 + 6)$."
  ],
  "remember": "From the perimeter get the side, then build the new shape.",
  "solution": "The side of the square is $48 \\div 4 = 12$. The rectangle is $24$ long and $6$ high, so its perimeter is $2 \\times (24 + 6) = 60$."
 },
 {
  "n": 7,
  "topic": "Algebra & Word Problems",
  "q": "Katrin has 38 matches. She builds a triangle and a square, using all the matches. Each side of the triangle consists of 6 matches. How many matches are in each side of the square?",
  "options": [
   "4",
   "5",
   "6",
   "7",
   "8"
  ],
  "answer": "B",
  "idea": "Triangle first",
  "how": "You know the triangle completely, so start there. What is left belongs to the square.",
  "steps": [
   "The triangle has $3$ sides with $6$ matches each: $3 \\times 6 = 18$ matches.",
   "For the square there are $38 - 18 = 20$ matches. Share them among $4$ sides."
  ],
  "remember": "Use up the part you know, then share the rest.",
  "solution": "The triangle uses $3 \\times 6 = 18$ matches. The square uses $38 - 18 = 20$, so each side has $20 \\div 4 = 5$."
 },
 {
  "n": 8,
  "topic": "Logic & Patterns",
  "q": "The pearl necklace in the picture contains dark grey pearls and shiny white pearls. Arno wants to have 5 of the dark grey pearls. He can only take pearls from the ends of the necklace, and so he has to take some of the white pearls also. What is the smallest number of white pearls Arno has to take?",
  "image": "kangaroo56-2014/q8.png",
  "imageWidth": 510,
  "options": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "answer": "B",
  "idea": "Try both ends",
  "how": "He can take from both ends. For each end, write how many white pearls he must take to get 1, 2, 3, ... dark ones. Then combine the ends.",
  "steps": [
   "From the left end, $2$ dark pearls cost him $1$ white pearl.",
   "From the right end, $3$ dark pearls cost him $2$ white pearls.",
   "Together these are $5$ dark pearls. How many white ones did he take?"
  ],
  "remember": "If you can take from two ends, make a list for each end and combine them.",
  "solution": "From the left: $2$ dark pearls cost $1$ white. From the right: $3$ dark pearls cost $2$ white. Together that is $5$ dark pearls with $3$ white ones. Every other way needs more."
 },
 {
  "n": 9,
  "topic": "Algebra & Word Problems",
  "q": "Harry took part in a broom flight contest of 5 laps. The table shows the times when Harry passed the starting point. Which lap took the shortest time?",
  "image": "kangaroo56-2014/q9.png",
  "imageWidth": 228,
  "options": [
   "First",
   "Second",
   "Third",
   "Fourth",
   "Fifth"
  ],
  "answer": "B",
  "idea": "Subtract neighbouring times",
  "how": "The table shows the time on the clock, not the time for a lap. To get the time for one lap, subtract two times that follow each other.",
  "steps": [
   "Lap 1: from the start to the first time in the table it took $31$ minutes.",
   "Lap 2 took $28$ minutes and lap 3 took $34$ minutes. Now find laps 4 and 5, and choose the shortest."
  ],
  "remember": "Time for one lap = later time − earlier time.",
  "solution": "The laps took $31, 28, 34, 35$ and $29$ minutes. The second lap was the shortest."
 },
 {
  "n": 10,
  "topic": "Algebra & Word Problems",
  "q": "Tom and Mary saw a bowl with candies. Tom took half of them at first, and then after a moment took 2 more. Mary then took half of the remaining ones. In the end there were 3 candies left. How many candies were there in the bowl in the beginning?",
  "options": [
   "14",
   "16",
   "18",
   "20",
   "22"
  ],
  "answer": "B",
  "idea": "Work backwards",
  "how": "You know the end, so go backwards and undo each step. The opposite of \"took half\" is \"double\", the opposite of \"took 2\" is \"add 2\".",
  "steps": [
   "Mary took half and $3$ were left. So before Mary there were $3 \\times 2 = 6$.",
   "Before Tom took his extra $2$, there were $6 + 2 = 8$.",
   "Tom had first taken half of all the candies, and $8$ were left. Double it."
  ],
  "remember": "If you know the end, go backwards and undo each step.",
  "solution": "Before Mary there were $3 \\times 2 = 6$. Before Tom's extra $2$ there were $8$. Tom had taken half, so there were $8 \\times 2 = 16$."
 },
 {
  "n": 11,
  "topic": "Geometry & Spatial",
  "q": "Which tile must be added to the picture so that the white area is as large as the black area?",
  "image": "kangaroo56-2014/q11.png",
  "imageWidth": 369,
  "options": [
   "Tile (A)",
   "Tile (B)",
   "Tile (C)",
   "Tile (D)",
   "It is impossible"
  ],
  "answer": "E",
  "idea": "Count half tiles",
  "how": "Measure the areas in tiles. A tile that is half black and half white gives half a tile to each colour.",
  "steps": [
   "Six tiles are half and half: $3$ tiles of black and $3$ tiles of white. Two tiles are all white.",
   "So now black has $3$ and white has $3 + 2 = 5$. With the last tile there are $9$ tiles, so each colour needs $4\\frac{1}{2}$.",
   "Even a completely black tile adds only $1$ to black. Is that enough?"
  ],
  "remember": "Two half pieces make a whole one. Compare the areas in halves.",
  "solution": "The six half-black tiles give black $3$ and white $3$. The two white tiles make white $5$. Black needs to reach $4\\frac{1}{2}$, but one more tile can only bring it to $4$. It is impossible."
 },
 {
  "n": 12,
  "topic": "Geometry & Spatial",
  "q": "Henry and John started walking from the same point. Henry went 1 km north, 2 km west, 4 km south and finally 1 km west. John went 1 km east, 4 km south and 4 km west. Which of the following must be the final part of his walk in order to reach the same point as Henry?",
  "options": [
   "He has already reached the same point",
   "1 km north",
   "1 km north-west",
   "More than 1 km north-west",
   "1 km west"
  ],
  "answer": "B",
  "idea": "Use a map",
  "how": "Only the end point matters, not the way. For each boy, find how far south and how far west he is at the end.",
  "steps": [
   "Henry: $1$ north and $4$ south is $3$ km south. $2$ west and $1$ west is $3$ km west.",
   "John: $4$ km south. $1$ east and $4$ west is $3$ km west.",
   "Both are $3$ km west. John is at $4$ km south and Henry at $3$ km south. Which way must John still go?"
  ],
  "remember": "Work out where each one ends: how far south and how far west.",
  "solution": "Henry ends $3$ km south and $3$ km west of the start. John ends $4$ km south and $3$ km west. John must still walk $1$ km north."
 },
 {
  "n": 13,
  "topic": "Algebra & Word Problems",
  "q": "At the summer camp, 7 pupils eat ice cream every day, 9 pupils eat ice cream every second day and the rest of the pupils don't eat ice cream at all. Yesterday, 13 pupils had ice cream. How many pupils will eat ice cream today?",
  "options": [
   "7",
   "8",
   "9",
   "10",
   "It cannot be determined"
  ],
  "answer": "D",
  "idea": "Every day and every second day",
  "how": "The 7 daily pupils eat ice cream every day. The other 9 take turns: whoever had one yesterday has none today.",
  "steps": [
   "Yesterday $13$ pupils had ice cream, and $7$ of them are the daily ones. So $13 - 7 = 6$ of the \"every second day\" pupils had one.",
   "There are $9$ such pupils, so today it's the turn of the other $9 - 6 = 3$. Add the daily ones."
  ],
  "remember": "\"Every second day\": those who did not come yesterday come today.",
  "solution": "Yesterday $13 - 7 = 6$ of the every-second-day pupils had ice cream. Today the other $3$ have it, plus the $7$ daily ones: $10$."
 },
 {
  "n": 14,
  "topic": "Logic & Patterns",
  "q": "Kangaroos A, B, C, D and E are sitting in that order, clockwise, around a circular table. Exactly when the bell rings, each kangaroo but one exchanges its position with a neighbour. The resulting positions, clockwise and starting with A, are A, E, B, D, C. Which kangaroo did not move?",
  "options": [
   "Kangaroo A",
   "Kangaroo B",
   "Kangaroo C",
   "Kangaroo D",
   "Kangaroo E"
  ],
  "answer": "B",
  "idea": "Compare neighbours",
  "how": "One kangaroo stays, so the other four change places in two pairs of neighbours. Suppose one kangaroo stays and test it.",
  "steps": [
   "The circle is A, B, C, D, E and back to A. Suppose A stays: then B and C swap, D and E swap. You get A, C, B, E, D. That's wrong.",
   "The new order is A, E, B, D, C. There, C and D have changed places, and so have A and E (they are neighbours in the circle).",
   "So the pairs are C–D and A–E. Who is left?"
  ],
  "remember": "In swaps, compare who sits next to whom before and after.",
  "solution": "Suppose B stays. Then C swaps with D, and E swaps with A. The circle A, B, C, D, E becomes E, B, D, C, A. Starting from A and going clockwise: A, E, B, D, C. That matches, so B did not move."
 },
 {
  "n": 15,
  "topic": "Geometry & Spatial",
  "q": "A square can be formed using four of these five pieces. Which one will not be used?",
  "image": "kangaroo56-2014/q15.png",
  "imageWidth": 648,
  "options": [
   "Piece A",
   "Piece B",
   "Piece C",
   "Piece D",
   "Piece E"
  ],
  "answer": "B",
  "idea": "Bumps fit into dents",
  "how": "Where two pieces meet inside the square, a bump must fit into a dent. So the number of bumps and dents must be equal.",
  "steps": [
   "Pieces D and E have only one curved edge each. Their other inner edges are straight and fit only to each other, so both D and E are used.",
   "D has one bump and E has one dent. So the other two pieces must also have as many bumps as dents together.",
   "A has two dents and C has two bumps, so they balance. Which piece is left over?"
  ],
  "remember": "In a jigsaw, each bump needs a dent. Count them.",
  "solution": "Pieces D and E each have a straight inner edge that must meet the other's, so both are used. D has one bump and E one dent. The other two pieces must balance: A has two dents and C has two bumps. B is not used."
 },
 {
  "n": 16,
  "topic": "Number Theory & Arithmetic",
  "q": "A natural number has three digits. When we multiply the digits we get 135. What result do we get if we add the digits?",
  "options": [
   "14",
   "15",
   "16",
   "17",
   "18"
  ],
  "answer": "D",
  "idea": "Break 135 into factors",
  "how": "Break 135 into factors. Then look for three factors that are digits, so none is bigger than 9.",
  "steps": [
   "$135$ ends in $5$, so divide by $5$: $135 = 5 \\times 27$.",
   "$27$ isn't a digit, so split it: $27 = 3 \\times 9$. The digits are $5$, $3$ and $9$. Add them."
  ],
  "remember": "Split a product into single digits, starting with the largest prime.",
  "solution": "$135 = 5 \\times 3 \\times 9$, and this is the only way with three digits. The sum is $5 + 3 + 9 = 17$."
 },
 {
  "n": 17,
  "topic": "Algebra & Word Problems",
  "q": "In a restaurant there are 16 tables, each having either 3, 4 or 6 chairs. Together, the tables having 3 or 4 chairs can accommodate 36 people. Knowing that the restaurant can accommodate 72 people, how many tables are there with 3 chairs?",
  "options": [
   "4",
   "5",
   "6",
   "7",
   "8"
  ],
  "answer": "A",
  "idea": "Tables with 6 chairs first",
  "how": "First find the tables with 6 chairs. Then pretend that all the other tables have 4 chairs and see how many chairs are too many.",
  "steps": [
   "At the tables with $6$ chairs sit $72 - 36 = 36$ people. That's $36 \\div 6 = 6$ tables.",
   "So $16 - 6 = 10$ tables have $3$ or $4$ chairs, for $36$ people.",
   "If all $10$ had $4$ chairs, there would be $40$ chairs. That's $4$ too many, and each table with $3$ chairs saves one."
  ],
  "remember": "Find the group you know everything about first.",
  "solution": "The 6-chair tables seat $72 - 36 = 36$ people, so there are $6$ of them. The other $10$ tables seat $36$. If all had $4$ chairs they would seat $40$. That is $4$ too many, so $4$ tables have $3$ chairs."
 },
 {
  "n": 18,
  "topic": "Geometry & Spatial",
  "q": "The points A, B, C, D, E, F are on a straight line in that order. We know that AF = 35, AC = 12, BD = 11, CE = 12 and DF = 16. What is the distance BE?",
  "options": [
   "13",
   "14",
   "15",
   "16",
   "17"
  ],
  "answer": "D",
  "idea": "Put the points on a ruler",
  "how": "Draw the line and use it like a ruler with A at 0. Then every distance gives you the place of one more point.",
  "steps": [
   "A is at $0$, C at $12$ and F at $35$.",
   "CE is $12$, so E is at $12 + 12 = 24$. DF is $16$, so D is at $35 - 16 = 19$.",
   "BD is $11$, so B is at $19 - 11 = 8$. Now find the distance from B to E."
  ],
  "remember": "Draw a number line and put the first point at 0.",
  "solution": "With A at $0$: C is at $12$, E at $12 + 12 = 24$, F at $35$, D at $35 - 16 = 19$ and B at $19 - 11 = 8$. So $BE = 24 - 8 = 16$."
 },
 {
  "n": 19,
  "topic": "Number Theory & Arithmetic",
  "q": "Parisa set her stones in groups on the desk. After she arranged the stones in groups of 3, she found that there were 2 stones left. Then she arranged the stones in groups of 5, and again there were 2 stones left. At least how many more stones does she need so that there won't be any left when she arranges them in groups of 3 and in groups of 5?",
  "options": [
   "3",
   "1",
   "4",
   "10",
   "13"
  ],
  "answer": "E",
  "idea": "Same remainder twice",
  "how": "The remainder is 2 both times. So take away 2 stones, and what is left can be divided by 3 and by 5.",
  "steps": [
   "A number that can be divided by $3$ and by $5$ is a multiple of $15$.",
   "So she has $2$ stones more than a multiple of $15$, for example $17$.",
   "How many stones are missing from $17$ to the next multiple of $15$, which is $30$?"
  ],
  "remember": "Same remainder: the number is that remainder more than a common multiple.",
  "solution": "The number is $2$ more than a multiple of $15$. To reach the next multiple of $15$ she needs $15 - 2 = 13$ more stones."
 },
 {
  "n": 20,
  "topic": "Logic & Patterns",
  "q": "The faces of a cube are numbered 1, 2, 3, 4, 5, and 6. The faces 1 and 6 have a common edge. The same is true for faces 1 and 5, faces 1 and 2, faces 6 and 5, faces 6 and 4, and faces 6 and 2. Which number is on the face opposite the one with number 4?",
  "options": [
   "1",
   "2",
   "3",
   "5",
   "It cannot be determined"
  ],
  "answer": "A",
  "idea": "Who are the neighbours of 6?",
  "how": "On a cube, each face touches four others. The only one it doesn't touch is the opposite face.",
  "steps": [
   "Face $6$ touches $1$, $5$, $4$ and $2$. The only number left is $3$, so $3$ is opposite $6$.",
   "Because $3$ and $6$ are opposite, $3$ touches all the other faces, also face $1$.",
   "So $1$ touches $6$, $5$, $2$ and $3$. Which face is left for the opposite side?"
  ],
  "remember": "On a cube, a face touches four others. The one it doesn't touch is opposite.",
  "solution": "Face $6$ touches $1, 5, 4, 2$, so $3$ is opposite $6$. Face $1$ touches $6, 5, 2$ and also $3$ (because $3$ touches everything except $6$). So $1$ is opposite the only one left, $4$."
 },
 {
  "n": 21,
  "topic": "Geometry & Spatial",
  "q": "The 3 × 3 × 3 cube in the picture 1 is made of 27 small cubes. At least how many small cubes do you have to take away to see the result shown in the picture 2 when looking at the cube from the right, from above, and from the front?",
  "image": "kangaroo56-2014/q21.png",
  "imageWidth": 246,
  "options": [
   "4",
   "5",
   "6",
   "7",
   "9"
  ],
  "answer": "D",
  "idea": "Three tunnels",
  "how": "To see through the cube, you must take away a whole row of 3 small cubes. You need three rows, and the rows share some cubes.",
  "steps": [
   "The row from front to back has $3$ cubes, and the row from right to left has $3$ cubes.",
   "These two rows cross in one cube. So together they need $3 + 3 - 1 = 5$ cubes.",
   "The row from top to bottom has $3$ cubes too, but one of them is already gone. Add the rest."
  ],
  "remember": "If you count things in rows that cross, don't count the crossing cubes twice.",
  "solution": "Each view needs a row of $3$ cubes removed. The rows for front and right cross in one cube of the top layer, so they use $3 + 3 - 1 = 5$ cubes. The row seen from above shares one cube with these, so it needs $2$ more. Total $7$."
 },
 {
  "n": 22,
  "topic": "Algebra & Word Problems",
  "q": "There are 5 songs: song A lasts 3 min, song B – 2 min 30 s, song C – 2 min, song D – 1 min 30 s, and song E – 4 min. These 5 songs are playing in the order A, B, C, D, E in a loop without any breaks. Andy left home when song C was starting to play. He returned home exactly one hour later. Which song was playing when Andy got home?",
  "options": [
   "Song A",
   "Song B",
   "Song C",
   "Song D",
   "Song E"
  ],
  "answer": "A",
  "idea": "Length of one loop",
  "how": "The songs repeat in a loop. Find how long one loop is. Full loops change nothing, so only the minutes left over matter.",
  "steps": [
   "One loop: $3 + 2\\frac{1}{2} + 2 + 1\\frac{1}{2} + 4 = 13$ minutes.",
   "$60 = 4 \\times 13 + 8$. So after $4$ loops song C starts again, and there are $8$ minutes left.",
   "C ends after $2$ minutes, D after $3\\frac{1}{2}$ and E after $7\\frac{1}{2}$ minutes. What is playing after $8$ minutes?"
  ],
  "remember": "For loops, use the remainder: take away the full loops first.",
  "solution": "One loop lasts $3 + 2.5 + 2 + 1.5 + 4 = 13$ minutes. $60 = 4 \\times 13 + 8$. Starting from C: C and D and E take $2 + 1.5 + 4 = 7.5$ minutes, so after $8$ minutes song A is playing."
 },
 {
  "n": 23,
  "topic": "Logic & Patterns",
  "q": "Dan entered the numbers 1 to 9 in the cells of a 3 × 3 table. He began by placing the numbers 1, 2, 3 and 4 as shown in the picture. It happened that for the number 5, the sum of the numbers in the adjacent cells (having a common side) is equal to 9. What is the sum of the numbers adjacent to the number 6?",
  "image": "kangaroo56-2014/q23.png",
  "imageWidth": 109,
  "options": [
   "14",
   "15",
   "17",
   "28",
   "29"
  ],
  "answer": "E",
  "idea": "Where can 5 go?",
  "how": "Look at the neighbours of 5: two corner numbers and the number in the middle. Their sum is only 9, so all three are small.",
  "steps": [
   "The corners already have $1, 2, 3, 4$. So the middle number is at least $6$.",
   "The two corners next to $5$ add up to at most $9 - 6 = 3$. So they are $1$ and $2$, and the middle number is $6$.",
   "The neighbours of $6$ are all the numbers on the sides: $5, 7, 8, 9$. Add them."
  ],
  "remember": "Begin with the number that has the strongest rule.",
  "solution": "The neighbours of $5$ include the middle cell, which is $6$ or more. So the two corners add up to at most $3$: they are $1$ and $2$, and the middle is $6$. The neighbours of $6$ are $5, 7, 8, 9$, with sum $29$."
 },
 {
  "n": 24,
  "topic": "Number Theory & Arithmetic",
  "q": "Trees grow on only one side of Park Avenue. There are 60 trees in total. Every second tree is a maple, and every third tree is either a linden or a maple. The remaining trees are birches. How many birches are there?",
  "options": [
   "10",
   "15",
   "20",
   "24",
   "30"
  ],
  "answer": "C",
  "idea": "Number the trees",
  "how": "Give the trees numbers from 1 to 60. The maples are the numbers in the 2 times table. Then look at the 3 times table.",
  "steps": [
   "Every second tree is a maple: $60 \\div 2 = 30$ maples.",
   "Every third tree: $3, 6, 9, 12, \\ldots$ are $20$ trees. Half of them ($6, 12, \\ldots$) are already maples, so $10$ are lindens.",
   "Take the maples and the lindens away from $60$."
  ],
  "remember": "Number the things in the row. Then \"every second\" and \"every third\" are easy to see.",
  "solution": "There are $30$ maples. Of the $20$ trees with numbers divisible by $3$, the $10$ even ones are maples and the $10$ odd ones are lindens. Birches: $60 - 30 - 10 = 20$."
 },
 {
  "n": 25,
  "topic": "Geometry & Spatial",
  "q": "Three equal rectangles are placed inside a square with side 24 cm, as shown in the diagram. What is the area of one rectangle?",
  "image": "kangaroo56-2014/q25.png",
  "imageWidth": 125,
  "options": [
   "24 cm²",
   "32 cm²",
   "36 cm²",
   "48 cm²",
   "72 cm²"
  ],
  "answer": "E",
  "idea": "Read the picture along two sides",
  "how": "The side of the square is 24 cm. Look in the picture which sides of the rectangles lie along it. This gives you the long side, then the short one.",
  "steps": [
   "Along the right side there are two long sides. So one long side is $24 \\div 2 = 12$ cm.",
   "Along the bottom there are one long side and two short sides: $12 + 2$ short sides $= 24$. So a short side is $12 \\div 2 = 6$ cm.",
   "Area of one rectangle: long side × short side."
  ],
  "remember": "Look along each side of the figure and write what makes up its length.",
  "solution": "Two long sides make the height: long side $= 12$ cm. Along the bottom one long and two short sides make $24$, so a short side is $(24 - 12) \\div 2 = 6$ cm. The area is $12 \\times 6 = 72$ cm²."
 },
 {
  "n": 26,
  "topic": "Algebra & Word Problems",
  "q": "The king and his messengers are travelling from the castle to the summer palace at a speed of 5 km/h. Every hour, the king sends a messenger back to the castle, who travels at a speed of 10 km/h. What is the time interval between any two consecutive messengers arriving at the castle?",
  "options": [
   "30 min",
   "60 min",
   "75 min",
   "90 min",
   "120 min"
  ],
  "answer": "D",
  "idea": "Follow two messengers",
  "how": "Take two messengers and work out when each one arrives at the castle. The difference is the answer.",
  "steps": [
   "The first one leaves after $1$ hour. The king is then $5$ km away. The messenger rides $10$ km in an hour, so he needs half an hour. He arrives after $1\\frac{1}{2}$ hours.",
   "The second one leaves after $2$ hours, $10$ km from the castle. He needs $1$ hour.",
   "So he arrives after $3$ hours. How many minutes are there between $1\\frac{1}{2}$ and $3$ hours?"
  ],
  "remember": "Follow two examples and compare their times.",
  "solution": "The first is $5$ km away after $1$ h and needs $\\frac{1}{2}$ h: he arrives after $1.5$ h. The second is $10$ km away after $2$ h and needs $1$ h: he arrives after $3$ h. The time between arrivals is $1.5$ h $= 90$ min."
 },
 {
  "n": 27,
  "topic": "Number Theory & Arithmetic",
  "q": "There were 3 one-digit numbers on the blackboard. Ali added them up, and got 15. Then he erased one of the numbers and wrote the number 3 in its place. Then Reza multiplied the three numbers on the blackboard and got 36. What are the possibilities for the number that Ali erased?",
  "options": [
   "Either 6 or 7",
   "Either 7 or 8",
   "Only 6",
   "Only 7",
   "Only 8"
  ],
  "answer": "B",
  "idea": "Go back from 36",
  "how": "Go backwards from the product 36. The number 3 is one factor, so you can find the other two numbers. Then use the sum 15.",
  "steps": [
   "The other two numbers multiply to $36 \\div 3 = 12$.",
   "One-digit numbers with the product $12$: $2$ and $6$, or $3$ and $4$.",
   "The erased number and these two add up to $15$. So take $2 + 6$ away from $15$, and then $3 + 4$."
  ],
  "remember": "Go back from the last fact, and list the pairs.",
  "solution": "The other two numbers have product $36 \\div 3 = 12$, so they are $2, 6$ or $3, 4$. The erased number was $15 - 8 = 7$ or $15 - 7 = 8$."
 },
 {
  "n": 28,
  "topic": "Algebra & Word Problems",
  "q": "Rabbit Vasya loves cabbages and carrots. In a day, he eats either 9 carrots, or 2 cabbages, or 1 cabbage and 4 carrots. But some days he only eats grass. Over the last 10 days, Vasya ate a total of 30 carrots and 9 cabbages. On how many of these 10 days did he eat only grass?",
  "options": [
   "0",
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": "C",
  "idea": "Which days gave the carrots?",
  "how": "Carrots come only in groups of 9 or 4. So first find how to make 30 from nines and fours.",
  "steps": [
   "Try one after another: $30 - 9 = 21$ isn't a multiple of $4$, but $30 - 18 = 12$ is. So $2$ days with $9$ carrots and $3$ days with $4$ carrots.",
   "On each of those $3$ days he also ate $1$ cabbage: $3$ cabbages. The other $9 - 3 = 6$ cabbages were eaten two a day, on $3$ days.",
   "Add up these days: $2 + 3 + 3$. The rest of the $10$ days he ate grass."
  ],
  "remember": "Find the few ways to make the difficult number first.",
  "solution": "$30 = 9 + 9 + 4 + 4 + 4$ is the only way. So $2$ days with $9$ carrots and $3$ days with $1$ cabbage and $4$ carrots. The other $6$ cabbages take $3$ days. That is $8$ days, so on $2$ days he ate only grass."
 },
 {
  "n": 29,
  "topic": "Logic & Patterns",
  "q": "In Fabuland, every sunny day is immediately preceded by two consecutive rainy days. Also, the fifth day after any rainy day is again rainy. It is sunny today. For at most how many consecutive days can we predict the weather with certainty?",
  "options": [
   "1 day",
   "2 days",
   "4 days",
   "We cannot predict even one day ahead",
   "We can predict the weather every day from here on"
  ],
  "answer": "C",
  "idea": "What must be true for tomorrow?",
  "how": "Use the two rules on every day, one after another. A sunny day needs two rainy days before it, and five days after a rainy day it rains again.",
  "steps": [
   "Tomorrow can't be sunny, because the day before it (today) is sunny. The same is true for the day after tomorrow. So days $1$ and $2$ are rainy.",
   "Yesterday and the day before were rainy. Five days later it rains again: these are days $4$ and $3$.",
   "Day $5$ is five days after today, but today is sunny. So the rule says nothing about it. How many days are certain?"
  ],
  "remember": "Ask for each day: is it possible that it is sunny?",
  "solution": "A sunny day needs two rainy days before it, so days $1$ and $2$ from now are rainy. Yesterday and the day before were rainy, so days $4$ and $3$ from now are rainy. Day $5$ is the fifth day after today, which is sunny, so nothing is certain. We can predict $4$ days."
 },
 {
  "n": 30,
  "topic": "Algebra & Word Problems",
  "q": "Granny has 10 grandchildren. Alice is the eldest. One day, Granny notices that her grandchildren all have different ages. If the sum of her grandchildren's ages is 180, what is the youngest Alice could be?",
  "options": [
   "19",
   "20",
   "21",
   "22",
   "23"
  ],
  "answer": "E",
  "idea": "Ages as close together as possible",
  "how": "Alice is as young as possible when the other nine are as close below her as possible: ages in a row, each one year less.",
  "steps": [
   "If Alice is $n$, the others are at most $n - 1, n - 2, \\ldots, n - 9$. All together at most $10 \\times n - 45$.",
   "This must reach $180$. Try $n = 22$: $220 - 45 = 175$. That's not enough.",
   "Try the next number."
  ],
  "remember": "To keep the largest small, make all the others as close to it as possible.",
  "solution": "If Alice is $n$, the ages add up to at most $10n - 45$. This must be at least $180$, so $10n \\ge 225$ and $n$ is at least $23$. With $n = 23$ the sum can be lowered from $185$ to $180$, so $23$ works."
 }
]);
