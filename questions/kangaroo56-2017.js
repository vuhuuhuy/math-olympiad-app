addPaper("kangaroo56-2017", [
{
 "n": 1,
 "topic": "Logic & Patterns",
 "q": "Four cards lie in a row, as shown at the top. Which row of cards can you **not** get if you may swap only two cards?",
 "options": ["Row (A)", "Row (B)", "Row (C)", "Row (D)", "Row (E)"],
 "answer": "B",
 "solution": "One swap changes exactly two places. In $0\\,1\\,2\\,7$ three cards ($2$, $0$ and $1$) have moved, so it cannot be done with one swap. All the other rows differ in just two places.",
 "idea": "One swap changes two places",
 "hints": [
  "After one swap, exactly two cards are in a different place.",
  "Compare each row with 2 0 1 7 and count the places that changed."
 ],
 "image": "kangaroo56-2017/q1.png",
 "imageWidth": 760,
 "remember": "One swap changes exactly two places."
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
 "solution": "There are $3 \\times 6 + 2 \\times 8 = 34$ legs. Nine chickens have $18$. The other $16$ legs belong to $16 \\div 4 = 4$ cats.",
 "idea": "Count the legs",
 "hints": [
  "Work out the legs of 3 flies and 2 spiders.",
  "A chicken has 2 legs and a cat has 4."
 ],
 "remember": "Count legs: animals × legs, then share the rest."
},
{
 "n": 3,
 "topic": "Geometry & Spatial",
 "q": "Alice has 4 pieces like the one at the top. Which picture can she **not** make from these 4 pieces?",
 "options": ["Picture (A)", "Picture (B)", "Picture (C)", "Picture (D)", "Picture (E)"],
 "answer": "E",
 "solution": "In E the bars at the left ends of the top and bottom rows must lie flat, and so must the bar at the right end. What is left is $3$ squares that are not in one straight line. So E cannot be made. The others can.",
 "idea": "Fit the bars one at a time",
 "hints": [
  "Start at the end of a long arm. The bar there can only lie in one way.",
  "In each picture, place the bars at the ends first and look at what is left."
 ],
 "image": "kangaroo56-2017/q3.png",
 "imageWidth": 760,
 "remember": "Begin at the ends, where a piece can lie in only one way."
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
 "solution": "$1111 \\times 2222 = 2 \\times 1111 \\times 1111 = 2 \\times 1234321 = 2468642$.",
 "idea": "2222 is twice 1111",
 "hints": [
  "How is 2222 related to 1111?",
  "Double the known result."
 ],
 "remember": "Look how the new problem is related to the one you know."
},
{
 "n": 5,
 "topic": "Logic & Patterns",
 "q": "On a planet there are 10 islands and 12 bridges. All bridges are open for traffic right now. What is the smallest number of bridges that must be closed to stop the traffic between A and B?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "5"
 ],
 "answer": "B",
 "solution": "There is a separate way along the top and along the bottom, so $1$ bridge is not enough. On the top way and on the bottom way there is one bridge that everybody must cross. Closing these two stops all the traffic. So $2$.",
 "idea": "Find the narrow places",
 "hints": [
  "There is a way from A to B along the top and another along the bottom.",
  "Look for a single bridge on each way that all traffic must use."
 ],
 "image": "kangaroo56-2017/q5.png",
 "imageWidth": 211,
 "remember": "To stop all ways, find the narrow places on each way."
},
{
 "n": 6,
 "topic": "Algebra & Word Problems",
 "q": "Jane, Kate and Lynn go for a walk. Jane walks up front, Kate walks in the middle and Lynn walks behind. Jane weighs 500 kg more than Kate. Kate weighs 1000 kg less than Lynn. Which of the following pictures shows Jane, Kate and Lynn in the right order?",
 "options": ["Picture (A)", "Picture (B)", "Picture (C)", "Picture (D)", "Picture (E)"],
 "answer": "A",
 "solution": "If Kate weighs $1000$ kg, Jane weighs $1500$ kg and Lynn weighs $2000$ kg. From the front: medium, small, large. The rhinos walk to the left, so it is picture A.",
 "idea": "Put the weights in order",
 "hints": [
  "Give Kate a weight, for example 1000 kg. How heavy are the others?",
  "The rhinos walk to the left, so Jane is on the left."
 ],
 "image": "kangaroo56-2017/q6.png",
 "imageWidth": 760,
 "remember": "Give one of them an easy weight and work out the others."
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
 "solution": "$6 + 14 = 20$ and $9 + 11 = 20$. So the partner of $5$ is $20 - 5 = 15$.",
 "idea": "Find two pairs with the same sum",
 "hints": [
  "Five numbers are given: two complete pairs and one single number.",
  "Look for two pairs with equal sums, such as $9 + 11$."
 ],
 "remember": "If pairs have the same sum, the smallest goes with a large one."
},
{
 "n": 8,
 "topic": "Number Theory & Arithmetic",
 "q": "Martin wants to colour the squares of the rectangle so that $\\frac{1}{3}$ of all squares are blue and half of all squares are yellow. The rest are to be coloured red. How many squares will he colour red?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "5"
 ],
 "answer": "C",
 "solution": "There are $6 \\times 3 = 18$ squares. Blue: $6$. Yellow: $9$. Red: $18 - 6 - 9 = 3$.",
 "idea": "Count the squares",
 "hints": [
  "How many small squares does the rectangle have?",
  "Find one third and one half of that number."
 ],
 "image": "kangaroo56-2017/q8.png",
 "imageWidth": 153,
 "remember": "For a third and a half, count all the squares first."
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
 "solution": "In each round they solve $5$ problems, so there are $30 \\div 5 = 6$ rounds. Nick solves $1$ more in each round: $6$ more.",
 "idea": "Work in rounds",
 "hints": [
  "In one round Peter solves 2 and Nick solves 3. How many together?",
  "How many rounds make 30 problems?"
 ],
 "remember": "Work in rounds: what happens in one round?"
},
{
 "n": 10,
 "topic": "Geometry & Spatial",
 "q": "Bob folded a piece of paper, used a hole puncher and punched exactly one hole. The unfolded paper is shown at the top. Which picture shows the lines along which Bob folded the paper?",
 "options": ["Picture (A)", "Picture (B)", "Picture (C)", "Picture (D)", "Picture (E)"],
 "answer": "D",
 "solution": "Every fold line is a mirror between neighbouring holes. The holes lie along one diagonal, so the mirror lines must run across it, in the direction of the other diagonal. That is picture D.",
 "idea": "Holes are mirror images",
 "hints": [
  "A fold line is exactly halfway between two matching holes.",
  "The holes lie on a diagonal. In which direction must the fold lines run?"
 ],
 "image": "kangaroo56-2017/q10.png",
 "imageWidth": 760,
 "remember": "A fold is a mirror. It lies halfway between two matching holes."
},
{
 "n": 11,
 "topic": "Algebra & Word Problems",
 "q": "Each box of the diagram shown contains a natural number. The sum of the numbers in first three boxes is equal to 21, and the sum of the numbers in the last three boxes is equal to 27. The sum of all numbers is equal to 37. What is the number written in the grey cell?",
 "options": [
  "3",
  "6",
  "10",
  "11",
  "16"
 ],
 "answer": "D",
 "solution": "$21 + 27 = 48$ counts the grey box twice. All the boxes together are $37$, so the grey number is $48 - 37 = 11$.",
 "idea": "The grey box is counted twice",
 "hints": [
  "Add the first three boxes and the last three boxes.",
  "What is counted twice in $21 + 27$?"
 ],
 "image": "kangaroo56-2017/q11.png",
 "imageWidth": 192,
 "remember": "If two groups overlap, sum − total = the shared part."
},
{
 "n": 12,
 "topic": "Logic & Patterns",
 "q": "The 5 keys fit the 5 padlocks. The digits on the keys stand for the letters on the padlocks. What is written on the last key?",
 "options": [
  "382",
  "282",
  "284",
  "823",
  "824"
 ],
 "answer": "C",
 "solution": "$414$ fits DAD, so D $= 4$ and A $= 1$. Then $124$ is ABD, so B $= 2$, and $184$ is AHD, so H $= 8$. $812$ is HAB. The last key fits BHD: $284$.",
 "idea": "Crack the code",
 "hints": [
  "Which key has the same first and last digit? Which lock looks like that?",
  "This gives two letters. Use them in the other locks."
 ],
 "image": "kangaroo56-2017/q12.png",
 "imageWidth": 404,
 "remember": "In a code, look for something repeated: same first and last."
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
 "solution": "Keep $9$ first. For the second digit, at least $5$ digits must follow. The $8$ in $18$ has only $1, 9, 2, 0$ after it, too few. The $7$ in $17$ works. After it come $1, 8, 1, 9, 2, 0$, and the best five digits are $8, 1, 9, 2, 0$. The number is $9781920$.",
 "idea": "The first digit matters most",
 "hints": [
  "Seven digits must stay. The first should be as big as possible, with enough digits after it.",
  "You can keep the 9. Then look for the biggest digit that still has five digits after it."
 ],
 "remember": "For the largest number, choose the first digit as big as you can, but leave enough digits."
},
{
 "n": 14,
 "topic": "Number Theory & Arithmetic",
 "q": "Which number should be written in the circle with the question mark?",
 "options": [
  "10",
  "11",
  "12",
  "13",
  "14"
 ],
 "answer": "D",
 "solution": "After $\\times 0$ the number is $0$. Then $0 + 6 = 6$, $6 \\times 4 = 24$, $24 - 15 = 9$ and $9 + 4 = 13$.",
 "idea": "Something times zero",
 "hints": [
  "Start at the arrow with $\\times 0$. What comes out?",
  "Then follow the arrows: $+6$, $\\times 4$, $-15$, $+4$."
 ],
 "image": "kangaroo56-2017/q14.png",
 "imageWidth": 171,
 "remember": "Times 0 always gives 0. Start there."
},
{
 "n": 15,
 "topic": "Algebra & Word Problems",
 "q": "When we add the numbers in each row and in each column we get the results shown. Which statement is true?",
 "options": [
  "$a$ is equal to $d$",
  "$b$ is equal to $c$",
  "$a$ is greater than $d$",
  "$a$ is less than $d$",
  "$c$ is greater than $b$"
 ],
 "answer": "D",
 "solution": "$a + b = 2$ and $b + d = 4$. Both contain $b$, and the second sum is $2$ larger. So $d$ is $2$ larger than $a$: $a$ is less than $d$.",
 "idea": "Compare two sums that share a letter",
 "hints": [
  "$a + b = 2$ and $b + d = 4$. What is different?",
  "Both contain $b$."
 ],
 "image": "kangaroo56-2017/q15.png",
 "imageWidth": 105,
 "remember": "Two sums with a shared number: compare only the rest."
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
 "solution": "Wednesday is the average: $70 \\div 5 = 14$ km. Thursday is $2$ km more: $16$ km.",
 "idea": "The middle day is the average",
 "hints": [
  "Five days with equal steps: the middle day is the average.",
  "Find Wednesday first."
 ],
 "remember": "With equal steps, the middle day is the average."
},
{
 "n": 17,
 "topic": "Geometry & Spatial",
 "q": "There is a picture of a kangaroo in the first triangle. Dotted lines act as mirrors. The first 2 reflections are shown. What does the reflection look like in the shaded triangle?",
 "options": ["Triangle (A)", "Triangle (B)", "Triangle (C)", "Triangle (D)", "Triangle (E)"],
 "answer": "E",
 "solution": "After six reflections the pattern repeats: a seventh triangle would look exactly like the first. The shaded triangle is the one just before it, so it is the mirror image of the first triangle in its left side. There the head is at the top and the tail points down to the right: picture E.",
 "idea": "The pattern repeats",
 "hints": [
  "Follow the reflections one triangle at a time. Watch where the head points.",
  "After six triangles the pattern starts again. So the shaded triangle is also a mirror image of the very first one."
 ],
 "image": "kangaroo56-2017/q17.png",
 "imageWidth": 760,
 "remember": "Two mirrors after each other turn the picture."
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
 "solution": "Boris thinks the watch is slow, so he adds $8$ minutes: the watch shows $11{:}52$. It is really $7$ minutes fast, so the correct time is $11{:}45$.",
 "idea": "What does the watch really show?",
 "hints": [
  "What does Boris do with the time he reads? So what did he read?",
  "If a watch is fast, is the real time earlier or later?"
 ],
 "remember": "Ask first what the watch shows, then what is true."
},
{
 "n": 19,
 "topic": "Geometry & Spatial",
 "q": "Rafael has three squares. The first one has side length 2 cm. The second one has side length 4 cm and a vertex is placed in the centre of the first square. The last one has side length 6 cm and a vertex is placed in the centre of the second square, as shown in the picture. What is the area of the figure?",
 "options": [
  "32 cm²",
  "51 cm²",
  "27 cm²",
  "16 cm²",
  "6 cm²"
 ],
 "answer": "B",
 "solution": "The areas add up to $4 + 16 + 36 = 56$. The overlaps are a quarter of the first square ($1$) and a quarter of the second ($4$). The figure has area $56 - 1 - 4 = 51$ cm².",
 "idea": "Take away the overlaps",
 "hints": [
  "Add the three areas first.",
  "A corner placed at the centre of a square covers a quarter of it."
 ],
 "image": "kangaroo56-2017/q19.png",
 "imageWidth": 138,
 "remember": "Area of joined shapes = sum − overlaps."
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
 "solution": "If Mike had $5$ goals, the others would have at least $6 + 7 + 8 = 21$, too many. With $4$: $5 + 6 + 9 = 20$ works. So $4$.",
 "idea": "Test a number for Mike",
 "hints": [
  "Suppose Mike scored 6. What is the least that the other three could have scored?",
  "Is that more than 20? Then try one less, until it fits."
 ],
 "remember": "Make the others as small as possible and see if there is enough."
},
{
 "n": 21,
 "topic": "Geometry & Spatial",
 "q": "A bar consists of 2 grey cubes and 1 white cube glued together, as shown at the top. Which figure can be built from 9 such bars?",
 "options": ["Figure (A)", "Figure (B)", "Figure (C)", "Figure (D)", "Figure (E)"],
 "answer": "A",
 "solution": "A white cube needs two grey cubes in one straight line with it, and it must be at the end. In B, the white cube at the right of the middle row has no line like that. In C and D, the same is true for the white cube at the top left corner. In E, the bars that are forced by the visible cubes get in each other's way. Only A can be filled with $9$ bars.",
 "idea": "White is always at the end of a bar",
 "hints": [
  "Every cube belongs to a bar: one white end and two grey cubes in the same straight line.",
  "Pick a visible cube and look at the three lines through it. Could one of them be a whole bar?"
 ],
 "image": "kangaroo56-2017/q21.png",
 "imageWidth": 760,
 "remember": "Look for a place where only one piece can fit."
},
{
 "n": 22,
 "topic": "Counting & Probability",
 "q": "The numbers 1, 2, 3, 4, and 5 have to be written in the five cells in the figure in the following way: If a number is just below another number, it has to be greater. If a number is just to the right of another number, it has to be greater. In how many ways can this be done?",
 "options": [
  "3",
  "4",
  "5",
  "6",
  "8"
 ],
 "answer": "D",
 "solution": "The corner must be $1$. Choose two of the other four numbers for the row; their order is fixed, and the rest go down in fixed order. There are $\\frac{4 \\times 3}{2} = 6$ ways.",
 "idea": "The corner comes first",
 "hints": [
  "The number in the corner is smaller than all the others.",
  "Choose which two numbers go to the right. Is their order free?"
 ],
 "image": "kangaroo56-2017/q22.png",
 "imageWidth": 113,
 "remember": "The smallest number goes where nothing may be smaller before it."
},
{
 "n": 23,
 "topic": "Counting & Probability",
 "q": "8 kangaroos stood in a line as shown in picture 1. At some point, two kangaroos standing side by side and facing each other exchanged places by jumping past each other (picture 2). This was repeated until no more jumps were possible. How many exchanges were made?",
 "options": [
  "2",
  "10",
  "12",
  "13",
  "16"
 ],
 "answer": "D",
 "solution": "The directions are right, right, right, left, right, right, left, left. The first left-looking one is passed by $3$, the next by $5$ and the last by $5$. Total $3 + 5 + 5 = 13$.",
 "idea": "Who must pass whom?",
 "hints": [
  "Every kangaroo looking right must pass every kangaroo to its right that looks left.",
  "For each kangaroo looking left, count the ones on its left that look right."
 ],
 "image": "kangaroo56-2017/q23.png",
 "imageWidth": 545,
 "remember": "Count who has to pass whom."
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
 "solution": "$\\frac{3}{8}$ of the way is $54$ km, so $\\frac{1}{8}$ is $18$ km. The whole way is $8 \\times 18 = 144$ km.",
 "idea": "What fraction is left?",
 "hints": [
  "If $\\frac{5}{8}$ is done, $\\frac{3}{8}$ is left.",
  "Find one eighth."
 ],
 "remember": "If you know the part that is left, find one eighth first."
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
 "solution": "There are $900$ three-digit numbers, and $9 \\times 9 \\times 9 = 729$ have no zero. So $171$ have a zero and product $0$. Also $111$ has product $1$. Total $172$.",
 "idea": "Product 0 or 1",
 "hints": [
  "The product is 1 only when all digits are 1.",
  "The product is 0 when there is a zero. Count the numbers without any zero first."
 ],
 "remember": "Count those without a zero and subtract."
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
 "solution": "There cannot be $5$ green marbles, so at most $4$. There cannot be $6$ red marbles, so at most $5$. Together at most $9$.",
 "idea": "How many of one colour?",
 "hints": [
  "If any 5 marbles include a red one, how many green ones can there be?",
  "If any 6 marbles include a green one, how many red ones can there be?"
 ],
 "remember": "\"Among any 5 there is a red one\" means at most 4 are green."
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
 "solution": "Beata took $45$, which Celina also likes, so Beata was before Celina. Celina took $20$, which Ala likes, so Celina was before Ala. The order is Beata, Celina, Ala.",
 "idea": "Who took a ball that somebody else also likes?",
 "hints": [
  "45 is divisible by 3 and by 5. Beata has it.",
  "20 and 24 are even, but Ala does not have them."
 ],
 "remember": "Who took something that another one would like, came earlier."
},
{
 "n": 28,
 "topic": "Number Theory & Arithmetic",
 "q": "John wants to write a natural number in each box in the diagram such that each number above the bottom row is the sum of the two numbers in the boxes immediately underneath. What is the largest number of odd numbers that John can write?",
 "options": [
  "4",
  "5",
  "6",
  "7",
  "8"
 ],
 "answer": "D",
 "solution": "A box and the two below it are never all odd, so each such group has an even number. The $10$ boxes can be split into $3$ groups of this kind and one single box, so at least $3$ are even. The bottom row odd, odd, even, odd gives $3 + 2 + 1 + 1 = 7$ odd numbers. So $7$.",
 "idea": "Odd plus odd is even",
 "hints": [
  "Two odd neighbours have an even number above them.",
  "Look at small triangles of three boxes: they can never be all odd. Try a bottom row like odd, even, odd, odd."
 ],
 "image": "kangaroo56-2017/q28.png",
 "imageWidth": 174,
 "remember": "Odd + odd = even. So three boxes in a small triangle are never all odd."
},
{
 "n": 29,
 "topic": "Counting & Probability",
 "q": "Julia has four different coloured pencils and wants to use some or all of them to paint the map of an island divided into four nations, as in the picture. If two nations with a common border cannot have the same colour, in how many ways can she colour the map of the island?",
 "options": [
  "12",
  "18",
  "24",
  "36",
  "48"
 ],
 "answer": "E",
 "solution": "Three of the countries touch each other: $4 \\times 3 \\times 2 = 24$ ways. The country on the right touches only two of them, so it has $2$ possible colours. Total $24 \\times 2 = 48$.",
 "idea": "Colour one country at a time",
 "hints": [
  "Start with three countries that all touch each other.",
  "How many colours are left for the fourth country? Which countries does it touch?"
 ],
 "image": "kangaroo56-2017/q29.png",
 "imageWidth": 170,
 "remember": "Colour the piece with the most neighbours first."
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
 "solution": "Lighting a lamp with at least two lit neighbours never increases the perimeter of the lit area. At the end it is $4 \\times 6 = 24$. One lamp has perimeter $4$, so at least $24 \\div 4 = 6$ lamps are needed. Six lamps on a diagonal are enough.",
 "idea": "Look at the edge of the lit area",
 "hints": [
  "When a lamp with two lit neighbours is lit, how does the perimeter of the lit area change?",
  "The perimeter never grows. At the end it is 24."
 ],
 "remember": "Look for something that can't grow, like the perimeter here."
}
]);
