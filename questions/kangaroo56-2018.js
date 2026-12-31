addPaper("kangaroo56-2018", [
 {
  "n": 1,
  "topic": "Logic & Patterns",
  "q": "The drawing shows 3 flying arrows and 9 fixed balloons. When an arrow hits a balloon, it bursts, and the arrow flies further in the same direction. How many balloons will not be hit by arrows?",
  "image": "kangaroo56-2018/q1.png",
  "imageWidth": 310,
  "options": [
   "3",
   "2",
   "6",
   "5",
   "4"
  ],
  "answer": "A",
  "idea": "Follow each arrow",
  "how": "An arrow flies straight on, even after hitting a balloon. So draw a line from each arrow through the whole picture and count.",
  "steps": [
   "Put a ruler on the first arrow and draw its line. It hits $2$ balloons.",
   "Do the same for the other two arrows. They also hit $2$ balloons each. How many of the $9$ are left?"
  ],
  "remember": "Draw the path of each arrow and count what lies on it.",
  "solution": "Each of the three arrows hits $2$ balloons. So $6$ balloons burst and $9 - 6 = 3$ are not hit."
 },
 {
  "n": 2,
  "topic": "Number Theory & Arithmetic",
  "q": "Which of these has the largest result?",
  "options": [
   "2 + 0 + 1 + 8",
   "2 × 0 × 1 × 8",
   "(2 + 0) × (1 + 8)",
   "20 × 18",
   "2 × 0 + 1 × 8"
  ],
  "answer": "D",
  "idea": "Work out each one",
  "how": "Work out every choice and compare. Look out for a factor 0, because it makes the whole product 0.",
  "steps": [
   "Products of big numbers grow fast, sums don't. So the multiplication without a $0$ is a good candidate.",
   "$20 \\times 18$ is $2 \\times 18$ with a zero at the end. Compare this with the other results."
  ],
  "remember": "A factor 0 makes a product 0. In a sum, 0 changes nothing.",
  "solution": "The results are $11$, $0$, $18$, $360$ and $8$. The largest is $20 \\times 18 = 360$."
 },
 {
  "n": 3,
  "topic": "Algebra & Word Problems",
  "q": "Diana first got 14 points with two arrows on the target. The second time she got 16 points. How many points did she get the third time?",
  "image": "kangaroo56-2018/q3.png",
  "imageWidth": 324,
  "options": [
   "17",
   "18",
   "19",
   "20",
   "22"
  ],
  "answer": "B",
  "idea": "One ring at a time",
  "how": "Find what each ring is worth. Start with the throw where both arrows are in the same ring.",
  "steps": [
   "The first time both arrows are in the outer ring: $14$ points. So one arrow there is worth $14 \\div 2 = 7$.",
   "The second time one arrow is in the outer ring and one in the inner ring: $16 - 7 = 9$ points for the inner ring.",
   "The third time both arrows are in the inner ring."
  ],
  "remember": "Use the throw with two equal arrows first.",
  "solution": "Two outer arrows are $14$, so one is $7$. One outer and one inner are $16$, so the inner one is $9$. Two inner arrows give $18$ points."
 },
 {
  "n": 4,
  "topic": "Algebra & Word Problems",
  "q": "A garden is divided into identical squares. Two snails move along the edge of the garden, starting from the point $S$ in different directions. The first snail moves at 1 meter per hour (1 m/h) and the second at 2 meters per hour (2 m/h). At what point will the two snails meet?",
  "image": "kangaroo56-2018/q4.png",
  "imageWidth": 246,
  "options": [
   "Point A",
   "Point B",
   "Point C",
   "Point D",
   "Point E"
  ],
  "answer": "B",
  "idea": "Share the way round 1 : 2",
  "how": "The second snail is twice as fast. So when they meet, the slow one has gone 1 part and the fast one 2 parts of the way around.",
  "steps": [
   "Count the sides of the small squares around the garden: $24$.",
   "Three parts are $24$, so one part is $24 \\div 3 = 8$ sides. The slow snail has gone $8$ sides.",
   "Start at S and count $8$ sides along the edge in the direction of the slow snail."
  ],
  "remember": "Same time, speeds 1 : 2, so the ways are 1 : 2 too.",
  "solution": "The perimeter is $24$ sides of small squares. The slow snail walks $\\frac{1}{3}$ of it, $8$ sides: $5$ to the left corner, $2$ up and $1$ to the right. That is point B."
 },
 {
  "n": 5,
  "topic": "Number Theory & Arithmetic",
  "q": "Alice subtracted one 2-digit number from another. Then she painted over two cells. What is the sum of the two digits in the painted cells?",
  "image": "kangaroo56-2018/q5.png",
  "imageWidth": 205,
  "options": [
   "8",
   "9",
   "12",
   "13",
   "15"
  ],
  "answer": "D",
  "idea": "Write it as an addition",
  "how": "Turn the subtraction into an addition: what was taken away + the result = the first number. Then do the ones first.",
  "steps": [
   "The problem becomes: a number in the twenties $+\\ 25 =$ a number that ends in $3$.",
   "Ones: something $+ 5$ ends in $3$. $8 + 5 = 13$, so the first hidden digit is $8$.",
   "Now $28 + 25 = 53$. So the other hidden digit is $5$. Add both."
  ],
  "remember": "Turn a subtraction with gaps into an addition.",
  "solution": "The ones: something plus $5$ ends in $3$, so it is $8$. Then $28 + 25 = 53$, so the other digit is $5$. The sum is $5 + 8 = 13$."
 },
 {
  "n": 6,
  "topic": "Geometry & Spatial",
  "q": "A star is made of four equilateral triangles and a square. The perimeter of the square is 36 cm. What is the perimeter of the star?",
  "image": "kangaroo56-2018/q6.png",
  "imageWidth": 129,
  "options": [
   "144 cm",
   "120 cm",
   "104 cm",
   "90 cm",
   "72 cm"
  ],
  "answer": "E",
  "idea": "Count the outer sides",
  "how": "All the sides in this star are equally long, because the triangles have equal sides and share a side with the square. So find one side and count the sides on the outside.",
  "steps": [
   "The square has $4$ equal sides: $36 \\div 4 = 9$ cm.",
   "Each of the $4$ triangles has $2$ sides on the outside (the third one touches the square). That's $4 \\times 2 = 8$ sides.",
   "Multiply $8$ sides by $9$ cm."
  ],
  "remember": "Count only the sides on the outside.",
  "solution": "The square has sides of $36 \\div 4 = 9$ cm, and so have the triangles. The star has $4 \\times 2 = 8$ outer sides: $8 \\times 9 = 72$ cm."
 },
 {
  "n": 7,
  "topic": "Number Theory & Arithmetic",
  "q": "The second day of a month falls on Thursday. What day of the week is the 25th of that month?",
  "options": [
   "Monday",
   "Wednesday",
   "Thursday",
   "Saturday",
   "Sunday"
  ],
  "answer": "D",
  "idea": "Jump in weeks",
  "how": "The same day of the week comes back every 7 days. So jump in steps of 7 until you are near the 25th.",
  "steps": [
   "The $2$nd is a Thursday. So the $9$th, the $16$th and the $23$rd are Thursdays too.",
   "The $25$th is $2$ days after the $23$rd. Count on from Thursday."
  ],
  "remember": "Jump in weeks, then count the last days.",
  "solution": "$2 + 21 = 23$, so the $23$rd is a Thursday. The $25$th is two days later: Saturday."
 },
 {
  "n": 8,
  "topic": "Counting & Probability",
  "q": "How many times do we have to roll a regular die to be sure that at least one result will be repeated?",
  "options": [
   "5",
   "6",
   "7",
   "12",
   "18"
  ],
  "answer": "C",
  "idea": "Imagine the worst luck",
  "how": "\"To be sure\" means: think of the worst luck. How many rolls can you make without repeating a number?",
  "steps": [
   "A die has $6$ numbers. With bad luck the first $6$ rolls are all different: $1, 2, 3, 4, 5, 6$.",
   "What must happen with the roll after that?"
  ],
  "remember": "To be sure of a repeat: all the different results, and one more.",
  "solution": "The first $6$ rolls could all be different. The $7$th roll must repeat one of them."
 },
 {
  "n": 9,
  "topic": "Geometry & Spatial",
  "q": "There are 3 squares in the figure. The side length of the smallest square is 3 cm. What is the side length of the biggest square?",
  "image": "kangaroo56-2018/q9.png",
  "imageWidth": 220,
  "options": [
   "4 cm",
   "5 cm",
   "6 cm",
   "7 cm",
   "8 cm"
  ],
  "answer": "C",
  "idea": "Go from square to square",
  "how": "Go from one square to the next with the lengths in the picture. Write each length in the picture as soon as you know it.",
  "steps": [
   "The square on the left is $2$ cm wider than the small one: $3 + 2 = 5$ cm.",
   "The left square and the small square on top of each other are $5 + 3 = 8$ cm high.",
   "The big square is $2$ cm lower than that."
  ],
  "remember": "Go from the known square to the next one, one step at a time.",
  "solution": "The left square is $3 + 2 = 5$ cm wide. The left tower is $5 + 3 = 8$ cm high. The big square is $2$ cm lower: $6$ cm."
 },
 {
  "n": 10,
  "topic": "Logic & Patterns",
  "q": "In the figure, the circles are light bulbs connected to some other light bulbs. At first all bulbs are off. When you touch a bulb, this bulb and all its neighbours are lit. At least how many bulbs do you have to touch to light all of them?",
  "image": "kangaroo56-2018/q10.png",
  "imageWidth": 164,
  "options": [
   "1",
   "2",
   "3",
   "4",
   "5"
  ],
  "answer": "B",
  "idea": "Look for bulbs with many neighbours",
  "how": "One touch lights a bulb and all its neighbours. So look for the bulbs with the most neighbours, and check whether one bulb is enough.",
  "steps": [
   "No bulb is joined to all the others. So one touch isn't enough.",
   "Touch the bulb at the bottom right. It has $3$ neighbours, so $4$ bulbs are lit. Mark them.",
   "$4$ bulbs are still dark. Is there one bulb that is joined to the three others?"
  ],
  "remember": "Try the points with the most connections first.",
  "solution": "No bulb is connected to all the others, so $1$ is not enough. Touch the bulb at the bottom right: it lights $4$ bulbs. The other four are one bulb of the small inner triangle and its neighbours, so touching that one lights the rest. So $2$."
 },
 {
  "n": 11,
  "topic": "Geometry & Spatial",
  "q": "In which of the four squares is the black part the largest?",
  "image": "kangaroo56-2018/q11.png",
  "imageWidth": 521,
  "options": [
   "Square A",
   "Square B",
   "Square C",
   "Square D",
   "They are all the same"
  ],
  "answer": "E",
  "idea": "Compare with a quarter",
  "how": "Cut each square into equal pieces and write the black part as a fraction. Then you can compare.",
  "steps": [
   "A and B: they have $8$ equal triangles, and $2$ are black. That's $\\frac{2}{8} = \\frac{1}{4}$.",
   "C and D: they have $16$ equal triangles, and $4$ are black. Simplify $\\frac{4}{16}$ and compare."
  ],
  "remember": "Write each shaded part as a fraction of the whole.",
  "solution": "In A and B, $2$ of $8$ equal triangles are black. In C and D, $4$ of $16$ equal triangles are black. All of them are $\\frac{1}{4}$."
 },
 {
  "n": 12,
  "topic": "Logic & Patterns",
  "q": "Nine cars arrive at a crossroads and drive off as indicated by the arrows. Which figure shows these cars after leaving the crossroads?",
  "image": "kangaroo56-2018/q12.png",
  "imageWidth": 760,
  "options": [
   "Figure (A)",
   "Figure (B)",
   "Figure (C)",
   "Figure (D)",
   "Figure (E)"
  ],
  "answer": "B",
  "idea": "Sort the cars by direction",
  "how": "Look at every car's arrow and write down where the car goes. Then you only need to count the cars in each direction.",
  "steps": [
   "To the right: $2$ cars that come from the left, $1$ from the top and $1$ from the bottom. That's $4$ cars.",
   "Down: $1$ from the top, $1$ from the left and $1$ from the right. That's $3$ cars.",
   "One car goes up and one goes left. Find the picture with these numbers."
  ],
  "remember": "Sort things by where they go, then count each group.",
  "solution": "To the right go $2$ cars from the left, $1$ from the top and $1$ from the bottom: $4$. Down go $1$ from the top, $1$ from the left and $1$ from the right: $3$. One goes up and one goes left. That is picture B."
 },
 {
  "n": 13,
  "topic": "Number Theory & Arithmetic",
  "q": "Each of the shapes covers one of the numbers 1, 2, 3, 4 or 5 so that both calculations are correct. The same shapes cover the same numbers. What number is covered by the triangle?",
  "image": "kangaroo56-2018/q13.png",
  "imageWidth": 187,
  "options": [
   "1",
   "2",
   "3",
   "4",
   "5"
  ],
  "answer": "E",
  "idea": "Start with the multiplication",
  "how": "Start with the line that has the fewest possibilities. That's the one with × and :, because only a few numbers can give 8.",
  "steps": [
   "Square × hexagon : circle $= 8$. With different numbers from $1$ to $5$, this works only with $2$ and $4$ and the circle $= 1$.",
   "Put circle $= 1$ into the first line: square $+$ triangle must be $9$.",
   "The square is $2$ or $4$. With $2$ the triangle would be $7$, too big. So take $4$."
  ],
  "remember": "Begin with the line that has the fewest possibilities.",
  "solution": "$□ \\times ⬡ : ○ = 8$ works only with $2$, $4$ and circle $= 1$. The first line gives $□ + △ = 9$. With square $= 4$ the triangle is $5$. (Square $= 2$ would need $7$.) So $5$."
 },
 {
  "n": 14,
  "topic": "Logic & Patterns",
  "q": "A lion is hidden in one of three rooms. A note on the door of room 1 reads \"The lion is not here\". A note on the door of room 2 reads \"The lion is here\". A note on the door of room 3 reads \"2 + 3 = 5\". Only one of these sentences is true. In which room is the lion hidden?",
  "options": [
   "Door 1",
   "Door 2",
   "Door 3",
   "All three doors are possible",
   "Both door 1 and door 2 are possible"
  ],
  "answer": "A",
  "idea": "One note is surely true",
  "how": "Only one note is true. One of the three notes is surely true, so you know that the others are false.",
  "steps": [
   "\"$2 + 3 = 5$\" is true. So the notes on door 1 and door 2 are false.",
   "The note on door 1 says \"The lion is not here\". That's false. So where is the lion?"
  ],
  "remember": "First look for the sentence that is surely true or surely false.",
  "solution": "The note on door 3 is true, so the other two are false. The note on door 1, \"The lion is not here\", is false. So the lion is in room $1$."
 },
 {
  "n": 15,
  "topic": "Logic & Patterns",
  "q": "Two kangaroos, Kanga and Roo and three rabbits, Peter, Flopsy and Mopsy play with a ball. When a kangaroo has the ball, it throws it to the other kangaroo or to a rabbit. When a rabbit has the ball, it throws it to another rabbit but never to the rabbit from whom he just received it. Kanga starts by throwing the ball to Peter. Who will do the fifth throw?",
  "options": [
   "Kanga",
   "Roo",
   "Peter",
   "Flopsy",
   "Mopsy"
  ],
  "answer": "C",
  "idea": "Follow the ball",
  "how": "Follow the ball throw by throw. Once it is with the rabbits, it stays there and goes round among the three.",
  "steps": [
   "Throw 1: Kanga to Peter. Throw 2: Peter to another rabbit, for example Flopsy.",
   "Throw 3: Flopsy can't throw it back to Peter, so it goes to Mopsy.",
   "Throw 4: Mopsy can't throw it back to Flopsy, so it goes to the third rabbit. Who has it now?"
  ],
  "remember": "Follow the game step by step. A pattern often appears soon.",
  "solution": "Throw 1: Kanga to Peter. Throw 2: Peter to a rabbit. That rabbit throws to the third rabbit (throw 3), who cannot throw it back, so throw 4 goes to Peter. Peter does the fifth throw."
 },
 {
  "n": 16,
  "topic": "Algebra & Word Problems",
  "q": "Emily wants to enter a number into each cell of the triangular table. The sum of the numbers in any two cells with a common edge must be the same. She has already entered two numbers. What is the sum of all the numbers in the table?",
  "image": "kangaroo56-2018/q16.png",
  "imageWidth": 139,
  "options": [
   "18",
   "20",
   "21",
   "22",
   "24"
  ],
  "answer": "C",
  "idea": "Neighbours of neighbours",
  "how": "Two cells that touch the same cell must hold the same number, because both sums are equal. So only two numbers appear, and they take turns.",
  "steps": [
   "Every triangle that points up touches only triangles that point down. So all the \"up\" triangles have the same number, and all the \"down\" triangles have the other one.",
   "From the picture: up is $2$ and down is $3$. There are $6$ triangles up and $3$ down.",
   "So the sum is $6 \\times 2 + 3 \\times 3$."
  ],
  "remember": "If two cells share a neighbour, they hold the same number.",
  "solution": "All triangles pointing up hold $2$ and all pointing down hold $3$. There are $6$ up and $3$ down: $6 \\times 2 + 3 \\times 3 = 21$."
 },
 {
  "n": 17,
  "topic": "Algebra & Word Problems",
  "q": "On Monday Alexandra shares a picture with 5 friends. For several days everybody who receives the picture, sends it the next day to two friends who haven't seen the picture yet. On which day does the number of people who have seen the picture become greater than 100?",
  "options": [
   "Tuesday",
   "Wednesday",
   "Thursday",
   "Friday",
   "Saturday"
  ],
  "answer": "D",
  "idea": "Double each day",
  "how": "Every day the number of new people doubles. Make a table with the new people and the total.",
  "steps": [
   "Monday: Alexandra and $5$ friends, that's $6$. Tuesday: $5 \\times 2 = 10$ new ones, total $16$.",
   "Wednesday: $20$ new ones, total $36$. Thursday: $40$ new ones, total $76$.",
   "Go on with the next day. Is the total more than $100$?"
  ],
  "remember": "Write a table for the days: new people and all people.",
  "solution": "With Alexandra, $6$ people have seen it on Monday. New people: Tuesday $10$, Wednesday $20$, Thursday $40$, Friday $80$. The totals are $6, 16, 36, 76, 156$. It passes $100$ on Friday."
 },
 {
  "n": 18,
  "topic": "Geometry & Spatial",
  "q": "The faces of a cube are painted black, white or grey so that opposite faces are of different colour. Which of the following is definitely not a net of this cube?",
  "image": "kangaroo56-2018/q18.png",
  "imageWidth": 760,
  "options": [
   "Net (A)",
   "Net (B)",
   "Net (C)",
   "Net (D)",
   "Net (E)"
  ],
  "answer": "E",
  "idea": "Find the opposite faces",
  "how": "Find the faces that become opposite when you fold the net. They must have different colours. If two opposite faces have the same colour, the net is wrong.",
  "steps": [
   "In a straight row of four squares, number 1 is opposite number 3, and number 2 is opposite number 4.",
   "The square above the row and the square below the row become the top and the bottom. So they are opposite too.",
   "Compare the colours of these pairs in each net. In which one is a pair equal?"
  ],
  "remember": "In a row of squares, every second one is opposite.",
  "solution": "In every net the single squares above and below the row become opposite faces. In E both of them are white, which is not allowed. In A to D all opposite pairs have different colours."
 },
 {
  "n": 19,
  "topic": "Number Theory & Arithmetic",
  "q": "John does a calculation using the digits $A, B, C$ and $D$. Which digit is $B$?\n$$\\begin{array}{r}A\\,B\\,C\\\\ +\\;C\\,B\\,A\\\\ \\hline D\\,D\\,D\\,D\\end{array}$$",
  "options": [
   "0",
   "2",
   "4",
   "5",
   "6"
  ],
  "answer": "A",
  "idea": "How big is the sum?",
  "how": "First think about the size: two numbers below 1000 add up to less than 2000. That gives you D. Then go column by column.",
  "steps": [
   "The sum is between $1000$ and $2000$ and has four equal digits. So it is $1111$, and $D = 1$.",
   "Ones: $A + C$ ends in $1$. It can't be just $1$ (A and C aren't $0$), so $A + C = 11$, and you carry $1$.",
   "Tens: $B + B + 1$ must end in $1$. And the hundreds give $11$ already without a carry, so $B + B + 1$ is smaller than $10$. What is B?"
  ],
  "remember": "A sum of two three-digit numbers is less than 2000.",
  "solution": "The sum is less than $2000$, so it is $1111$. The ones give $A + C = 11$. The hundreds must also give $11$, and $A + C$ is already $11$, so nothing is carried from the tens. The tens are $B + B + 1$ (carried) $= 1$, so $B = 0$. Example: $902 + 209 = 1111$."
 },
 {
  "n": 20,
  "topic": "Geometry & Spatial",
  "q": "Two paper squares are placed one on top of the other as shown. The side of the grey square is 12 cm and the side of the white square is 8 cm. The perimeter of the whole outlined figure is 54 cm. What is the length marked with the question mark?",
  "image": "kangaroo56-2018/q20.png",
  "imageWidth": 140,
  "options": [
   "3 cm",
   "3.5 cm",
   "4 cm",
   "4.5 cm",
   "5 cm"
  ],
  "answer": "E",
  "idea": "What sticks out?",
  "how": "Compare the outline with the big square alone. The difference comes only from the part of the small square that sticks out.",
  "steps": [
   "The grey square alone has the perimeter $4 \\times 12 = 48$ cm. The outline is $54$ cm, so $6$ cm longer.",
   "The part that sticks out adds its width twice, above and below. So it is $6 \\div 2 = 3$ cm wide.",
   "The white square is $8$ cm wide, and $3$ cm of it stick out. How much is still over the grey square?"
  ],
  "remember": "If a piece sticks out, the outline gets longer by twice its width.",
  "solution": "The grey square has perimeter $48$ cm. The part that sticks out makes the outline longer by twice its width: $54 - 48 = 6$, so it is $3$ cm wide. The white square is $8$ cm wide, so the marked distance is $8 - 3 = 5$ cm."
 },
 {
  "n": 21,
  "topic": "Number Theory & Arithmetic",
  "q": "From the list 3, 5, 2, 6, 1, 4, 7 Masha chose 3 different numbers whose sum is 8. From the same list Dasha chose 3 different numbers whose sum is 7. How many common numbers have been chosen by both girls?",
  "options": [
   "None",
   "1",
   "2",
   "3",
   "Impossible to determine"
  ],
  "answer": "C",
  "idea": "There are few choices",
  "how": "There are only a few ways to make such small sums with three different numbers. List them all.",
  "steps": [
   "Sum $7$: the smallest three numbers are $1 + 2 + 3 = 6$. To get $7$ there is only $1 + 2 + 4$.",
   "Sum $8$: $1 + 2 + 5$ or $1 + 3 + 4$.",
   "Compare $1, 2, 4$ with each of these two. How many numbers are the same?"
  ],
  "remember": "List all the ways for the smaller sum first.",
  "solution": "The sum $7$ is only possible as $1 + 2 + 4$. The sum $8$ is $1 + 2 + 5$ or $1 + 3 + 4$. In both cases exactly $2$ numbers are the same."
 },
 {
  "n": 22,
  "topic": "Logic & Patterns",
  "q": "We have five balls A, B, C, D and E. One of the balls weighs 30 g, one weighs 80 g and each of the other three weighs 50 g. Which ball weighs 30 g?",
  "image": "kangaroo56-2018/q22.png",
  "imageWidth": 611,
  "options": [
   "Ball A",
   "Ball B",
   "Ball C",
   "Ball D",
   "Ball E"
  ],
  "answer": "C",
  "idea": "Where is the heavy ball?",
  "how": "Start with the scale that balances although there are two balls on one side and three on the other. There the heavy ball must be with the two.",
  "steps": [
   "Two balls are as heavy as three. This works only with $80 + 50 = 50 + 50 + 30$. So the $80$ g ball is A or D, and the $30$ g ball is one of the three: B, C or E.",
   "First scale: C and D are heavier than A and B. So the heavy ball is D, and A weighs $50$ g.",
   "Second scale: E and B are heavier than A and C. All of them weigh $50$ g or less, so the light ball is on the side of A and C."
  ],
  "remember": "Find a scale that allows only one way.",
  "solution": "Three balls weigh at least $130$ g, so on the third scale it is $80 + 50 = 50 + 50 + 30$. So $80$ g is A or D, and $30$ g is B, C or E. On the first scale C and D are heavier than A and B, so D is $80$ g and A is $50$ g. On the second scale E and B are heavier than A and C, so C is the light one: $30$ g."
 },
 {
  "n": 23,
  "topic": "Number Theory & Arithmetic",
  "q": "If A, B and C are distinct digits, then the largest possible 6-digit number written using 3 digits A, 2 digits B, and 1 digit C cannot be equal to",
  "options": [
   "AAABBC",
   "CAAABB",
   "BBAAAC",
   "AAABCB",
   "AAACBB"
  ],
  "answer": "D",
  "idea": "Big digits first",
  "how": "To make the largest number, write the largest digits first. Then all the equal digits stand next to each other.",
  "steps": [
   "Example: with $5, 5, 5, 3, 3, 1$ the largest number is $555331$. If C is bigger, C comes first.",
   "So look for the choice where equal letters are **not** next to each other."
  ],
  "remember": "The largest number has its digits from big to small.",
  "solution": "In the largest number the digits go from biggest to smallest, so equal digits are side by side. In $AAABCB$ the two $B$'s are separated. So it cannot be the largest."
 },
 {
  "n": 24,
  "topic": "Algebra & Word Problems",
  "q": "The sum of the ages of Kate and her mother is 36, and the sum of the ages of her mother and her granny is 81. How old was her granny when Kate was born?",
  "options": [
   "28",
   "38",
   "45",
   "53",
   "56"
  ],
  "answer": "C",
  "idea": "Subtract the sums",
  "how": "Both sums contain the mother's age. So if you subtract them, the mother disappears, and you see how much older the granny is than Kate.",
  "steps": [
   "(Mother + granny) − (Kate + mother) = granny − Kate.",
   "That's $81 - 36$. The difference between two ages never changes.",
   "When Kate was born, she was $0$ years old. So how old was the granny?"
  ],
  "remember": "Subtract two sums that share a person: the shared person disappears.",
  "solution": "(Mother and granny) minus (Kate and mother) is $81 - 36 = 45$. So the granny is $45$ years older than Kate. That was her age when Kate was born."
 },
 {
  "n": 25,
  "topic": "Number Theory & Arithmetic",
  "q": "Nick wants to arrange the numbers 2, 3, 4, 5, 6, 7, 8, 9 and 10 into several groups such that the sum of the numbers in each group is the same. What is the largest number of groups he can get?",
  "options": [
   "2",
   "3",
   "4",
   "6",
   "Other answer"
  ],
  "answer": "B",
  "idea": "Share the total",
  "how": "The groups share the total equally. So the number of groups must divide the total. And no group can be smaller than its largest number.",
  "steps": [
   "The sum is $2 + 3 + \\ldots + 10 = 54$.",
   "The group with the $10$ has at least $10$. So there are at most $5$ groups ($54 \\div 10$ is a bit more than $5$).",
   "$54$ can't be divided by $5$ or by $4$. Try the next smaller number, and look for the groups."
  ],
  "remember": "All groups together make the total, so the group sum divides the total.",
  "solution": "The sum is $54$. Each group has at least $10$, so there are at most $5$ groups. $54$ is not divisible by $4$ or $5$. Three groups of $18$ work: $10 + 8$, $9 + 7 + 2$, $6 + 5 + 4 + 3$."
 },
 {
  "n": 26,
  "topic": "Geometry & Spatial",
  "q": "Peter sawed an 8 cm wide wooden shelf into 9 parts. One piece was a square, the rest were rectangles. Then he put all the pieces together as shown in the picture. How long was the shelf?",
  "image": "kangaroo56-2018/q26.png",
  "imageWidth": 119,
  "options": [
   "150 cm",
   "168 cm",
   "196 cm",
   "200 cm",
   "232 cm"
  ],
  "answer": "D",
  "idea": "Find the side of the big square",
  "how": "The wood stays the same, only its shape changes. So the big square has the same area as the long shelf.",
  "steps": [
   "The square in the middle is $8$ cm wide, like the shelf. A ring of pieces adds $8$ cm on both sides: $8 + 16 = 24$ cm.",
   "The second ring adds $16$ cm more: $24 + 16 = 40$ cm. So the area is $40 \\times 40 = 1600$ cm².",
   "The shelf is $8$ cm wide and has this area. So divide to find its length."
  ],
  "remember": "Cutting and moving keeps the area. Find it in the new shape.",
  "solution": "The middle square is $8$ cm wide. The first ring makes it $8 + 16 = 24$ cm and the second ring $24 + 16 = 40$ cm. The area is $40 \\times 40 = 1600$ cm². The shelf is $1600 \\div 8 = 200$ cm long."
 },
 {
  "n": 27,
  "topic": "Logic & Patterns",
  "q": "Write 0 or 1 in each cell of the 5 × 5 table such that each 2 × 2 square of the table contains exactly 3 equal numbers. What is the largest possible sum of all the numbers in the table?",
  "image": "kangaroo56-2018/q27.png",
  "imageWidth": 83,
  "options": [
   "22",
   "21",
   "20",
   "19",
   "18"
  ],
  "answer": "B",
  "idea": "Few zeros",
  "how": "For a large sum you want many ones and few zeros. But every 2 × 2 square needs at least one 0 (three numbers are equal, one is different).",
  "steps": [
   "Put four $2 \\times 2$ squares into the table that don't overlap, one in each corner. Each of them needs its own $0$.",
   "So there are at least $4$ zeros. The table has $5 \\times 5 = 25$ cells.",
   "Check that $4$ zeros are enough: put them in rows $2$ and $4$, columns $2$ and $4$. How many ones are there?"
  ],
  "remember": "Find separate places that each need something. They give the limit.",
  "solution": "Each $2 \\times 2$ square must contain at least one $0$. Four of them fit in the table without overlapping, so there are at least $4$ zeros and the sum is at most $25 - 4 = 21$. Zeros in rows $2, 4$ and columns $2, 4$ work."
 },
 {
  "n": 28,
  "topic": "Logic & Patterns",
  "q": "14 people are seated at a round table. Each person is either a liar or tells the truth. Everybody says: \"Both my neighbours are liars\". What is the maximum number of liars at the table?",
  "options": [
   "7",
   "8",
   "9",
   "10",
   "14"
  ],
  "answer": "C",
  "idea": "Who can sit next to whom?",
  "how": "Think about who can sit next to whom. A truth-teller sits between two liars. A liar's sentence is false, so at least one neighbour tells the truth.",
  "steps": [
   "Every liar needs a truth-teller next to him. One truth-teller has $2$ neighbours, so he is enough for $2$ liars at most.",
   "So a truth-teller and his liars are a group of at most $3$ people. $14 \\div 3$ is more than $4$, so you need at least $5$ truth-tellers.",
   "The others can be liars: $14 - 5$."
  ],
  "remember": "Ask who can sit next to whom, then repeat a small pattern.",
  "solution": "Every liar has at least one truth-teller next to him, and each truth-teller has $2$ neighbours. So with $t$ truth-tellers there are at most $2t$ liars, and $3t \\ge 14$ gives $t \\ge 5$. So at most $14 - 5 = 9$ liars, and that is possible."
 },
 {
  "n": 29,
  "topic": "Number Theory & Arithmetic",
  "q": "There are eight domino tiles on the table. One half of one tile is covered. The 8 tiles can be arranged into a 4 × 4 square so that the number of dots in each row and column is the same. How many dots are on the covered part?",
  "image": "kangaroo56-2018/q29.png",
  "imageWidth": 153,
  "options": [
   "1",
   "2",
   "3",
   "4",
   "5"
  ],
  "answer": "C",
  "idea": "The total must be shareable by 4",
  "how": "All four rows have the same sum. So the total number of dots must be a multiple of 4.",
  "steps": [
   "Add all the dots you can see: $37$.",
   "The next multiples of $4$ are $40$ and $44$. The covered half can't have $7$ dots. So how many dots make $40$?"
  ],
  "remember": "If four rows are equal, the total is a multiple of 4.",
  "solution": "The visible dots add up to $37$. The total must be divisible by $4$, and the covered half has $1$ to $5$ dots, so it is $3$ and the total is $40$. Each row and column then has $10$, and such a square can be made."
 },
 {
  "n": 30,
  "topic": "Number Theory & Arithmetic",
  "q": "Write the numbers 3, 4, 5, 6, 7, 8 and 9 in the seven circles so that the sums along the three lines are equal. What is the sum of all possible numbers for the circle with the question mark?",
  "image": "kangaroo56-2018/q30.png",
  "imageWidth": 126,
  "options": [
   "3",
   "6",
   "9",
   "12",
   "18"
  ],
  "answer": "E",
  "idea": "The middle number is counted three times",
  "how": "Add the three lines. Every number is counted once, only the middle one three times. This total must be divisible by 3, because the lines are equal.",
  "steps": [
   "The seven numbers add up to $3 + 4 + \\ldots + 9 = 42$. The three lines together are $42 + 2 \\times$ middle.",
   "$42$ is a multiple of $3$. So $2 \\times$ middle must be one too, and that means the middle number is a multiple of $3$.",
   "From $3$ to $9$ these are $3$, $6$ and $9$. Each one works. Add them."
  ],
  "remember": "A number that lies on three lines is counted three times.",
  "solution": "The three equal line sums add up to $42 + 2 \\times (\\text{middle})$, which must be divisible by $3$. So the middle number is $3$, $6$ or $9$, and each works. Their sum is $18$."
 }
]);
