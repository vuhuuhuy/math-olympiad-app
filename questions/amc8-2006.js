addPaper("amc8-2006", [
{
 "n": 1,
 "topic": "Algebra & Word Problems",
 "q": "Mindy made three purchases for \\$1.98, \\$5.04 and \\$9.89. What was her total, to the nearest dollar?",
 "options": [
  "\\$10",
  "\\$15",
  "\\$16",
  "\\$17",
  "\\$18"
 ],
 "answer": "D",
 "solution": "Mindy's total was approximately \\$2 + 5 + 10 = \\$17.",
 "idea": "Round, then check",
 "hints": [
  "You need only the nearest dollar. Which whole dollar is each price close to?",
  "Round each price first. Then check that the small errors are too small to matter.",
  "Is \\$1.98 a bit under or a bit over a whole dollar? Do the same for the others, then add the whole dollars."
 ],
 "steps": [
  "Round each of the three prices to the nearest whole dollar: $\\$1.98$ rounds to $\\$2$, $\\$5.04$ rounds to $\\$5$, and $\\$9.89$ rounds to $\\$10$.",
  "Check the rounding errors to be sure the nearest dollar won't shift: $\\$1.98$ is $\\$0.02$ below $\\$2$, $\\$5.04$ is $\\$0.04$ above $\\$5$, and $\\$9.89$ is $\\$0.11$ below $\\$10$. Those tiny differences combine to $-0.02 + 0.04 - 0.11 = -0.09$, which is much less than $\\$0.50$.",
  "Add the three rounded dollar amounts ($2 + 5 + 10$) to find Mindy's total to the nearest dollar."
 ],
 "remember": "Round each number when only a rough total is wanted, and check that the errors stay small."
},
{
 "n": 2,
 "topic": "Algebra & Word Problems",
 "q": "On the AMC 8 contest Billy answers 13 questions correctly, answers 7 questions incorrectly and doesn't answer the last 5. What is his score?",
 "options": [
  "1",
  "6",
  "13",
  "19",
  "26"
 ],
 "answer": "C",
 "solution": "On the AMC 8 a student's score is the number of problems answered correctly. So Billy's score is 13. Because there is no penalty for guessing, if he wants to increase his score, he probably should fill in the last five answers.",
 "idea": "Read the scoring rule",
 "hints": [
  "How does the AMC 8 give points? Do you lose anything for a wrong answer?",
  "On this contest a right answer gives 1 point. Everything else gives 0.",
  "Which of the three numbers in the question matter?"
 ],
 "steps": [
  "Recall how AMC 8 points are awarded: each correct answer earns $1$ point, while each incorrect answer and each unanswered question earns $0$ points (there is no guessing penalty).",
  "Multiply each category of Billy's questions by its point value: multiply his count of correct answers by $1$ point, his $7$ incorrect answers by $0$ points, and his $5$ unanswered questions by $0$ points.",
  "Add the points from all three categories together to find Billy's final score."
 ],
 "remember": "Know the scoring rule. In the AMC 8 there is no penalty, so always answer every question."
},
{
 "n": 3,
 "topic": "Algebra & Word Problems",
 "q": "Elisa swims laps in the pool. When she first started, she completed 10 laps in 25 minutes. Now she can finish 12 laps in 24 minutes. By how many minutes has she improved her lap time?",
 "options": [
  "1/2",
  "3/4",
  "1",
  "2",
  "3"
 ],
 "answer": "A",
 "solution": "When Elisa started, she completed a lap in 25 / 10 = 2.5 minutes. Now she can complete a lap in 24 / 12 = 2 minutes. She has improved her lap time by 2.5 - 2 = 0.5 or 1/2 minute.",
 "idea": "Find the time for one lap",
 "hints": [
  "The number of laps is different. How can you compare fairly?",
  "Find the time for one lap before and one lap now.",
  "Divide the minutes by the laps, both times. Then find the difference."
 ],
 "image": "amc8-2006/q3.png",
 "imageWidth": 300,
 "steps": [
  "Find Elisa's starting time per lap by dividing her total minutes by the number of laps she swam: $\\frac{25\\text{ minutes}}{10\\text{ laps}} = 2.5\\text{ minutes per lap}$.",
  "Calculate her new time per lap the same way: divide $24\\text{ minutes}$ by $12\\text{ laps}$ to get $2\\text{ minutes per lap}$.",
  "Subtract her new lap time from her original lap time ($2.5 - 2$) and convert that decimal into a fraction to find by how many minutes she improved."
 ],
 "remember": "To compare fairly, find the value for one."
},
{
 "n": 4,
 "topic": "Counting & Probability",
 "q": "Initially, a spinner points west. Chenille moves it clockwise $2\\frac{1}{4}$ revolutions and then counterclockwise $3\\frac{3}{4}$ revolutions. In what direction does the spinner point after the two moves?",
 "options": [
  "north",
  "east",
  "south",
  "west",
  "northwest"
 ],
 "answer": "B",
 "solution": "Ignore the number of complete revolutions because they do not affect direction. One-fourth of the distance around the circle clockwise from west is north. Three-fourths of the distance counterclockwise around the circle from north is east. Chenille's spinner points east.",
 "idea": "Forget the full turns",
 "hints": [
  "What happens to the arrow after one full turn?",
  "Full turns bring it back, so look only at the quarter turns.",
  "Start at west. Turn $\\frac14$ clockwise. From there turn $\\frac34$ the other way. Is there a shorter turn that ends in the same place?"
 ],
 "image": "amc8-2006/q4.png",
 "imageWidth": 300,
 "steps": [
  "Notice that any whole number of full revolutions brings the spinner back to where it started, so ignore the $2$ full turns and $3$ full turns and focus only on the fractional turns: $\\frac{1}{4}$ revolution clockwise, followed by $\\frac{3}{4}$ revolution counterclockwise.",
  "Apply the first move starting from west: turning $\\frac{1}{4}$ of a circle clockwise moves the spinner from west to north.",
  "Starting from north, rotate $\\frac{3}{4}$ of a circle counterclockwise (moving opposite a clock's hands: $1$ quarter-turn reaches west, a $2$nd quarter-turn reaches south, then make the $3$rd quarter-turn) to see where the spinner points."
 ],
 "remember": "Full turns change nothing. $\\frac34$ one way is the same as $\\frac14$ the other way."
},
{
 "n": 5,
 "topic": "Geometry & Spatial",
 "q": "Points A, B, C and D are midpoints of the sides of the larger square. If the larger square has area 60, what is the area of the smaller square?",
 "options": [
  "15",
  "20",
  "24",
  "30",
  "40"
 ],
 "answer": "D",
 "solution": "Divide the larger square into 8 congruent triangles, 4 of which make up the smaller square. The area of the smaller square is 4/8 of the area of the larger square, so the area of the smaller square is equal to 30.",
 "idea": "Fold the corners in",
 "hints": [
  "Imagine folding the four corners to the middle. What do they cover?",
  "Join opposite midpoints. The big square becomes four small squares, and each is cut in half.",
  "How many equal triangles are in the big square? How many lie in the small one?"
 ],
 "image": "amc8-2006/q5.png",
 "imageWidth": 300,
 "steps": [
  "Draw two straight lines connecting opposite midpoints (one horizontal and one vertical) across the larger square of area $60$, splitting it into $4$ identical smaller corner squares.",
  "Observe that each side of the tilted inner square is a diagonal of one of those $4$ corner squares, cutting each corner square into $2$ congruent right triangles—giving $8$ identical triangles in total, with $4$ of them inside the smaller square.",
  "Multiply the area of the larger square ($60$) by the fraction $\\frac{4}{8}$ (or $\\frac{1}{2}$) to find the area of the smaller square."
 ],
 "remember": "Joining the midpoints of a square gives a square with half the area."
},
{
 "n": 6,
 "topic": "Geometry & Spatial",
 "q": "The letter T is formed by placing two $2\\text{ inch} \\times 4\\text{ inch}$ rectangles next to each other, as shown. What is the perimeter of the T, in inches?",
 "options": [
  "12",
  "16",
  "20",
  "22",
  "24"
 ],
 "answer": "C",
 "solution": "The perimeter is 4 + 2 + 1 + 4 + 2 + 4 + 1 + 2 = 20 inches. Alternatively, each rectangle has perimeter 2(4) + 2(2) = 12 inches. When the two rectangles are positioned to form the T, a two-inch segment of each rectangle is inside the T and not on the outer border. So the perimeter is 2(12) - 2(2) = 20 inches.",
 "idea": "What disappears inside?",
 "hints": [
  "Two rectangles are put together. Which edges are no longer on the outside?",
  "Add both perimeters and take away the part where they touch. It counts for both rectangles.",
  "How long is the touching edge? How many times must you take it away?"
 ],
 "image": "amc8-2006/q6.png",
 "imageWidth": 300,
 "steps": [
  "Find the perimeter of one $2\\text{ inch} \\times 4\\text{ inch}$ rectangle using $2 \\times (4 + 2) = 12\\text{ inches}$, so two separate rectangles have a total perimeter of $2 \\times 12 = 24\\text{ inches}$.",
  "Look at where the two rectangles meet to form the T: the $2\\text{-inch}$ top edge of the vertical stem touches the bottom edge of the horizontal bar, hiding a $2\\text{-inch}$ segment from each rectangle inside the shape.",
  "Subtract the total hidden length ($2 \\times 2 = 4\\text{ inches}$) from $24\\text{ inches}$ to get the outer perimeter of the T."
 ],
 "remember": "Joined shapes: add the perimeters, then subtract the shared edge twice."
},
{
 "n": 7,
 "topic": "Geometry & Spatial",
 "q": "Circle X has a radius of $\\pi$. Circle Y has a circumference of $8\\pi$. Circle Z has an area of $9\\pi$. List the circles in order from smallest to largest radius.",
 "options": [
  "X, Y, Z",
  "Z, X, Y",
  "Y, X, Z",
  "Z, Y, X",
  "X, Z, Y"
 ],
 "answer": "B",
 "solution": "Because circumference $C = 2\\pi r$ and circle Y has circumference $8\\pi$, its radius is $8\\pi / (2\\pi) = 4$. Because area $A = \\pi r^2$ and circle Z has area $9\\pi$, its radius is $\\sqrt{9} = 3$. Circle X has radius $\\pi \\approx 3.14$. Ordering the radii gives $3 < \\pi < 4$, so the ascending order is Z, X, Y.",
 "idea": "Find every radius",
 "hints": [
  "You know a radius, a circumference and an area. What can you compare?",
  "Turn each one into a radius with $C = 2\\pi r$ and $A = \\pi r^2$.",
  "For Y: what number times $2\\pi$ gives $8\\pi$? For Z: what number squared gives 9? And how big is $\\pi$?"
 ],
 "steps": [
  "Write down Circle X's radius directly ($\\pi \\approx 3.14$), and find Circle Y's radius using $C = 2\\pi r$: solve $2\\pi r = 8\\pi$ to get $r = 4$.",
  "Find Circle Z's radius using the area formula $A = \\pi r^2$: set $\\pi r^2 = 9\\pi$, divide both sides by $\\pi$ to get $r^2 = 9$, and take the positive square root to get $r = 3$.",
  "Compare the three radii ($3$, $\\approx 3.14$, and $4$) and list the circle names in order from smallest to largest radius."
 ],
 "remember": "To compare, change everything into the same kind of measure."
},
{
 "n": 8,
 "topic": "Algebra & Word Problems",
 "q": "The table shows some of the results of a survey by radio station KAMC. What percentage of the males surveyed listen to the station?",
 "options": [
  "39",
  "48",
  "52",
  "55",
  "75"
 ],
 "answer": "E",
 "solution": "Because $200 - 96 = 104$ of those surveyed were male, $104 - 26 = 78$ of those surveyed are male listeners. The percentage of males surveyed who listen to KAMC is $(78 / 104) \\times 100\\% = 75\\%$.",
 "idea": "Fill in the table",
 "hints": [
  "You want the percent of the **males**. Which number is the whole?",
  "Fill in the empty boxes. Rows and columns must add up to the totals.",
  "How many males are there in all? How many of them listen? Write part over whole."
 ],
 "image": "amc8-2006/q8.png",
 "imageWidth": 600,
 "steps": [
  "Find the total number of males surveyed from the table by subtracting the number of females ($96$) from the total people surveyed ($200$): $200 - 96 = 104$ males.",
  "Find how many of those males listen to KAMC by subtracting the males who do not listen ($26$) from the total number of males ($104$): $104 - 26 = 78$ male listeners.",
  "Set up the fraction $\\frac{78}{104}$, simplify it to lowest terms, and multiply by $100\\%$ to find the percentage of males who listen."
 ],
 "remember": "\"Percent of the males\" means the males are the whole, not everybody."
},
{
 "n": 9,
 "topic": "Algebra & Word Problems",
 "q": "What is the product of $\\frac{3}{2} \\times \\frac{4}{3} \\times \\frac{5}{4} \\times \\dots \\times \\frac{2006}{2005}$?",
 "options": [
  "1",
  "1002",
  "1003",
  "2005",
  "2006"
 ],
 "answer": "C",
 "solution": "Note that in each fraction, the numerator is the same as the denominator in the next fraction, so they cancel out across the product. The product reduces to $2006 / 2 = 1003$.",
 "idea": "What cancels?",
 "hints": [
  "Don't multiply. Look at the top of one fraction and the bottom of the next.",
  "Equal numbers on top and below cancel. That happens again and again.",
  "Write the first three and the last fraction. Which bottom number has no partner? Which top number has no partner?"
 ],
 "steps": [
  "Write out the beginning and end of the product to see the pattern clearly: $\\frac{3}{2} \\times \\frac{4}{3} \\times \\frac{5}{4} \\times \\dots \\times \\frac{2005}{2004} \\times \\frac{2006}{2005}$.",
  "Cancel each numerator with the identical denominator in the next fraction: $3$ cancels $3$, $4$ cancels $4$, $5$ cancels $5$, continuing all the way until $2005$ cancels $2005$.",
  "Keep only the two uncancelled numbers—the very first denominator ($2$) and the very last numerator ($2006$)—and divide $2006$ by $2$."
 ],
 "remember": "In a long product, look for a chain that cancels."
},
{
 "n": 10,
 "topic": "Geometry & Spatial",
 "q": "Jorge's teacher asks him to plot all the ordered pairs $(w, l)$ of positive integers for which $w$ is the width and $l$ is the length of a rectangle with area 12. What should his graph look like?",
 "options": ["Graph (A)", "Graph (B)", "Graph (C)", "Graph (D)", "Graph (E)"],
 "answer": "A",
 "solution": "When the area of a rectangle is 12 square units and the side lengths are integers, the factors of 12 are the possible dimensions: (1, 12), (2, 6), (3, 4), (4, 3), (6, 2), and (12, 1). Only Graph A displays these inverse relationship points.",
 "idea": "List the pairs",
 "hints": [
  "Which whole numbers can be the width if the area is 12?",
  "List all pairs. Each pair is one dot. Are there dots between them?",
  "As the width grows, what happens to the length? Does it fall evenly, or fast at first and then slowly?"
 ],
 "image": "amc8-2006/q10.png",
 "imageWidth": 600,
 "steps": [
  "Since area equals $w \\times l = 12$ and both $w$ and $l$ must be positive integers, list all factor pairs $(w, l)$ of $12$: $(1, 12)$, $(2, 6)$, $(3, 4)$, $(4, 3)$, $(6, 2)$, and $(12, 1)$.",
  "Look for two key features on the graph: there must be $6$ separate dots (not a solid line or curve, since non-integers are not allowed), and as $w$ increases from $1$ to $12$, $l$ drops smoothly from $12$ down to $1$.",
  "Check the five answer graphs and select the one that shows those exact $6$ isolated coordinate points."
 ],
 "remember": "Whole numbers only means separate dots, not a line."
},
{
 "n": 11,
 "topic": "Geometry & Spatial",
 "q": "How many two-digit numbers have digits whose sum is a perfect square?",
 "options": [
  "13",
  "16",
  "17",
  "18",
  "19"
 ],
 "answer": "C",
 "solution": "The sum of the digits of a two-digit number is at most $9 + 9 = 18$. The possible perfect square sums are 1, 4, 9, and 16. The possibilities for each sum are:\nSum 1: 10\nSum 4: 40, 31, 22, 13\nSum 9: 90, 81, 72, 63, 54, 45, 36, 27, 18\nSum 16: 97, 88, 79\nThere are 17 two-digit numbers in total.",
 "idea": "Square sums only",
 "hints": [
  "What is the largest digit sum of a two-digit number?",
  "List the square numbers up to that sum. Then find the numbers for each one.",
  "For digit sum 4: start with tens digit 1 and go up. Can the tens digit be 0? Can the units digit?"
 ],
 "steps": [
  "Determine the maximum possible digit sum for a two-digit number ($9 + 9 = 18$), and list all perfect squares up to $18$: $1$, $4$, $9$, and $16$.",
  "List and count the valid two-digit numbers (remembering the first digit cannot be $0$) for each square sum:\n  - Sum $= 1$: $10$ ($1$ number)\n  - Sum $= 4$: $13, 22, 31, 40$ ($4$ numbers)\n  - Sum $= 9$: $18, 27, 36, 45, 54, 63, 72, 81, 90$ ($9$ numbers)\n  - Sum $= 16$: $79, 88, 97$ ($3$ numbers)",
  "Add the counts from all four cases ($1 + 4 + 9 + 3$) to find the total number of two-digit numbers."
 ],
 "remember": "Split into cases by the sum, and list each case in order."
},
{
 "n": 12,
 "topic": "Algebra & Word Problems",
 "q": "Antonette gets 70% on a 10-problem test, 80% on a 20-problem test and 90% on a 30-problem test. If the three tests are combined into one 60-problem test, which percent is closest to her overall score?",
 "options": [
  "40",
  "77",
  "80",
  "83",
  "87"
 ],
 "answer": "D",
 "solution": "70% of 10 is 7, 80% of 20 is 16, and 90% of 30 is 27. Antonette answers $7 + 16 + 27 = 50$ problems correctly out of 60 problems in total. Her overall score is $50 / 60 \\approx 83.33\\%$, which is closest to 83.",
 "idea": "Count the right answers",
 "hints": [
  "Can you average $70$, $80$ and $90$? Do the tests have the same length?",
  "Find the number of right answers on each test, then join the tests.",
  "How many are right out of 10, out of 20, out of 30? Put the sum over 60."
 ],
 "steps": [
  "Find the exact number of questions Antonette got right on each test: $70\\%$ of $10 = 7$, $80\\%$ of $20 = 16$, and $90\\%$ of $30 = 27$.",
  "Add her correct answers across all three tests ($7 + 16 + 27 = 50$) and confirm the combined number of problems ($10 + 20 + 30 = 60$).",
  "Divide $50$ by $60$, convert the result to a percentage by multiplying by $100\\%$, and round to the nearest whole percent."
 ],
 "remember": "If the groups have different sizes, use total right ÷ total questions."
},
{
 "n": 13,
 "topic": "Algebra & Word Problems",
 "q": "Cassie leaves Escanaba at 8:30 AM heading for Marquette on her bike. She bikes at a uniform rate of 12 miles per hour. Brian leaves Marquette at 9:00 AM heading for Escanaba on his bike. He bikes at a uniform rate of 16 miles per hour. They both bike on the same 62-mile route between Escanaba and Marquette. At what time in the morning do they meet?",
 "options": [
  "10:00",
  "10:15",
  "10:30",
  "11:00",
  "11:30"
 ],
 "answer": "D",
 "solution": "Between 8:30 and 9:00 AM, Cassie travels 6 miles. At 9:00 AM, Cassie and Brian are 56 miles apart. After 9:00 AM, the distance between them decreases at a combined rate of $12 + 16 = 28$ miles per hour. It will take them $56 / 28 = 2$ hours to meet. So they meet at 11:00 AM.",
 "idea": "Close the gap",
 "hints": [
  "Who is alone on the road for the first half hour?",
  "First take away what Cassie rides alone. After that they ride toward each other, so the speeds add.",
  "How far apart are they at 9:00? How many miles do they get closer in one hour?"
 ],
 "steps": [
  "Calculate how far Cassie rides during her $30$-minute ($\\frac{1}{2}$-hour) head start from $8{:}30\\text{ AM}$ to $9{:}00\\text{ AM}$: at $12\\text{ mph}$, she travels $12 \\times \\frac{1}{2} = 6\\text{ miles}$, leaving $62 - 6 = 56\\text{ miles}$ between them at $9{:}00\\text{ AM}$.",
  "Once Brian starts at $9{:}00\\text{ AM}$, they ride toward each other, so add their speeds to find their combined closing speed: $12 + 16 = 28\\text{ miles per hour}$.",
  "Divide the remaining $56\\text{ miles}$ by $28\\text{ mph}$ to get the number of hours after $9{:}00\\text{ AM}$, and add those hours to $9{:}00\\text{ AM}$."
 ],
 "remember": "Moving toward each other: add the speeds."
},
{
 "n": 14,
 "topic": "Algebra & Word Problems",
 "q": "The students in Mrs. Reed's English class are reading the same 760-page novel. Three friends, Alice, Bob and Chandra, are in the class. Alice reads a page in 20 seconds, Bob reads a page in 45 seconds and Chandra reads a page in 30 seconds.\n\nIf Bob and Chandra both read the whole book, Bob will spend how many more seconds reading than Chandra?",
 "options": [
  "7,600",
  "11,400",
  "12,500",
  "15,200",
  "22,800"
 ],
 "answer": "B",
 "solution": "Bob takes $45 - 30 = 15$ more seconds per page than Chandra. The difference in their total reading times is $760 \\times 15 = 11,400$ seconds.",
 "idea": "Difference for one page",
 "hints": [
  "Do you need the total times? What is different on every page?",
  "Find how much longer Bob needs for one page. This repeats on every page.",
  "Multiply the difference for one page by the number of pages. Whose data is not needed?"
 ],
 "image": "amc8-2006/q14.png",
 "imageWidth": 300,
 "steps": [
  "Find how many more seconds Bob needs per page compared to Chandra: $45 - 30 = 15\\text{ seconds per page}$.",
  "Because both read the same $760$-page novel, Bob's extra time accumulates by $15\\text{ seconds}$ on every single page.",
  "Multiply the total number of pages ($760$) by the per-page time difference ($15$) to find how many more seconds Bob spends reading."
 ],
 "remember": "Work out the difference for one, then multiply. Ignore extra information."
},
{
 "n": 15,
 "topic": "Algebra & Word Problems",
 "q": "The students in Mrs. Reed's English class are reading the same 760-page novel. Three friends, Alice, Bob and Chandra, are in the class. Alice reads a page in 20 seconds, Bob reads a page in 45 seconds and Chandra reads a page in 30 seconds.\n\nChandra and Bob decide to team read the novel. Chandra will read from page 1 to a certain page and Bob will read from the next page through page 760, finishing the book. What is the last page that Chandra should read so that she and Bob spend the same amount of time reading the novel?",
 "options": [
  "425",
  "444",
  "456",
  "484",
  "506"
 ],
 "answer": "C",
 "solution": "The ratio of Bob's reading speed to Chandra's is $45 : 30 = 3 : 2$, meaning Bob should read $2/3$ as many pages as Chandra. If Chandra reads $x$ pages in $30x$ seconds, Bob reads $760 - x$ pages in $45(760 - x)$ seconds. Setting $30x = 45(760 - x)$ yields $75x = 45 \\times 760$, so $x = 456$. Chandra reads the first 456 pages.",
 "idea": "Slower means fewer pages",
 "hints": [
  "Both read for the same time. Who will read more pages?",
  "Compare the speeds as a ratio. The pages are shared in the opposite ratio.",
  "In 90 seconds, how many pages does Chandra read, and how many does Bob? Share 760 in that ratio."
 ],
 "steps": [
  "Let $x$ be the number of pages Chandra reads (from page $1$ to page $x$), so Bob reads the remaining $760 - x$ pages.",
  "Write an expression for each friend's reading time and set them equal: $30x = 45(760 - x)$, which simplifies to $30x = 45 \\times 760 - 45x$, or $75x = 45 \\times 760$.",
  "Divide $45 \\times 760$ by $75$ (simplifying $\\frac{45}{75} = \\frac{3}{5}$ first makes the arithmetic easy) to solve for $x$."
 ],
 "remember": "Same time: the pages go in the opposite ratio of the seconds per page."
},
{
 "n": 16,
 "topic": "Number Theory & Arithmetic",
 "q": "The students in Mrs. Reed's English class are reading the same 760-page novel. Three friends, Alice, Bob and Chandra, are in the class. Alice reads a page in 20 seconds, Bob reads a page in 45 seconds and Chandra reads a page in 30 seconds.\n\nBefore Chandra and Bob start reading, Alice says she would like to team read with them. If they divide the book into three sections so that each reads for the same length of time, how many seconds will each have to read?",
 "options": [
  "6400",
  "6600",
  "6800",
  "7000",
  "7200"
 ],
 "answer": "E",
 "solution": "The least common multiple of 20, 30, and 45 is 180 seconds. In 180 seconds, Alice reads 9 pages, Chandra reads 6 pages, and Bob reads 4 pages, totaling 19 pages per 180 seconds. To complete 760 pages, it takes $(760 / 19) \\times 180 = 40 \\times 180 = 7,200$ seconds.",
 "idea": "One round together",
 "hints": [
  "All three read for the same time. Can you find a time in which each finishes whole pages?",
  "Find a number of seconds that 20, 30 and 45 all divide. Count the pages all three read in that time.",
  "How many pages do they read together in one round? How many rounds are needed for 760 pages?"
 ],
 "steps": [
  "Find the Least Common Multiple of their per-page times ($20$, $30$, and $45$), which is $180\\text{ seconds}$.",
  "Count how many pages all three read together in one $180\\text{-second}$ block: Alice reads $\\frac{180}{20} = 9$ pages, Chandra reads $\\frac{180}{30} = 6$ pages, and Bob reads $\\frac{180}{45} = 4$ pages, for a combined $9 + 6 + 4 = 19$ pages every $180\\text{ seconds}$.",
  "Divide the total pages ($760$) by $19$ to find how many $180\\text{-second}$ blocks are needed ($40$ blocks), then multiply $40$ by $180\\text{ seconds}$."
 ],
 "remember": "When people work together, look at one common round and count the rounds."
},
{
 "n": 17,
 "topic": "Counting & Probability",
 "q": "Jeff rotates spinners P, Q and R and adds the resulting numbers. What is the probability that his sum is an odd number?",
 "options": [
  "1/4",
  "1/3",
  "1/2",
  "2/3",
  "3/4"
 ],
 "answer": "B",
 "solution": "Because the sum of a number from spinner Q and a number from spinner R is always odd, the sum of all three spinners will be odd if and only if the number from spinner P is even. Since 2 is the only even number out of 3 choices on spinner P, the probability is 1/3.",
 "idea": "Odd or even is enough",
 "hints": [
  "Do you need the exact sums? What kinds of numbers are on each spinner?",
  "Look at Q and R first. One has only even numbers, the other only odd. So what is their sum?",
  "Now add P. Should P be odd or even to make the whole sum odd? How many parts of P are like that?"
 ],
 "image": "amc8-2006/q17.png",
 "imageWidth": 600,
 "steps": [
  "Look at the numbers on spinners Q and R in the figure: one spinner contains only odd numbers and the other contains only even numbers, so the sum of a spin from Q and a spin from R is **always** odd ($\\text{even} + \\text{odd} = \\text{odd}$).",
  "Use parity on the full sum $P + (Q + R)$: since $(Q + R)$ is always odd, adding $P$ produces an odd total if and only if $P$ is **even** (because $\\text{even} + \\text{odd} = \\text{odd}$, whereas $\\text{odd} + \\text{odd} = \\text{even}$).",
  "Count how many of the $3$ equally likely sections on spinner P show an even number, and write that count over $3$ as a fraction."
 ],
 "remember": "Odd + even is odd. If two are equal in kind, the sum is even."
},
{
 "n": 18,
 "topic": "Geometry & Spatial",
 "q": "A cube with 3-inch edges is made using 27 cubes with 1-inch edges. Nineteen of the smaller cubes are white and eight are black. If the eight black cubes are placed at the corners of the larger cube, what fraction of the surface area of the larger cube is white?",
 "options": [
  "1/9",
  "1/4",
  "4/9",
  "5/9",
  "19/27"
 ],
 "answer": "D",
 "solution": "Four black and five white unit square faces are visible on each of the six faces of the larger cube. Thus, $5/9$ of the total surface area of the larger cube is white.",
 "idea": "One face is enough",
 "hints": [
  "Are the six faces different or all the same?",
  "Study one face: a 3 by 3 square.",
  "Where on that face can you see corner cubes? How many squares are left?"
 ],
 "steps": [
  "Because all $6$ faces of the $3 \\times 3 \\times 3$ cube have the exact same pattern, examine just one $3 \\times 3$ face, which contains $3 \\times 3 = 9$ unit squares.",
  "Locate the black squares on that single face: the $8$ black corner cubes only appear at the $4$ corner squares of the face, while every other square on that face belongs to a white cube.",
  "Subtract the $4$ black corner squares from the $9$ total squares on that face to get the number of white squares, and divide that number by $9$ to find the fraction of the surface area that is white."
 ],
 "remember": "If all the faces look the same, study only one."
},
{
 "n": 19,
 "topic": "Geometry & Spatial",
 "q": "Triangle ABC is an isosceles triangle with $AB = BC$. Point D is the midpoint of both $\\overline{BC}$ and $\\overline{AE}$ and $\\overline{CE}$ is 11 units long. Triangle ABD is congruent to triangle ECD. What is the length of $\\overline{BD}$?",
 "options": [
  "4",
  "4.5",
  "5",
  "5.5",
  "6"
 ],
 "answer": "D",
 "solution": "Because triangles ABD and ECD are congruent and triangle ABC is isosceles, $EC = AB = BC = 11$. Since D is the midpoint of $\\overline{BC}$, $BD = 11 / 2 = 5.5$.",
 "idea": "Pass the length along",
 "hints": [
  "You know $CE$. Which other side has the same length?",
  "Same triangles have equal sides. Isosceles gives another equality. Pass the length from side to side.",
  "$CE$ matches a side of triangle ABD. Which one? That side equals BC. And where is D on BC?"
 ],
 "image": "amc8-2006/q19.png",
 "imageWidth": 300,
 "steps": [
  "Since $\\triangle ABD \\cong \\triangle ECD$, corresponding sides are equal in length, which tells you $AB = EC = 11$.",
  "Use the isosceles triangle condition $AB = BC$ to conclude that side $\\overline{BC}$ also has length $11$.",
  "Since $D$ is the midpoint of $\\overline{BC}$, divide the length of $\\overline{BC}$ ($11$) by $2$ to find the length of $\\overline{BD}$."
 ],
 "remember": "Mark equal sides on the figure. Lengths can travel from one side to the next."
},
{
 "n": 20,
 "topic": "Algebra & Word Problems",
 "q": "A singles tournament had six players. Each player played every other player only once, with no ties. If Helen won 4 games, Ines won 3 games, Janet won 2 games, Kendra won 2 games and Lara won 2 games, how many games did Monica win?",
 "options": [
  "0",
  "1",
  "2",
  "3",
  "4"
 ],
 "answer": "C",
 "solution": "With six players, there were $(6 \\times 5) / 2 = 15$ total games. Helen, Ines, Janet, Kendra, and Lara won a combined total of $4 + 3 + 2 + 2 + 2 = 13$ games. Therefore, Monica won $15 - 13 = 2$ games.",
 "idea": "Wins add up to games",
 "hints": [
  "In each game there is exactly one winner. So what do all the wins add up to?",
  "Count the games: every pair of players meets once.",
  "Six players: how many pairs? Add up the wins you know and compare."
 ],
 "steps": [
  "Compute the total number of games played in a $6$-player round-robin tournament where each pair plays once: $\\frac{6 \\times 5}{2} = 15$ games.",
  "Since there are no ties, every game has $1$ winner, so all $6$ players' win totals must add up to $15$. Add the wins of the first five players: $4 + 3 + 2 + 2 + 2 = 13$ wins.",
  "Subtract those $13$ wins from the $15$ total games to find how many games Monica won."
 ],
 "remember": "No ties: total wins = total games."
},
{
 "n": 21,
 "topic": "Geometry & Spatial",
 "q": "An aquarium has a rectangular base that measures $100\\text{ cm}$ by $40\\text{ cm}$ and has a height of $50\\text{ cm}$. The aquarium is filled with water to a depth of $37\\text{ cm}$. A rock with volume $1000\\text{ cm}^3$ is placed in the aquarium and completely submerged. By how many centimeters does the water level rise?",
 "options": [
  "0.25",
  "0.5",
  "1",
  "1.25",
  "2.5"
 ],
 "answer": "A",
 "solution": "The base area of the aquarium is $100 \\times 40 = 4000\\text{ cm}^2$. Using $\\text{Base Area} \\times h = \\text{Volume}$, we get $4000 \\times h = 1000$, so $h = 1000 / 4000 = 0.25\\text{ cm}$.",
 "idea": "The rock lifts a layer",
 "hints": [
  "Which numbers do you really need? Does the depth of 37 cm matter?",
  "The water rises by a flat layer that has the same volume as the rock.",
  "Find the area of the base. The layer's volume is base × height: which height gives 1000?"
 ],
 "steps": [
  "Recognize that the $37\\text{ cm}$ water depth and $50\\text{ cm}$ tank height are extra details as long as no water overflows. Compute the area of the rectangular base: $100 \\times 40 = 4000\\text{ cm}^2$.",
  "Set the volume of the displaced water layer equal to the rock's volume ($1000\\text{ cm}^3$): $\\text{Base Area} \\times h = 1000$, which gives $4000 \\times h = 1000$.",
  "Divide $1000$ by $4000$ and write the result as a decimal to find the water level rise $h$ in centimeters."
 ],
 "remember": "Rise of water = volume of the object ÷ area of the base."
},
{
 "n": 22,
 "topic": "Algebra & Word Problems",
 "q": "Three different one-digit positive integers are placed in the bottom row of cells. Numbers in adjacent cells are added and the sum is placed in the cell above them. In the second row, continue the same process to obtain a number in the top cell. What is the difference between the largest and smallest numbers possible in the top cell?",
 "options": [
  "16",
  "24",
  "25",
  "26",
  "35"
 ],
 "answer": "D",
 "solution": "If the bottom row cells are $A, B, C$, the top cell value is $A + 2B + C$. To obtain the smallest sum, place 1 in the middle cell and 2 and 3 in the outer ones ($2 + 2(1) + 3 = 7$). For the largest sum, place 9 in the middle cell and 7 and 8 in the outer ones ($7 + 2(9) + 8 = 33$). The difference is $33 - 7 = 26$.",
 "idea": "Who counts twice?",
 "hints": [
  "Call the bottom numbers $a$, $b$, $c$. What do you get in the top box?",
  "One of the numbers is used twice. Where should the biggest digit go?",
  "For the largest top, put the biggest digit where it counts twice. For the smallest, do the opposite. The three digits must be different."
 ],
 "image": "amc8-2006/q22.png",
 "imageWidth": 300,
 "steps": [
  "Label the bottom three cells $A$, $B$, and $C$ from left to right. The second row then has $(A + B)$ and $(B + C)$, so the top cell is $(A + B) + (B + C) = A + 2B + C$.",
  "Notice that the middle number $B$ counts twice, so use the biggest digits for the maximum and smallest digits for the minimum (all three must be **different** digits from $1$ to $9$). For the largest top number, set $B = 9$ and put $7$ and $8$ in $A$ and $C$: $7 + 2(9) + 8 = 33$.",
  "For the smallest top number, set $B = 1$ and put $2$ and $3$ in $A$ and $C$ to compute $2 + 2(1) + 3$, then subtract that smallest result from $33$."
 ],
 "remember": "In number pyramids, the middle counts more often. Put big numbers there for a big top."
},
{
 "n": 23,
 "topic": "Number Theory & Arithmetic",
 "q": "A box contains gold coins. If the coins are equally divided among six people, four coins are left over. If the coins are equally divided among five people, three coins are left over. If the box holds the smallest number of coins that meets these two conditions, how many coins are left when equally divided among seven people?",
 "options": [
  "0",
  "1",
  "2",
  "3",
  "5"
 ],
 "answer": "A",
 "solution": "Adding 2 coins to the box would make the total divisible by both 6 and 5. The smallest positive integer divisible by 6 and 5 is 30, so the smallest possible number of coins is $30 - 2 = 28$. When 28 coins are divided among 7 people ($28 / 7 = 4$), there are 0 coins left over.",
 "idea": "Add two coins",
 "hints": [
  "4 left over from 6, and 3 left over from 5. How many are missing to make full shares?",
  "In both cases the same number of coins is missing. Add them, and the total can be shared by 6 and by 5.",
  "Find the smallest number that both 6 and 5 divide. Take the extra coins away again, then share by 7."
 ],
 "image": "amc8-2006/q23.png",
 "imageWidth": 300,
 "steps": [
  "Compare each remainder to its divisor: leaving $4$ when dividing by $6$ means being $6 - 4 = 2$ short of a multiple of $6$, and leaving $3$ when dividing by $5$ means being $5 - 3 = 2$ short of a multiple of $5$. Adding $2$ coins would make the total divisible by both $6$ and $5$.",
  "Find the smallest positive multiple of both $6$ and $5$ (their LCM is $30$), then subtract the $2$ extra coins to get the smallest number of coins in the box: $30 - 2 = 28$.",
  "Divide $28$ by $7$ and find the remainder to determine how many coins are left over."
 ],
 "remember": "Sometimes \"missing\" is easier than \"left over\". Look for the same missing number."
},
{
 "n": 24,
 "topic": "Algebra & Word Problems",
 "q": "In the multiplication problem below, A, B, C and D are different digits. What is $A + B$?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "9"
 ],
 "answer": "A",
 "solution": "We can decompose $CDCD = CD \\times 100 + CD = CD(101)$. Since $ABA \\times CD = CD \\times 101$, $ABA = 101$. That means $A = 1$ and $B = 0$, so $A + B = 1 + 0 = 1$.",
 "idea": "What does CDCD mean?",
 "hints": [
  "Write CDCD as CD hundreds and CD more. How many times CD is that?",
  "So $CD \\times \\text{something} = CDCD$. Compare that with $ABA$.",
  "Try with numbers: $2323 \\div 23$. What do you get? Try another one."
 ],
 "image": "amc8-2006/q24.png",
 "imageWidth": 300,
 "steps": [
  "Rewrite the four-digit product $CDCD$ from the multiplication $ABA \\times CD = CDCD$ using place value: $CDCD = CD \\times 100 + CD$.",
  "Factor out the two-digit number $CD$ on the right side: $CD \\times 100 + CD = CD \\times (100 + 1) = CD \\times 101$, so $ABA \\times CD = 101 \\times CD$.",
  "Divide both sides by $CD$ to see that the three-digit number $ABA$ equals $101$, identify the digits $A$ and $B$, and calculate $A + B$."
 ],
 "remember": "A repeated two-digit number like 2323 is always 101 times the number."
},
{
 "n": 25,
 "topic": "Number Theory & Arithmetic",
 "q": "Barry wrote 6 different numbers, one on each side of 3 cards, and laid the cards on a table showing numbers 44, 59, and 38. The sums of the two numbers on each of the three cards are equal. The three numbers on the hidden sides are prime numbers. What is the average of the hidden prime numbers?",
 "options": [
  "13",
  "14",
  "15",
  "16",
  "17"
 ],
 "answer": "B",
 "solution": "Because all primes other than 2 are odd, and the sum of an even number and an odd number is odd, the common sum must be odd. That means 2 must be opposite 59, making the common sum $2 + 59 = 61$. The other two hidden numbers are $61 - 44 = 17$ and $61 - 38 = 23$. All three hidden numbers (2, 17, 23) are prime, and their average is $(2 + 17 + 23) / 3 = 42 / 3 = 14$.",
 "idea": "Odd and even primes",
 "hints": [
  "Which prime number is even? How many even primes are there?",
  "All three cards have the same sum. Look at odd and even: two visible numbers are even and one is odd.",
  "If the sum were even, what would be behind 44, and what behind 38? Is that possible? So which prime is behind 59?"
 ],
 "image": "amc8-2006/q25.png",
 "imageWidth": 300,
 "steps": [
  "Check whether the three visible numbers are even or odd: $44$ (even), $59$ (odd), and $38$ (even). Remember that every prime number except $2$ is odd.",
  "Test the parity of the equal card sum: if the sum were even, both $44$ and $38$ would need even primes opposite them, which is impossible because $2$ is the only even prime and all $6$ numbers are different. So the card sum must be **odd**, which forces the prime opposite the odd number $59$ to be $2$, giving a common sum of $59 + 2 = 61$.",
  "Subtract $44$ and $38$ from $61$ to find the other two hidden prime numbers, then add all three hidden primes together and divide by $3$ to find their average."
 ],
 "remember": "2 is the only even prime. Odd and even arguments with primes often force a 2."
}
]);
