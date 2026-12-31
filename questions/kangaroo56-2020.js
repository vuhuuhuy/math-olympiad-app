addPaper("kangaroo56-2020", [
 {
  "n": 1,
  "topic": "Logic & Patterns",
  "q": "A large square is made up of smaller white and grey squares, as shown at the top. What does it look like if the white and grey squares are interchanged?",
  "image": "kangaroo56-2020/q1.png",
  "imageWidth": 685,
  "options": [
   "Square (A)",
   "Square (B)",
   "Square (C)",
   "Square (D)",
   "Square (E)"
  ],
  "answer": "D",
  "idea": "Swap one row at a time",
  "how": "Go row by row. Every white square becomes grey and every grey one becomes white.",
  "steps": [
   "Look only at the first row. After swapping, just the third square is grey. Cross out the pictures where it's different.",
   "Now the second row: after swapping, the first and the fourth square are grey. Check the pictures that are left."
  ],
  "remember": "Check one row at a time and cross out what doesn't fit.",
  "solution": "The rows of the large square, with colours swapped, have grey squares in these places: row 1: third; row 2: first and fourth; row 3: first and second; row 4: third and fourth. That is picture D."
 },
 {
  "n": 2,
  "topic": "Algebra & Word Problems",
  "q": "As Amira walks from Atown to Betown she passes the five signposts shown. One of them is wrong. Which one?",
  "image": "kangaroo56-2020/q2.png",
  "imageWidth": 760,
  "options": [
   "Signpost (A)",
   "Signpost (B)",
   "Signpost (C)",
   "Signpost (D)",
   "Signpost (E)"
  ],
  "answer": "D",
  "idea": "The total distance never changes",
  "how": "The way from Atown to Betown always has the same length. So the two distances on each sign must have the same sum.",
  "steps": [
   "Add the two numbers on the first sign: $11$.",
   "Do the same for the other signs. One sum isn't $11$."
  ],
  "remember": "Look for something that must stay the same.",
  "solution": "The two distances on a sign add up to the distance from Atown to Betown. The sums are $11, 11, 11, 13, 11$. The fourth sign is wrong."
 },
 {
  "n": 3,
  "topic": "Geometry & Spatial",
  "q": "The pictures show five pieces of transparent film. Flora folded one of them along the dotted lines and got the result shown at the top. Which piece did Flora fold?",
  "image": "kangaroo56-2020/q3.png",
  "imageWidth": 725,
  "options": [
   "Piece (A)",
   "Piece (B)",
   "Piece (C)",
   "Piece (D)",
   "Piece (E)"
  ],
  "answer": "E",
  "idea": "Folding makes a mirror image",
  "how": "Folding a part over shows it like in a mirror. So before folding, the letter on that part must be the mirror image of F.",
  "steps": [
   "The left square is folded to the right, over a line that stands upright. So there F must be mirrored left to right.",
   "The bottom square is folded up, over a lying line. So there F must be mirrored top to bottom.",
   "Find the piece where both are right."
  ],
  "remember": "Folding turns a picture into its mirror image.",
  "solution": "After folding, all three letters must lie exactly on the F. So the left square must show F mirrored in the vertical line, and the lower square must show F mirrored in the horizontal line. That is piece E."
 },
 {
  "n": 4,
  "topic": "Algebra & Word Problems",
  "q": "Mikas wants to bake 24 muffins for his birthday party. To bake six muffins two eggs are needed. Eggs are sold in boxes of six. How many boxes does Mikas need to buy?",
  "options": [
   "1",
   "2",
   "3",
   "4",
   "8"
  ],
  "answer": "B",
  "idea": "Eggs first",
  "how": "Go step by step: from muffins to eggs, then from eggs to boxes. Boxes can't be cut, so round up.",
  "steps": [
   "$24 \\div 6 = 4$, so he needs the recipe $4$ times: $4 \\times 2 = 8$ eggs.",
   "One box has $6$ eggs. Is one box enough for $8$?"
  ],
  "remember": "Find how many times you need the recipe. Then round up to whole boxes.",
  "solution": "$24$ muffins are $4$ times the recipe, so he needs $8$ eggs. One box has $6$, so he needs $2$ boxes."
 },
 {
  "n": 5,
  "topic": "Algebra & Word Problems",
  "q": "A dog and a cat run in the park along the path marked by the thick black line. The dog starts from $P$ at the same time as the cat starts from $K$. The dog runs three times as fast as the cat. At which point do they meet?",
  "image": "kangaroo56-2020/q5.png",
  "imageWidth": 223,
  "options": [
   "At $A$",
   "At $B$",
   "At $C$",
   "At $D$",
   "At $E$"
  ],
  "answer": "E",
  "idea": "Share the path 3 : 1",
  "how": "The dog is three times as fast. So when they meet, the dog has run 3 parts of the path and the cat 1 part. The cat has run a quarter.",
  "steps": [
   "Count the whole path: $16$ sides and $4$ diagonals.",
   "A quarter of that is $4$ sides and $1$ diagonal.",
   "Start at K and go this way in the direction of the cat."
  ],
  "remember": "Speeds 3 : 1 in the same time means ways 3 : 1.",
  "solution": "The path has $16$ sides and $4$ diagonals. The cat runs one quarter: $4$ sides and $1$ diagonal. From K she goes down $4$ sides and along $1$ diagonal, which brings her to E."
 },
 {
  "n": 6,
  "topic": "Number Theory & Arithmetic",
  "q": "Kim has several chains of length 5 and of length 7. By joining some of these chains one after the other, Kim has created a longer chain. Which number cannot be the length of this chain?",
  "options": [
   "10",
   "12",
   "13",
   "14",
   "15"
  ],
  "answer": "C",
  "idea": "Combine 5 and 7",
  "how": "Try to build each number from fives and sevens. If you take away the sevens, the rest must be a multiple of 5.",
  "steps": [
   "$10 = 5 + 5$ and $12 = 5 + 7$ work.",
   "$14 = 7 + 7$ and $15 = 5 + 5 + 5$ work too.",
   "Test the last one: take away $5$, or take away $7$. Can the rest be made?"
  ],
  "remember": "Try to build each number from the pieces you have.",
  "solution": "$10 = 5 + 5$, $12 = 5 + 7$, $14 = 7 + 7$, $15 = 5 + 5 + 5$. For $13$: $13 - 7 = 6$ and $13 - 5 = 8$ do not work. So $13$ is impossible."
 },
 {
  "n": 7,
  "topic": "Algebra & Word Problems",
  "q": "Maria has 10 sheets of paper. She cuts some of the sheets into five parts each. After that Maria has 22 pieces in total. How many sheets did she cut?",
  "options": [
   "3",
   "2",
   "6",
   "7",
   "8"
  ],
  "answer": "A",
  "idea": "What does one cut sheet add?",
  "how": "Look at what happens when she cuts one sheet: one piece disappears and five new ones come. So she has 4 more.",
  "steps": [
   "She had $10$ and now has $22$. That's $12$ pieces more.",
   "Each cut sheet gives $4$ more. How many sheets give $12$ more?"
  ],
  "remember": "Ask how many **more** pieces one cut gives.",
  "solution": "Each cut sheet adds $4$ pieces. She has $22 - 10 = 12$ more, so she cut $12 \\div 4 = 3$ sheets."
 },
 {
  "n": 8,
  "topic": "Logic & Patterns",
  "q": "Cindy colours each region of the pattern below either red, grey or yellow so that adjacent regions have different colours. She has already coloured the outer region grey. How many regions of the completed pattern are coloured grey?",
  "image": "kangaroo56-2020/q8.png",
  "imageWidth": 159,
  "options": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "answer": "B",
  "idea": "One after another",
  "how": "Go from the outside to the inside. A region that touches two different colours can only have the third one.",
  "steps": [
   "The outer region is grey. The next two regions touch it and each other. So one is red and one is yellow.",
   "The next region touches the red and the yellow one. So it must be grey again.",
   "Go on like this: every third region is grey. Count the grey ones."
  ],
  "remember": "If two neighbours are fixed, the next one has only one choice.",
  "solution": "The outer region is grey. The next two touch it and each other, so they are red and yellow. The next touches both, so it is grey. Going on like this, every third region is grey: regions $1$, $4$ and $7$. So $3$ regions."
 },
 {
  "n": 9,
  "topic": "Algebra & Word Problems",
  "q": "Four baskets contain 1, 4, 6 and 9 apples respectively. At least how many apples should be moved between the baskets to have the same number of apples in each basket?",
  "options": [
   "3",
   "4",
   "5",
   "6",
   "7"
  ],
  "answer": "C",
  "idea": "Find the fair share",
  "how": "First find how many apples each basket should have. Then count only the missing ones: each of them must be moved once.",
  "steps": [
   "There are $1 + 4 + 6 + 9 = 20$ apples in $4$ baskets, so $20 \\div 4 = 5$ in each.",
   "The basket with $1$ needs $4$ more, the one with $4$ needs $1$ more. The others have too many. So how many are moved?"
  ],
  "remember": "Find the fair share, then count only what is missing.",
  "solution": "There are $20$ apples, so each basket needs $5$. The baskets with $1$ and $4$ apples need $4 + 1 = 5$ more. So $5$ apples are moved."
 },
 {
  "n": 10,
  "topic": "Number Theory & Arithmetic",
  "q": "Three positive integers have product 12 (repetition of the factors is allowed). Which of the following numbers could not possibly be the sum of the three integers?",
  "options": [
   "7",
   "8",
   "9",
   "12",
   "14"
  ],
  "answer": "D",
  "idea": "List the ways",
  "how": "Write 12 as a product of three numbers in every possible way. Go in order and don't forget the 1.",
  "steps": [
   "With two ones: $1 \\times 1 \\times 12$, sum $14$.",
   "With one $1$: $1 \\times 2 \\times 6$, sum $9$, and $1 \\times 3 \\times 4$, sum $8$.",
   "Without a $1$: $2 \\times 2 \\times 3$, sum $7$. Which of the choices isn't there?"
  ],
  "remember": "List the products in order and don't forget the 1.",
  "solution": "The ways are $1, 1, 12$; $1, 2, 6$; $1, 3, 4$; $2, 2, 3$, with sums $14, 9, 8, 7$. The sum $12$ is not possible."
 },
 {
  "n": 11,
  "topic": "Number Theory & Arithmetic",
  "q": "The numbers from 1 to 10 have to be placed in the small circles, one in each circle. The numbers in any two neighbouring circles must have the same sum as the numbers in the two circles opposite them. Some of the numbers are already placed. What number belongs in the circle with the question mark?",
  "image": "kangaroo56-2020/q11.png",
  "imageWidth": 175,
  "options": [
   "3",
   "4",
   "6",
   "7",
   "8"
  ],
  "answer": "A",
  "idea": "Compare opposite circles",
  "how": "Compare the circles that lie opposite each other. The two sums can only be equal if the bigger number changes its side every time, always with the same difference.",
  "steps": [
   "$10$ is opposite $5$. The difference is $5$. So all opposite pairs have the difference $5$.",
   "The pairs are $1$ and $6$, $2$ and $7$, $3$ and $8$, $4$ and $9$, $5$ and $10$. In the next pair, the bigger number is on the other side.",
   "Find which pair isn't used yet: $8$ and $3$. Go around from the $5$ and see whether the bigger or the smaller number belongs at the question mark."
  ],
  "remember": "Equal sums mean equal differences between opposite circles.",
  "solution": "$10$ and $5$ are opposite and differ by $5$. For equal sums, each opposite pair differs by $5$, with the bigger number changing sides every time. The pairs are $1, 6$; $10, 5$; $4, 9$; $2, 7$. The last pair is $8, 3$. The question mark is $2$ places after $5$, where the smaller number belongs, so it is $3$."
 },
 {
  "n": 12,
  "topic": "Logic & Patterns",
  "q": "When Elise the bat leaves her cave, a digital clock shows 20:20. When she returns and is hanging upside down, she sees 20:20 on the clock again. How long has she been away from her cave?",
  "options": [
   "5 hours and 18 minutes",
   "3 hours and 40 minutes",
   "4 hours and 18 minutes",
   "4 hours and 42 minutes",
   "5 hours and 42 minutes"
  ],
  "answer": "E",
  "idea": "Turn the clock upside down",
  "how": "She hangs upside down. So turn the time she sees around by half a turn, and you get the real time.",
  "steps": [
   "Turn 20:20 upside down on paper. The $2$ stays a $2$ and the $0$ stays a $0$, but their order changes: 02:02.",
   "From 20:20 to midnight it's $3$ hours and $40$ minutes.",
   "From midnight to 02:02 it's $2$ hours and $2$ minutes. Add both."
  ],
  "remember": "Turn the paper around and read it. Then count the time over midnight.",
  "solution": "Upside down, $20{:}20$ is really $02{:}02$. From $20{:}20$ to midnight is $3$ h $40$ min, and then $2$ h $2$ min more: $5$ h $42$ min."
 },
 {
  "n": 13,
  "topic": "Algebra & Word Problems",
  "q": "A father is 36 years old and three of his children are 13, 6 and 4 years old. At least how many years have to pass so that the age of the father is definitely smaller than the sum of his children's ages?",
  "options": [
   "5",
   "6",
   "7",
   "13",
   "14"
  ],
  "answer": "C",
  "idea": "Who catches up?",
  "how": "Compare the father with all three children together. Each year the children's sum grows by 3 and the father by 1. So they catch up by 2 every year.",
  "steps": [
   "The children are $13 + 6 + 4 = 23$ years old together. The father is $36$, so $13$ more.",
   "After $6$ years they have caught up $12$. They are still $1$ behind.",
   "How many years do they need to be ahead?"
  ],
  "remember": "Look at how fast the gap closes each year.",
  "solution": "The children's sum is $23$, which is $13$ behind. Each year they gain $2$ on the father. After $6$ years they are still $1$ behind. After $7$ years they are ahead: $44$ against $43$."
 },
 {
  "n": 14,
  "topic": "Logic & Patterns",
  "q": "Mary has 10 white cubes, 9 grey cubes and 8 black cubes, all of the same size. She glues all these cubes together to build a big cube. One of the cubes below is the one she builds. Which one is it?",
  "image": "kangaroo56-2020/q14.png",
  "imageWidth": 760,
  "options": [
   "Cube (A)",
   "Cube (B)",
   "Cube (C)",
   "Cube (D)",
   "Cube (E)"
  ],
  "answer": "B",
  "idea": "What can you see?",
  "how": "Count what you can see in each picture. She can't show more cubes of a colour than she has. The hidden ones must be the rest.",
  "steps": [
   "In every picture you see $19$ of the $27$ cubes, so $8$ are hidden.",
   "She has $9$ grey and $8$ black. That's only $17$ cubes, so at least $2$ white ones must be visible. Cross out a picture with no white.",
   "Count the colours in the others: at most $10$ white, $9$ grey and $8$ black, and the hidden $8$ must fit too."
  ],
  "remember": "Count what you can see and compare with what you have.",
  "solution": "In B you see exactly $9$ grey and $10$ white cubes, and the $8$ hidden ones can be black. In A no white cube is visible, but $19$ visible cubes cannot be only grey and black, because there are only $17$. The other pictures do not match the numbers either."
 },
 {
  "n": 15,
  "topic": "Logic & Patterns",
  "q": "An elf and a troll meet. The troll always lies, while the elf always tells the truth. They both say exactly one of the following sentences: which one?",
  "options": [
   "You are telling the truth",
   "We both are telling the truth",
   "I always lie",
   "I am telling the truth",
   "One and only one of us is telling the truth"
  ],
  "answer": "D",
  "idea": "Test both speakers",
  "how": "Test each sentence twice: could the elf say it, and could the troll say it? The elf needs a true sentence, the troll a false one.",
  "steps": [
   "\"I always lie\": if the elf says it, it's false. So the elf can't say it.",
   "Do this for each sentence. For the troll, look for a sentence that is false when a liar says it.",
   "\"I am telling the truth\": the elf says it and it's true. The troll says it and it's false. Does it fit both?"
  ],
  "remember": "Test each sentence for the honest one and for the liar.",
  "solution": "\"I am telling the truth\" is true for the elf and a lie for the troll, so both can say it. The elf cannot say A, B or C. The troll cannot say E, because it is true."
 },
 {
  "n": 16,
  "topic": "Geometry & Spatial",
  "q": "The diagrams show five paths marked with a thick line. Which path is the shortest?",
  "image": "kangaroo56-2020/q16.png",
  "imageWidth": 760,
  "options": [
   "Path (A)",
   "Path (B)",
   "Path (C)",
   "Path (D)",
   "Path (E)"
  ],
  "answer": "C",
  "idea": "Large arcs are long",
  "how": "All the paths have the same straight parts, so forget them. Compare only the arcs: a bigger circle has a longer arc.",
  "steps": [
   "There are three sizes of circles. Give a quarter of the small circle the length $1$, of the middle one $2$ and of the large one $3$.",
   "Follow each path and add the numbers of its arcs. For path A you get $12$, for path B $11$.",
   "Do the same for C, D and E. Which one is the smallest?"
  ],
  "remember": "Skip the parts that are the same everywhere. Compare only the rest.",
  "solution": "Each path has $5$ equal straight parts. With quarter arcs worth $1, 2, 3$, the arcs add up to A $12$, B $11$, C $8$, D $12$, E $11$. Path C is the shortest."
 },
 {
  "n": 17,
  "topic": "Geometry & Spatial",
  "q": "Giorgio has two equal pieces of wire with the shape at the top. Which of the shapes below **cannot** be made by putting these two pieces together?",
  "image": "kangaroo56-2020/q17.png",
  "imageWidth": 760,
  "options": [
   "Shape (A)",
   "Shape (B)",
   "Shape (C)",
   "Shape (D)",
   "Shape (E)"
  ],
  "answer": "E",
  "idea": "Where is the middle?",
  "how": "Two equal pieces of wire are put together. So each shape must split in the middle into two pieces with the same form.",
  "steps": [
   "Measure the wire: its parts have the lengths $1, 2, 1, 1, 1$.",
   "In each shape, start at one end and follow the line for half of its length. Does it look like the wire (you may turn it or flip it)?",
   "Then check the other half. The part with length $2$ must be there in both halves."
  ],
  "remember": "Cut the line in the middle and compare the two halves.",
  "solution": "One wire has parts of length $1, 2, 1, 1, 1$. In A to D the line splits in the middle into two such pieces. In E one half has a side of length $2$, but the other half has only sides of length $1$, so E is impossible."
 },
 {
  "n": 18,
  "topic": "Geometry & Spatial",
  "q": "Amy glues six stickers onto the faces of a cube: a mouse, an elephant, a duck, a ladybug, a dog and a fly. The pictures show the cube in two different positions. Which sticker is on the face opposite the mouse?",
  "image": "kangaroo56-2020/q18.png",
  "imageWidth": 613,
  "options": [
   "Elephant",
   "Duck",
   "Ladybug",
   "Dog",
   "Fly"
  ],
  "answer": "D",
  "idea": "Use the ladybug",
  "how": "Find a sticker that you see in both pictures. It shows you how the cube was turned.",
  "steps": [
   "The ladybug is in both pictures. Look at its head and its tail.",
   "In the first picture the mouse is on the side of the ladybug's tail. In the second picture you see another animal at its head.",
   "The side at the head and the side at the tail are opposite each other."
  ],
  "remember": "Use the picture that is in both views to turn one into the other.",
  "solution": "In the first picture the mouse is at the ladybug's tail end. In the second, the dog is at its head end. Head end and tail end are opposite each other. So the dog is opposite the mouse."
 },
 {
  "n": 19,
  "topic": "Geometry & Spatial",
  "q": "Natalie wants to make 12 dolls out of a cube of modelling clay. At least how many cuts does she have to make in order to divide the cube into 12 equal parts?",
  "options": [
   "3",
   "4",
   "5",
   "6",
   "8"
  ],
  "answer": "B",
  "idea": "Cut in different directions",
  "how": "Cuts in different directions multiply the pieces. Break 12 into factors: one factor for each direction.",
  "steps": [
   "One cut gives $2$ layers, two parallel cuts give $3$ layers.",
   "$12 = 3 \\times 2 \\times 2$. So you need $2$ cuts in one direction, $1$ in the second and $1$ in the third.",
   "Three cuts give at most $2 \\times 2 \\times 2 = 8$ pieces, so that isn't enough. Add the cuts."
  ],
  "remember": "Cuts in different directions multiply the pieces.",
  "solution": "Two parallel cuts give $3$ slices. One cut in each of the other two directions gives $3 \\times 2 \\times 2 = 12$ pieces with $4$ cuts. Three cuts give at most $8$ pieces."
 },
 {
  "n": 20,
  "topic": "Logic & Patterns",
  "q": "The picture shows the friendships of the six girls Ann, Beatrice, Chloe, Diana, Elisabeth and Fiona. Each number is one of the girls, and each line joining two numbers is a friendship. Chloe, Diana and Fiona each have four friends. Beatrice is friends with only Chloe and Diana. Which number is Fiona?",
  "image": "kangaroo56-2020/q20.png",
  "imageWidth": 125,
  "options": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "answer": "C",
  "idea": "Count the lines at each number",
  "how": "The number of lines at a point is the number of friends. So count the lines at each number and compare with what you know.",
  "steps": [
   "Beatrice has only two friends. Number $2$ has only two lines, so $2$ is Beatrice.",
   "The friends of Beatrice are Chloe and Diana. The lines from $2$ go to $1$ and $5$, so these are Chloe and Diana.",
   "Fiona has four friends too. Which other number has four lines?"
  ],
  "remember": "Count the lines at each point and begin with the special one.",
  "solution": "Number $2$ has two lines, so it is Beatrice, and her friends $1$ and $5$ are Chloe and Diana. The only other number with four lines is $4$. So Fiona is $4$."
 },
 {
  "n": 21,
  "topic": "Geometry & Spatial",
  "q": "Mary put the same amount of liquid in three rectangular vessels. Viewed from the front, they seem to have the same size, but the liquid has risen to different levels. Which picture shows the three vessels from above?",
  "image": "kangaroo56-2020/q21.png",
  "imageWidth": 760,
  "options": [
   "Picture (A)",
   "Picture (B)",
   "Picture (C)",
   "Picture (D)",
   "Picture (E)"
  ],
  "answer": "A",
  "idea": "High level, small base",
  "how": "The same amount of liquid stands high in a narrow vessel and low in a wide one. From above you see the size of the bottom.",
  "steps": [
   "Compare the levels: vessel II is the highest, then I, then III.",
   "So vessel II has the smallest bottom and vessel III the largest.",
   "Find the picture with this order."
  ],
  "remember": "Same amount: the higher the level, the smaller the base.",
  "solution": "Vessel II has the highest level, so the smallest base. Vessel III has the lowest level, so the largest base. I is in between. That is picture A."
 },
 {
  "n": 22,
  "topic": "Number Theory & Arithmetic",
  "q": "We call a 3-digit number nice if its middle digit is greater than the sum of its first and last digits. What is the largest possible number of consecutive nice 3-digit numbers?",
  "options": [
   "5",
   "6",
   "7",
   "8",
   "9"
  ],
  "answer": "D",
  "idea": "Change only the last digit",
  "how": "The middle digit should be as big as possible and the first digit as small as possible. Then count how many last digits work.",
  "steps": [
   "Take the first digit $1$ and the middle digit $9$. Then $1 +$ last digit must be smaller than $9$.",
   "So the last digit can be $0, 1, 2, \\ldots, 7$: these are the numbers $190$ to $197$.",
   "$198$ doesn't work, and $189$ before it doesn't work either. How many numbers are in this row?"
  ],
  "remember": "Change only the last digit and see how long it works.",
  "solution": "With first digit $1$ and middle digit $9$ we need $1 + c < 9$, so $c$ is $0$ to $7$: the numbers $190$ to $197$, which is $8$ in a row. $189$ and $198$ are not nice, and no other choice is better."
 },
 {
  "n": 23,
  "topic": "Logic & Patterns",
  "q": "Nine tokens are laid on a table. Tokens are black on one side and white on the other. Initially, four tokens have the black side upwards. In each turn you have to flip three tokens. What is the least number of turns you need to have all tokens showing the same colour?",
  "options": [
   "1",
   "2",
   "3",
   "4",
   "5"
  ],
  "answer": "B",
  "idea": "Can one turn be enough?",
  "how": "A token that you flip twice looks the same as before. Use this trick to make the numbers fit.",
  "steps": [
   "There are $4$ black and $5$ white tokens. One turn flips $3$ tokens, so one turn isn't enough.",
   "You want to turn the $4$ black ones. Two turns are $6$ flips. $4$ are for the black ones, and $2$ flips are left.",
   "Use these $2$ flips on the same white token, once in each turn. Does it work?"
  ],
  "remember": "Ask how many must change and how many you can change in one turn.",
  "solution": "One turn is not enough, because $4$ or $5$ tokens must change. In two turns, flip two black and one white, then the other two black and the same white one. All tokens are white. So $2$ turns."
 },
 {
  "n": 24,
  "topic": "Algebra & Word Problems",
  "q": "Which of the following will definitely balance the third scale?",
  "image": "kangaroo56-2020/q24.png",
  "imageWidth": 760,
  "options": [
   "Group (A)",
   "Group (B)",
   "Group (C)",
   "Group (D)",
   "Group (E)"
  ],
  "answer": "C",
  "idea": "Replace the arrow",
  "how": "Use the first scale to replace the arrow by the other shapes. Then use the second scale to simplify.",
  "steps": [
   "First scale: an arrow is as heavy as $2$ circles and $1$ square, less $1$ triangle.",
   "Put this into the third scale. Now it has $3$ squares and $2$ circles, less $1$ triangle.",
   "Second scale: $3$ squares are as heavy as $2$ triangles and $1$ circle. Put this in and count triangles and circles."
  ],
  "remember": "Replace something unknown with what weighs the same.",
  "solution": "From the first scale: arrow $=$ $2$ circles $+$ $1$ square $-$ $1$ triangle. So the third scale has $3$ squares $+$ $2$ circles $-$ $1$ triangle. Three squares are $2$ triangles and $1$ circle. That gives $1$ triangle and $3$ circles: option C."
 },
 {
  "n": 25,
  "topic": "Algebra & Word Problems",
  "q": "A test consists of 12 problems, which are distributed among the members of a grading team in such a way that each problem is graded by two members and each member grades exactly three different problems. How many members are there in the grading team?",
  "options": [
   "6",
   "8",
   "12",
   "18",
   "24"
  ],
  "answer": "B",
  "idea": "Count the gradings",
  "how": "Count the gradings, all together. You can count them by problems or by members, and both must give the same number.",
  "steps": [
   "$12$ problems, and each is graded by $2$ members: $12 \\times 2 = 24$ gradings.",
   "Each member does $3$ gradings. How many members make $24$?"
  ],
  "remember": "Count the jobs in two ways: by problems and by people.",
  "solution": "There are $12 \\times 2 = 24$ gradings. Each member does $3$, so there are $24 \\div 3 = 8$ members."
 },
 {
  "n": 26,
  "topic": "Geometry & Spatial",
  "q": "Three small squares are drawn inside a larger square as shown. What is the length of the line marked with a question mark?",
  "image": "kangaroo56-2020/q26.png",
  "imageWidth": 118,
  "options": [
   "17",
   "17.5",
   "18",
   "18.5",
   "19"
  ],
  "answer": "E",
  "idea": "Find the small squares",
  "how": "The three small squares together are as wide as the big one, 28. Find their sides one after another.",
  "steps": [
   "The left square and the length $22$ make $28$. So its side is $28 - 22 = 6$.",
   "The right square and the length $15$ make $28$. So its side is $28 - 15 = 13$.",
   "The middle square is $28 - 6 - 13 = 9$. The line with the question mark is $28$ less the middle square."
  ],
  "remember": "Lengths along one side add up to the whole side.",
  "solution": "The left square has side $28 - 22 = 6$ and the right one $28 - 15 = 13$. The middle one is $28 - 6 - 13 = 9$. The marked length is $28 - 9 = 19$."
 },
 {
  "n": 27,
  "topic": "Algebra & Word Problems",
  "q": "Squire Hlawa agreed to serve knight Zbyszko for one year for 180 ducats and a sword. However, after five months Hlawa dismissed his service. For the time served Zbyszko gave him 40 ducats and a sword. How much is the sword worth?",
  "options": [
   "140 ducats",
   "35 ducats",
   "105 ducats",
   "75 ducats",
   "60 ducats"
  ],
  "answer": "E",
  "idea": "Think about the missing months",
  "how": "Compare the pay for 12 months with the pay for 5 months. He gets the sword both times, so the difference is only in ducats.",
  "steps": [
   "$7$ months less work cost him $180 - 40 = 140$ ducats. So one month is worth $140 \\div 7 = 20$ ducats.",
   "He worked $5$ months, so he earned $5 \\times 20 = 100$ ducats.",
   "He got $40$ ducats and the sword for that. How much is the sword?"
  ],
  "remember": "Compare the two payments. The sword is in both.",
  "solution": "For $7$ months less he got $180 - 40 = 140$ ducats less, so one month is worth $20$ ducats. Five months are worth $100$ ducats. He got $40$ and the sword, so the sword is worth $60$."
 },
 {
  "n": 28,
  "topic": "Logic & Patterns",
  "q": "Gabija bought a bouquet consisting of 10 flowers: 4 roses, 3 tulips, 2 carnations and 1 lily. Four flowers were red, three were white, two pink and one yellow. None of the flowers were the same (by species and colour). Which flower was not in the bouquet?",
  "options": [
   "White tulip",
   "Red lily",
   "Red rose",
   "Pink carnation",
   "Yellow rose"
  ],
  "answer": "D",
  "idea": "Four roses, four colours",
  "how": "No two flowers are the same. So flowers of one kind all have different colours. Start with the roses, because there are four of them.",
  "steps": [
   "$4$ roses and only $4$ colours: there is one rose of each colour. Left over are $3$ red, $2$ white, $1$ pink and no yellow.",
   "$3$ tulips need $3$ different colours: red, white and pink. Left over are $2$ red and $1$ white.",
   "So the carnations and the lily are only red or white. Which flower in the choices can't be there?"
  ],
  "remember": "Begin with the largest group. It uses the most colours.",
  "solution": "The roses are red, white, pink and yellow. That leaves $3$ red, $2$ white and $1$ pink. The tulips are red, white and pink. That leaves $2$ red and $1$ white for the carnations and the lily. So there is no pink carnation."
 },
 {
  "n": 29,
  "topic": "Algebra & Word Problems",
  "q": "Magnus has to play 15 games in a chess tournament. At some point during the tournament he has won half of the games he has played, he has lost one third of the games he has played and two have ended in a draw. How many games has Magnus still to play?",
  "options": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "answer": "B",
  "idea": "What part are the draws?",
  "how": "Won, lost and drawn games together are all the games he has played. So find what fraction the draws are.",
  "steps": [
   "$\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$. So the draws are $\\frac{1}{6}$ of the games.",
   "$\\frac{1}{6}$ of the games are $2$ games. So he has played $6 \\times 2 = 12$ games.",
   "He plays $15$ in total. How many are left?"
  ],
  "remember": "All the parts together make 1. Find the part you know the number for.",
  "solution": "$1 - \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$ of the games were draws, which is $2$ games. So he has played $12$ games and $15 - 12 = 3$ are left."
 },
 {
  "n": 30,
  "topic": "Counting & Probability",
  "q": "Don builds a pyramid with balls. The square base consists of 3 × 3 balls (picture 1). The middle layer has 2 × 2 balls, and there is one ball at the top (picture 2). There is glue at each contact point between two balls. How many glue points are there?",
  "image": "kangaroo56-2020/q30.png",
  "imageWidth": 210,
  "options": [
   "20",
   "24",
   "28",
   "32",
   "36"
  ],
  "answer": "E",
  "idea": "Count layer by layer",
  "how": "Count in order: first the contacts inside each layer, then the contacts between the layers.",
  "steps": [
   "Bottom layer, $3 \\times 3$ balls: $6$ contacts from left to right and $6$ from front to back, that's $12$. Middle layer, $2 \\times 2$ balls: $4$.",
   "Each ball that lies on a layer touches $4$ balls below it. The $4$ balls in the middle layer have $4 \\times 4 = 16$ contacts.",
   "The ball on top has $4$. Add everything."
  ],
  "remember": "Count contacts layer by layer, then between the layers.",
  "solution": "Inside the base there are $12$ contacts, inside the middle layer $4$. Each of the $4$ middle balls touches $4$ balls below: $16$. The top ball touches $4$. Total $12 + 4 + 16 + 4 = 36$."
 }
]);
