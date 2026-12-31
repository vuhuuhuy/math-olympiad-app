addPaper("kangaroo56-2017", [
 {
  "n": 1,
  "topic": "Logic & Patterns",
  "q": "Four cards lie in a row, as shown at the top. Which row of cards can you **not** get if you may swap only two cards?",
  "image": "kangaroo56-2017/q1.png",
  "imageWidth": 760,
  "options": [
   "Row (A)",
   "Row (B)",
   "Row (C)",
   "Row (D)",
   "Row (E)"
  ],
  "answer": "B",
  "idea": "One swap changes two places",
  "how": "One swap changes exactly two places. So compare each row with the row at the top and count the places that are different.",
  "steps": [
   "The row at the top is $2\\;0\\;1\\;7$. Take the first choice, write it below and mark every place with a different card.",
   "If exactly two places are different, one swap is enough. If three are different, it isn't.",
   "Do this for all the rows. In one of them three cards have moved."
  ],
  "remember": "One swap changes exactly two places.",
  "solution": "One swap changes exactly two places. In $0\\,1\\,2\\,7$ three cards ($2$, $0$ and $1$) have moved, so it cannot be done with one swap. All the other rows differ in just two places."
 },
 {
  "n": 2,
  "topic": "Algebra & Word Problems",
  "q": "A fly has 6 legs, a spider has 8. Together, 3 flies and 2 spiders have as many legs as 9 chickens and ...",
  "options": [
   "2 cats",
   "3 cats",
   "4 cats",
   "5 cats",
   "6 cats"
  ],
  "answer": "C",
  "idea": "Count the legs",
  "how": "First count the legs on one side. Then take the chickens away and see which animals fit the rest.",
  "steps": [
   "$3$ flies have $3 \\times 6 = 18$ legs and $2$ spiders have $2 \\times 8 = 16$. Together $34$ legs.",
   "$9$ chickens have $18$ legs. So $34 - 18 = 16$ legs are missing.",
   "Test the choices: which animals have $16$ legs together?"
  ],
  "remember": "Count legs: animals × legs, then share the rest.",
  "solution": "There are $3 \\times 6 + 2 \\times 8 = 34$ legs. Nine chickens have $18$. The other $16$ legs belong to $16 \\div 4 = 4$ cats."
 },
 {
  "n": 3,
  "topic": "Geometry & Spatial",
  "q": "Alice has 4 pieces like the one at the top. Which picture can she **not** make from these 4 pieces?",
  "image": "kangaroo56-2017/q3.png",
  "imageWidth": 760,
  "options": [
   "Picture (A)",
   "Picture (B)",
   "Picture (C)",
   "Picture (D)",
   "Picture (E)"
  ],
  "answer": "E",
  "idea": "Fit the bars one at a time",
  "how": "Try to put the bars into each picture. Start in a corner or at the end of an arm, because there the bar can lie in only one way.",
  "steps": [
   "Look at a square at the end of a row that has only one neighbour. The bar there must lie along that row.",
   "Draw this bar and cross it out. Go on with the next end.",
   "If at the end the squares that are left don't lie in one straight line, the picture is impossible."
  ],
  "remember": "Begin at the ends, where a piece can lie in only one way.",
  "solution": "In E the bars at the left ends of the top and bottom rows must lie flat, and so must the bar at the right end. What is left is $3$ squares that are not in one straight line. So E cannot be made. The others can."
 },
 {
  "n": 4,
  "topic": "Number Theory & Arithmetic",
  "q": "Kalle knows that 1111 × 1111 = 1234321. How much is 1111 × 2222?",
  "options": [
   "3456543",
   "2345432",
   "2234322",
   "2468642",
   "4321234"
  ],
  "answer": "D",
  "idea": "2222 is twice 1111",
  "how": "Don't multiply again. Compare the new problem with the one Kalle already knows.",
  "steps": [
   "$2222$ is $2 \\times 1111$.",
   "So the result is twice as large: $2 \\times 1234321$."
  ],
  "remember": "Look how the new problem is related to the one you know.",
  "solution": "$1111 \\times 2222 = 2 \\times 1111 \\times 1111 = 2 \\times 1234321 = 2468642$."
 },
 {
  "n": 5,
  "topic": "Logic & Patterns",
  "q": "On a planet there are 10 islands and 12 bridges. All bridges are open for traffic right now. What is the smallest number of bridges that must be closed to stop the traffic between A and B?",
  "image": "kangaroo56-2017/q5.png",
  "imageWidth": 211,
  "options": [
   "1",
   "2",
   "3",
   "4",
   "5"
  ],
  "answer": "B",
  "idea": "Find the narrow places",
  "how": "Find all the ways from A to B. To stop the traffic, you must close at least one bridge on every way.",
  "steps": [
   "There is one way along the top and another one along the bottom. They have no bridge in common, so one closed bridge isn't enough.",
   "Look for the narrow place on the top way: a single bridge that everybody must cross. Do the same for the bottom way.",
   "Close these bridges and check that nobody can get from A to B. How many did you close?"
  ],
  "remember": "To stop all ways, find the narrow places on each way.",
  "solution": "There is a separate way along the top and along the bottom, so $1$ bridge is not enough. On the top way and on the bottom way there is one bridge that everybody must cross. Closing these two stops all the traffic. So $2$."
 },
 {
  "n": 6,
  "topic": "Algebra & Word Problems",
  "q": "Jane, Kate and Lynn go for a walk. Jane walks up front, Kate walks in the middle and Lynn walks behind. Jane weighs 500 kg more than Kate. Kate weighs 1000 kg less than Lynn. Which of the following pictures shows Jane, Kate and Lynn in the right order?",
  "image": "kangaroo56-2017/q6.png",
  "imageWidth": 760,
  "options": [
   "Picture (A)",
   "Picture (B)",
   "Picture (C)",
   "Picture (D)",
   "Picture (E)"
  ],
  "answer": "A",
  "idea": "Put the weights in order",
  "how": "Give Kate an easy weight and work out the others. Then put them in the order in which they walk.",
  "steps": [
   "Say Kate weighs $1000$ kg. Then Jane weighs $1500$ kg.",
   "Kate weighs $1000$ kg less than Lynn, so Lynn weighs $2000$ kg.",
   "From the front: Jane (medium), Kate (small), Lynn (large). The rhinos walk to the left, so the front is on the left."
  ],
  "remember": "Give one of them an easy weight and work out the others.",
  "solution": "If Kate weighs $1000$ kg, Jane weighs $1500$ kg and Lynn weighs $2000$ kg. From the front: medium, small, large. The rhinos walk to the left, so it is picture A."
 },
 {
  "n": 7,
  "topic": "Number Theory & Arithmetic",
  "q": "A special die has a number on each face. The sums of the numbers on opposite faces are all equal. Five of the numbers are 5, 6, 9, 11 and 14. What number is on the sixth face?",
  "options": [
   "4",
   "7",
   "8",
   "13",
   "15"
  ],
  "answer": "E",
  "idea": "Find two pairs with the same sum",
  "how": "Opposite faces have equal sums. Among the five numbers there are two complete pairs. Find two pairs with the same sum.",
  "steps": [
   "Take the largest with a small one: $14 + 6 = 20$. Is there another pair with $20$? Yes, $9 + 11 = 20$.",
   "So the sum is $20$, and the number $5$ has no partner yet. What is it?"
  ],
  "remember": "If pairs have the same sum, the smallest goes with a large one.",
  "solution": "$6 + 14 = 20$ and $9 + 11 = 20$. So the partner of $5$ is $20 - 5 = 15$."
 },
 {
  "n": 8,
  "topic": "Number Theory & Arithmetic",
  "q": "Martin wants to colour the squares of the rectangle so that $\\frac{1}{3}$ of all squares are blue and half of all squares are yellow. The rest are to be coloured red. How many squares will he colour red?",
  "image": "kangaroo56-2017/q8.png",
  "imageWidth": 153,
  "options": [
   "1",
   "2",
   "3",
   "4",
   "5"
  ],
  "answer": "C",
  "idea": "Count the squares",
  "how": "Count all the squares first. Then work out each colour and take them away.",
  "steps": [
   "The rectangle has $6 \\times 3 = 18$ squares.",
   "Blue is one third: $18 \\div 3 = 6$. Yellow is one half: $18 \\div 2 = 9$.",
   "Red is what is left from $18$."
  ],
  "remember": "For a third and a half, count all the squares first.",
  "solution": "There are $6 \\times 3 = 18$ squares. Blue: $6$. Yellow: $9$. Red: $18 - 6 - 9 = 3$."
 },
 {
  "n": 9,
  "topic": "Algebra & Word Problems",
  "q": "While Peter is solving 2 problems on the \"Kangaroo\" contest, Nick in a younger group manages to solve three problems. Totally the boys solved 30 problems. How many problems did Nick solve more than Peter?",
  "options": [
   "5",
   "6",
   "7",
   "8",
   "9"
  ],
  "answer": "B",
  "idea": "Work in rounds",
  "how": "Put the problems in rounds. In one round Peter solves 2 and Nick solves 3.",
  "steps": [
   "One round is $2 + 3 = 5$ problems. So $30$ problems are $30 \\div 5 = 6$ rounds.",
   "In each round Nick solves $1$ problem more than Peter. How many more is that in $6$ rounds?"
  ],
  "remember": "Work in rounds: what happens in one round?",
  "solution": "In each round they solve $5$ problems, so there are $30 \\div 5 = 6$ rounds. Nick solves $1$ more in each round: $6$ more."
 },
 {
  "n": 10,
  "topic": "Geometry & Spatial",
  "q": "Bob folded a piece of paper, used a hole puncher and punched exactly one hole. The unfolded paper is shown at the top. Which picture shows the lines along which Bob folded the paper?",
  "image": "kangaroo56-2017/q10.png",
  "imageWidth": 760,
  "options": [
   "Picture (A)",
   "Picture (B)",
   "Picture (C)",
   "Picture (D)",
   "Picture (E)"
  ],
  "answer": "D",
  "idea": "Holes are mirror images",
  "how": "A fold line is like a mirror. It lies exactly halfway between two holes, and it crosses the line between them at a right angle.",
  "steps": [
   "Join two neighbouring holes with a line. The fold goes through the middle of this line and stands upright on it.",
   "All the holes lie on one diagonal. So the folds run in the direction of the other diagonal. Which picture shows such lines?"
  ],
  "remember": "A fold is a mirror. It lies halfway between two matching holes.",
  "solution": "Every fold line is a mirror between neighbouring holes. The holes lie along one diagonal, so the mirror lines must run across it, in the direction of the other diagonal. That is picture D."
 },
 {
  "n": 11,
  "topic": "Algebra & Word Problems",
  "q": "Each box of the diagram shown contains a natural number. The sum of the numbers in first three boxes is equal to 21, and the sum of the numbers in the last three boxes is equal to 27. The sum of all numbers is equal to 37. What is the number written in the grey cell?",
  "image": "kangaroo56-2017/q11.png",
  "imageWidth": 192,
  "options": [
   "3",
   "6",
   "10",
   "11",
   "16"
  ],
  "answer": "D",
  "idea": "The grey box is counted twice",
  "how": "The grey box belongs to the first three and also to the last three. So if you add both sums, it's counted twice.",
  "steps": [
   "Add both sums: $21 + 27 = 48$.",
   "All the boxes together are only $37$. What is more than $37$ comes from the grey box, which was counted twice."
  ],
  "remember": "If two groups overlap, sum − total = the shared part.",
  "solution": "$21 + 27 = 48$ counts the grey box twice. All the boxes together are $37$, so the grey number is $48 - 37 = 11$."
 },
 {
  "n": 12,
  "topic": "Logic & Patterns",
  "q": "The 5 keys fit the 5 padlocks. The digits on the keys stand for the letters on the padlocks. What is written on the last key?",
  "image": "kangaroo56-2017/q12.png",
  "imageWidth": 404,
  "options": [
   "382",
   "282",
   "284",
   "823",
   "824"
  ],
  "answer": "C",
  "idea": "Crack the code",
  "how": "It's a secret code: each letter is always the same digit. Begin with a word that has a special pattern.",
  "steps": [
   "DAD begins and ends with the same letter. The only key like that is $414$. So D $= 4$ and A $= 1$.",
   "Now look at the keys that have $1$ and $4$ in them: $124$ is ABD, so B $= 2$, and $184$ is AHD, so H $= 8$.",
   "The last key belongs to the lock BHD. Write down the digits."
  ],
  "remember": "In a code, look for something repeated: same first and last.",
  "solution": "$414$ fits DAD, so D $= 4$ and A $= 1$. Then $124$ is ABD, so B $= 2$, and $184$ is AHD, so H $= 8$. $812$ is HAB. The last key fits BHD: $284$."
 },
 {
  "n": 13,
  "topic": "Number Theory & Arithmetic",
  "q": "Tom writes all the numbers from 1 to 20 in a row and obtains the 31-digit number 1234567891011121314151617181920. Then he deletes 24 of the 31 digits such that the remaining number is as large as possible. Which number does he get?",
  "options": [
   "9671819",
   "9567892",
   "9781920",
   "9912345",
   "9818192"
  ],
  "answer": "C",
  "idea": "The first digit matters most",
  "how": "Seven digits stay. The first digit counts most, so make it as big as possible. Then do the same for the second digit, and so on. But enough digits must be left.",
  "steps": [
   "The first $9$ in the row can stay in front: there are many digits after it. So the number begins with $9$.",
   "After the second digit you need $5$ more. The $8$ of $18$ has only $1, 9, 2, 0$ after it: too few. The $7$ of $17$ has enough. So the number begins with $97$.",
   "After the $7$ come $1, 8, 1, 9, 2, 0$. You need five of them, so leave out one. Which one makes the number largest?"
  ],
  "remember": "For the largest number, choose the first digit as big as you can, but leave enough digits.",
  "solution": "Keep $9$ first. For the second digit, at least $5$ digits must follow. The $8$ in $18$ has only $1, 9, 2, 0$ after it, too few. The $7$ in $17$ works. After it come $1, 8, 1, 9, 2, 0$, and the best five digits are $8, 1, 9, 2, 0$. The number is $9781920$."
 },
 {
  "n": 14,
  "topic": "Number Theory & Arithmetic",
  "q": "Which number should be written in the circle with the question mark?",
  "image": "kangaroo56-2017/q14.png",
  "imageWidth": 171,
  "options": [
   "10",
   "11",
   "12",
   "13",
   "14"
  ],
  "answer": "D",
  "idea": "Something times zero",
  "how": "You don't know the first number, but you don't need it: something times 0 is always 0. So start after that arrow.",
  "steps": [
   "After $\\times 0$ there is a $0$ in the circle.",
   "Follow the arrows: $0 + 6 = 6$, then $6 \\times 4 = 24$.",
   "Go on: $24 - 15 = 9$. The last arrow says $+4$."
  ],
  "remember": "Times 0 always gives 0. Start there.",
  "solution": "After $\\times 0$ the number is $0$. Then $0 + 6 = 6$, $6 \\times 4 = 24$, $24 - 15 = 9$ and $9 + 4 = 13$."
 },
 {
  "n": 15,
  "topic": "Algebra & Word Problems",
  "q": "When we add the numbers in each row and in each column we get the results shown. Which statement is true?",
  "image": "kangaroo56-2017/q15.png",
  "imageWidth": 105,
  "options": [
   "$a$ is equal to $d$",
   "$b$ is equal to $c$",
   "$a$ is greater than $d$",
   "$a$ is less than $d$",
   "$c$ is greater than $b$"
  ],
  "answer": "D",
  "idea": "Compare two sums that share a letter",
  "how": "Look at two sums that have one letter in common. The difference between the sums must come from the other letters.",
  "steps": [
   "From the table: $a + b = 2$ and $b + d = 4$. Both contain $b$.",
   "The second sum is $2$ more. So $d$ is $2$ more than $a$. Which statement says this?"
  ],
  "remember": "Two sums with a shared number: compare only the rest.",
  "solution": "$a + b = 2$ and $b + d = 4$. Both contain $b$, and the second sum is $2$ larger. So $d$ is $2$ larger than $a$: $a$ is less than $d$."
 },
 {
  "n": 16,
  "topic": "Algebra & Word Problems",
  "q": "Peter went hiking in the mountains for 5 days. He started on Monday and his last trip was on Friday. Each day he walked 2 km more than the day before. When the tour was over, his total distance was 70 km. What distance did Peter walk on Thursday?",
  "options": [
   "12 km",
   "13 km",
   "14 km",
   "15 km",
   "16 km"
  ],
  "answer": "E",
  "idea": "The middle day is the average",
  "how": "The distance grows by the same amount every day. Then the middle day is exactly the average.",
  "steps": [
   "There are $5$ days and $70$ km: the average is $70 \\div 5 = 14$ km.",
   "The middle day is Wednesday, so he walked $14$ km on Wednesday. Thursday is one day later."
  ],
  "remember": "With equal steps, the middle day is the average.",
  "solution": "Wednesday is the average: $70 \\div 5 = 14$ km. Thursday is $2$ km more: $16$ km."
 },
 {
  "n": 17,
  "topic": "Geometry & Spatial",
  "q": "There is a picture of a kangaroo in the first triangle. Dotted lines act as mirrors. The first 2 reflections are shown. What does the reflection look like in the shaded triangle?",
  "image": "kangaroo56-2017/q17.png",
  "imageWidth": 760,
  "options": [
   "Triangle (A)",
   "Triangle (B)",
   "Triangle (C)",
   "Triangle (D)",
   "Triangle (E)"
  ],
  "answer": "E",
  "idea": "The pattern repeats",
  "how": "Each dotted line is a mirror. Go from triangle to triangle and mirror the kangaroo each time. After six triangles it looks like the first one again.",
  "steps": [
   "You could mirror it five times. It's quicker to go the other way around: the shaded triangle is next to the place where the first picture would come again.",
   "So mirror the first kangaroo only once, in the left side of its triangle.",
   "Look at the head: after this mirror it's at the top, and the tail points down to the right. Find this picture."
  ],
  "remember": "Two mirrors after each other turn the picture.",
  "solution": "After six reflections the pattern repeats: a seventh triangle would look exactly like the first. The shaded triangle is the one just before it, so it is the mirror image of the first triangle in its left side. There the head is at the top and the tail points down to the right: picture E."
 },
 {
  "n": 18,
  "topic": "Algebra & Word Problems",
  "q": "Boris believes his watch is 8 minutes slow. In fact, his watch is 7 minutes fast. Boris has looked at his watch and decided that now is 12:00. What is the correct time?",
  "options": [
   "11:45",
   "11:53",
   "11:59",
   "12:07",
   "12:15"
  ],
  "answer": "A",
  "idea": "What does the watch really show?",
  "how": "Go backwards. First find what the watch really showed, then correct it by its real mistake.",
  "steps": [
   "Boris thinks the watch is $8$ minutes slow, so he adds $8$ minutes to what he sees. He got 12:00, so the watch shows 11:52.",
   "In fact the watch is $7$ minutes fast. So the correct time is $7$ minutes earlier than 11:52."
  ],
  "remember": "Ask first what the watch shows, then what is true.",
  "solution": "Boris thinks the watch is slow, so he adds $8$ minutes: the watch shows $11{:}52$. It is really $7$ minutes fast, so the correct time is $11{:}45$."
 },
 {
  "n": 19,
  "topic": "Geometry & Spatial",
  "q": "Rafael has three squares. The first one has side length 2 cm. The second one has side length 4 cm and a vertex is placed in the centre of the first square. The last one has side length 6 cm and a vertex is placed in the centre of the second square, as shown in the picture. What is the area of the figure?",
  "image": "kangaroo56-2017/q19.png",
  "imageWidth": 138,
  "options": [
   "32 cm²",
   "51 cm²",
   "27 cm²",
   "16 cm²",
   "6 cm²"
  ],
  "answer": "B",
  "idea": "Take away the overlaps",
  "how": "Add the areas of the three squares. Then take away the overlaps, because they were counted twice.",
  "steps": [
   "$2 \\times 2 = 4$, $4 \\times 4 = 16$ and $6 \\times 6 = 36$. Together $56$ cm².",
   "When a corner lies in the centre of a square, it covers a quarter of that square. So the overlaps are $4 \\div 4 = 1$ and $16 \\div 4 = 4$.",
   "Take $1$ and $4$ away from $56$."
  ],
  "remember": "Area of joined shapes = sum − overlaps.",
  "solution": "The areas add up to $4 + 16 + 36 = 56$. The overlaps are a quarter of the first square ($1$) and a quarter of the second ($4$). The figure has area $56 - 1 - 4 = 51$ cm²."
 },
 {
  "n": 20,
  "topic": "Algebra & Word Problems",
  "q": "Four players scored goals in a handball match. All of them scored a different number of goals. Among the four Mike was the one who scored the least number of goals. The other three have scored 20 goals in total. What is the largest number of goals Mike could have scored?",
  "options": [
   "2",
   "3",
   "4",
   "5",
   "6"
  ],
  "answer": "C",
  "idea": "Test a number for Mike",
  "how": "Mike has the smallest number. So choose a number for Mike and find the least that the other three must have. It can't be more than 20.",
  "steps": [
   "If Mike has $6$, the others have at least $7 + 8 + 9 = 24$. That's too many.",
   "If Mike has $5$, the others have at least $6 + 7 + 8 = 21$. Still too many. Try the next number."
  ],
  "remember": "Make the others as small as possible and see if there is enough.",
  "solution": "If Mike had $5$ goals, the others would have at least $6 + 7 + 8 = 21$, too many. With $4$: $5 + 6 + 9 = 20$ works. So $4$."
 },
 {
  "n": 21,
  "topic": "Geometry & Spatial",
  "q": "A bar consists of 2 grey cubes and 1 white cube glued together, as shown at the top. Which figure can be built from 9 such bars?",
  "image": "kangaroo56-2017/q21.png",
  "imageWidth": 760,
  "options": [
   "Figure (A)",
   "Figure (B)",
   "Figure (C)",
   "Figure (D)",
   "Figure (E)"
  ],
  "answer": "A",
  "idea": "White is always at the end of a bar",
  "how": "Every bar is three cubes in a straight line with the white cube at an end. So next to each white cube there must be two grey ones in a line.",
  "steps": [
   "Take a white cube in a picture. Look along its three directions: left–right, front–back and up–down. In one of them the next two cubes must be grey (or hidden).",
   "Test the white cubes in the corners first. If you see the wrong colours in all three directions, the picture is impossible.",
   "Do this for each picture and cross out the ones that don't work."
  ],
  "remember": "Look for a place where only one piece can fit.",
  "solution": "A white cube needs two grey cubes in one straight line with it, and it must be at the end. In B, the white cube at the right of the middle row has no line like that. In C and D, the same is true for the white cube at the top left corner. In E, the bars that are forced by the visible cubes get in each other's way. Only A can be filled with $9$ bars."
 },
 {
  "n": 22,
  "topic": "Counting & Probability",
  "q": "The numbers 1, 2, 3, 4, and 5 have to be written in the five cells in the figure in the following way: If a number is just below another number, it has to be greater. If a number is just to the right of another number, it has to be greater. In how many ways can this be done?",
  "image": "kangaroo56-2017/q22.png",
  "imageWidth": 113,
  "options": [
   "3",
   "4",
   "5",
   "6",
   "8"
  ],
  "answer": "D",
  "idea": "The corner comes first",
  "how": "Numbers get bigger to the right and downwards. So the corner cell is the smallest. Then you only have to decide which numbers go to the right.",
  "steps": [
   "The corner must be $1$, because all the others are to the right of it or below it.",
   "The other four numbers are $2, 3, 4, 5$. Two of them go to the right, two go down. Their order is always from small to big, so it's fixed.",
   "Count the ways to choose two numbers out of four: $4 \\times 3 \\div 2$."
  ],
  "remember": "The smallest number goes where nothing may be smaller before it.",
  "solution": "The corner must be $1$. Choose two of the other four numbers for the row; their order is fixed, and the rest go down in fixed order. There are $\\frac{4 \\times 3}{2} = 6$ ways."
 },
 {
  "n": 23,
  "topic": "Counting & Probability",
  "q": "8 kangaroos stood in a line as shown in picture 1. At some point, two kangaroos standing side by side and facing each other exchanged places by jumping past each other (picture 2). This was repeated until no more jumps were possible. How many exchanges were made?",
  "image": "kangaroo56-2017/q23.png",
  "imageWidth": 545,
  "options": [
   "2",
   "10",
   "12",
   "13",
   "16"
  ],
  "answer": "D",
  "idea": "Who must pass whom?",
  "how": "A kangaroo that looks right must pass every kangaroo in front of it that looks left. So count these pairs. You don't have to play the whole game.",
  "steps": [
   "Write the directions from the picture: R R R L R R L L.",
   "For the first L, count the R's to its left: $3$. For the second L: $5$.",
   "For the last L there are also $5$. Add the three numbers."
  ],
  "remember": "Count who has to pass whom.",
  "solution": "The directions are right, right, right, left, right, right, left, left. The first left-looking one is passed by $3$, the next by $5$ and the last by $5$. Total $3 + 5 + 5 = 13$."
 },
 {
  "n": 24,
  "topic": "Algebra & Word Problems",
  "q": "After driving $\\frac{5}{8}$ of the distance, there are 54 km left. What is the total distance?",
  "options": [
   "120 km",
   "140 km",
   "144 km",
   "160 km",
   "192 km"
  ],
  "answer": "C",
  "idea": "What fraction is left?",
  "how": "Find what part of the way is left. This part is 54 km. Then go down to one eighth and up to the whole.",
  "steps": [
   "$\\frac{5}{8}$ is done, so $\\frac{8}{8} - \\frac{5}{8} = \\frac{3}{8}$ is left. That's $54$ km.",
   "One eighth is $54 \\div 3 = 18$ km. The whole way has $8$ eighths."
  ],
  "remember": "If you know the part that is left, find one eighth first.",
  "solution": "$\\frac{3}{8}$ of the way is $54$ km, so $\\frac{1}{8}$ is $18$ km. The whole way is $8 \\times 18 = 144$ km."
 },
 {
  "n": 25,
  "topic": "Counting & Probability",
  "q": "How many three-digit numbers have the product of their digits less than 2?",
  "options": [
   "1",
   "181",
   "180",
   "171",
   "172"
  ],
  "answer": "E",
  "idea": "Product 0 or 1",
  "how": "Less than 2 means the product is 0 or 1. Count these two cases separately.",
  "steps": [
   "Product $1$: all the digits are $1$. That's only the number $111$.",
   "Product $0$: there's at least one zero. Count the opposite. Numbers with no zero: $9 \\times 9 \\times 9 = 729$ of the $900$ three-digit numbers.",
   "So $900 - 729 = 171$ numbers have a zero. Add the number $111$."
  ],
  "remember": "Count those without a zero and subtract.",
  "solution": "There are $900$ three-digit numbers, and $9 \\times 9 \\times 9 = 729$ have no zero. So $171$ have a zero and product $0$. Also $111$ has product $1$. Total $172$."
 },
 {
  "n": 26,
  "topic": "Logic & Patterns",
  "q": "A bag contains only red marbles and green marbles. For any 5 marbles we pick, at least one is red; for any 6 marbles we pick, at least one is green. What is the largest number of marbles that the bag can contain?",
  "options": [
   "11",
   "10",
   "9",
   "8",
   "7"
  ],
  "answer": "C",
  "idea": "How many of one colour?",
  "how": "Turn each sentence around. If there is always a red one among 5 marbles, then you can't find 5 green ones.",
  "steps": [
   "Any $5$ marbles have a red one. So there are at most $4$ green marbles.",
   "Any $6$ marbles have a green one. So there are at most $5$ red marbles. Add both."
  ],
  "remember": "\"Among any 5 there is a red one\" means at most 4 are green.",
  "solution": "There cannot be $5$ green marbles, so at most $4$. There cannot be $6$ red marbles, so at most $5$. Together at most $9$."
 },
 {
  "n": 27,
  "topic": "Logic & Patterns",
  "q": "Ala likes even numbers, Beata likes numbers divisible by 3, Celina likes numbers divisible by 5. Each of these three girls went separately to a basket containing 8 balls with numbers written on them, and took all the balls with numbers she likes. It turned out that Ala collected balls with numbers 32 and 52, Beata – 24, 33 and 45, Celina – 20, 25 and 35. In what order did the girls approach the basket?",
  "options": [
   "Ala, Celina, Beata",
   "Celina, Beata, Ala",
   "Beata, Ala, Celina",
   "Beata, Celina, Ala",
   "Celina, Ala, Beata"
  ],
  "answer": "D",
  "idea": "Who took a ball that somebody else also likes?",
  "how": "Look for a number that two girls like. The girl who has it was there first.",
  "steps": [
   "$45$ can be divided by $3$ and by $5$. Beata and Celina both like it, and Beata has it. So Beata came before Celina.",
   "$20$ is even and can be divided by $5$. Ala and Celina both like it, and Celina has it. So who came before Ala?"
  ],
  "remember": "Who took something that another one would like, came earlier.",
  "solution": "Beata took $45$, which Celina also likes, so Beata was before Celina. Celina took $20$, which Ala likes, so Celina was before Ala. The order is Beata, Celina, Ala."
 },
 {
  "n": 28,
  "topic": "Number Theory & Arithmetic",
  "q": "John wants to write a natural number in each box in the diagram such that each number above the bottom row is the sum of the two numbers in the boxes immediately underneath. What is the largest number of odd numbers that John can write?",
  "image": "kangaroo56-2017/q28.png",
  "imageWidth": 174,
  "options": [
   "4",
   "5",
   "6",
   "7",
   "8"
  ],
  "answer": "D",
  "idea": "Odd plus odd is even",
  "how": "Odd + odd is even. So a box and the two boxes below it can never all be odd: at least one of the three is even.",
  "steps": [
   "There are $4 + 3 + 2 + 1 = 10$ boxes. You can split them into three groups of three (a box and the two below it) and one single box.",
   "In each group at least one number is even. So at least $3$ boxes are even.",
   "Check that it works with the bottom row odd, odd, even, odd. How many odd boxes do you get at most?"
  ],
  "remember": "Odd + odd = even. So three boxes in a small triangle are never all odd.",
  "solution": "A box and the two below it are never all odd, so each such group has an even number. The $10$ boxes can be split into $3$ groups of this kind and one single box, so at least $3$ are even. The bottom row odd, odd, even, odd gives $3 + 2 + 1 + 1 = 7$ odd numbers. So $7$."
 },
 {
  "n": 29,
  "topic": "Counting & Probability",
  "q": "Julia has four different coloured pencils and wants to use some or all of them to paint the map of an island divided into four nations, as in the picture. If two nations with a common border cannot have the same colour, in how many ways can she colour the map of the island?",
  "image": "kangaroo56-2017/q29.png",
  "imageWidth": 170,
  "options": [
   "12",
   "18",
   "24",
   "36",
   "48"
  ],
  "answer": "E",
  "idea": "Colour one country at a time",
  "how": "Colour one country after another. For each one, count how many colours are still allowed, and multiply. Begin with the countries that touch the most others.",
  "steps": [
   "Three of the countries all touch each other, so they need three different colours. The first one can have any of $4$ colours, the second $3$, the third $2$.",
   "That's $4 \\times 3 \\times 2 = 24$ ways for these three.",
   "The last country touches only two of them. So $4 - 2 = 2$ colours are left for it. Multiply."
  ],
  "remember": "Colour the piece with the most neighbours first.",
  "solution": "Three of the countries touch each other: $4 \\times 3 \\times 2 = 24$ ways. The country on the right touches only two of them, so it has $2$ possible colours. Total $24 \\times 2 = 48$."
 },
 {
  "n": 30,
  "topic": "Logic & Patterns",
  "q": "In each cell of a 6 × 6 board there is a lamp. We say that two lamps in this board are neighbors if they lie in cells with a common side. Initially some lamps are lit and, each minute, every lamp having at least two lit neighboring lamps is lit. What is the minimum number of lamps that need to be lit initially, in order to ensure that, at some time, all lamps will be lit?",
  "options": [
   "4",
   "5",
   "6",
   "7",
   "8"
  ],
  "answer": "C",
  "idea": "Look at the edge of the lit area",
  "how": "Look at the edge around the lit area. When a new lamp has two lit neighbours, the edge doesn't get longer. So the edge at the start must already be long enough.",
  "steps": [
   "At the end all lamps are lit. The edge around the board is $4 \\times 6 = 24$ long.",
   "One single lamp has an edge of $4$. The edge never grows, so the lamps at the start need an edge of at least $24$.",
   "How many lamps with an edge of $4$ do you need for $24$? Check your number with lamps on a diagonal."
  ],
  "remember": "Look for something that can't grow, like the perimeter here.",
  "solution": "Lighting a lamp with at least two lit neighbours never increases the perimeter of the lit area. At the end it is $4 \\times 6 = 24$. One lamp has perimeter $4$, so at least $24 \\div 4 = 6$ lamps are needed. Six lamps on a diagonal are enough."
 }
]);
