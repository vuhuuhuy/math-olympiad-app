addPaper("sasmo6-2014", [
{
 "n": 1,
 "topic": "Algebra & Word Problems",
 "q": "Find the value of $2016 \\times 2016 - 2015 \\times 2017$.",
 "options": [
  "2016",
  "2015",
  "2017",
  "1",
  "0"
 ],
 "answer": "D",
 "solution": "Let $x = 2016$. Then $2015 \\times 2017 = (x - 1)(x + 1) = x^2 - 1$. Therefore, $2016^2 - 2015 \\times 2017 = x^2 - (x^2 - 1) = 1$.",
 "idea": "Try small numbers",
 "hints": [
  "Don't multiply yet. Look at $3 \\times 3$ and $2 \\times 4$. What is the difference?",
  "Try the same with $4 \\times 4$ and $3 \\times 5$. Look for a rule.",
  "What do you get each time? Does the size of the middle number change anything?"
 ],
 "steps": [
  "Let $x = 2016$. Rewrite the numbers around $2016$ in terms of $x$: express $2015$ as $(x - 1)$ and $2017$ as $(x + 1)$.",
  "Use the Difference of Squares identity, $(a - b)(a + b) = a^2 - b^2$, to rewrite the product $2015 \\times 2017 = (x - 1)(x + 1)$ as $x^2 - 1^2$.",
  "Substitute this expression back into $x^2 - (x - 1)(x + 1)$, carefully distribute the negative sign across the parentheses, and cancel the $x^2$ terms to find the final value."
 ],
 "remember": "$n \\times n$ is always 1 more than $(n-1) \\times (n+1)$."
},
{
 "n": 2,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the remainder when the sum $1 + 2 + 3 + \\dots + 2016$ is divided by 5.",
 "options": [
  "4",
  "2",
  "0",
  "1",
  "3"
 ],
 "answer": "D",
 "solution": "The sum of the first $n$ positive integers is $\\frac{n(n+1)}{2}$. For $n = 2016$, the sum is $\\frac{2016 \\times 2017}{2} = 1008 \\times 2017 = 2033136$. The last digit is 6, so when divided by 5, the remainder is 1.",
 "idea": "Only the last digit",
 "hints": [
  "For a remainder with 5, which digit do you need?",
  "Find the sum with pairs, but work out only its last digit.",
  "The sum is $2016 \\times 2017 \\div 2$. Halve 2016 first. What are the last digits of the two numbers now?"
 ],
 "steps": [
  "Recall the formula for the sum of the first $n$ positive integers: $\\frac{n(n + 1)}{2}$. Substitute $n = 2016$ to write the sum as $\\frac{2016 \\times 2017}{2}$.",
  "Simplify first by dividing $2016$ by $2$ to get $1008 \\times 2017$. Instead of multiplying the full numbers, look only at their units (ones) digits: $8$ and $7$.",
  "Multiply the two units digits ($8 \\times 7 = 56$) to find the units digit of the entire sum, and then determine the remainder when that units digit is divided by $5$."
 ],
 "remember": "For remainders with 5 or 10, only the last digit matters."
},
{
 "n": 3,
 "topic": "Algebra & Word Problems",
 "q": "In a class of 40 students, 25 play basketball, 22 play badminton, and 5 play neither sport. How many students play both basketball and badminton?",
 "options": [
  "10",
  "15",
  "18",
  "14",
  "12"
 ],
 "answer": "E",
 "solution": "The number of students playing at least one sport is $40 - 5 = 35$. By Inclusion-Exclusion: $\\text{Both} = 25 + 22 - 35 = 12$.",
 "idea": "Take away \"neither\"",
 "hints": [
  "How many students play at least one sport?",
  "Add the two groups. Those who play both are counted twice.",
  "$40 - 5$, and $25 + 22$. How much bigger is the second number?"
 ],
 "steps": [
  "Subtract the students who play neither sport from the total number of students to find how many play at least one sport: $40 - 5 = 35$.",
  "Add the basketball players and badminton players together: $25 + 22 = 47$. Notice this sum is larger than $35$ because students who play both sports were counted twice.",
  "Subtract the number of students playing at least one sport ($35$) from the combined sum ($47$) to find how many students play both sports."
 ],
 "remember": "In both = (first + second) − (at least one)."
},
{
 "n": 4,
 "topic": "Algebra & Word Problems",
 "q": "A clock chime sounds once at 1 o'clock, twice at 2 o'clock, 3 times at 3 o'clock, and so on. How many total chimes does the clock make in a 24-hour day?",
 "options": [
  "156",
  "180",
  "144",
  "78",
  "300"
 ],
 "answer": "A",
 "solution": "In one 12-hour cycle, the clock chimes $1 + 2 + \\dots + 12 = 78$ times. In a full 24-hour day (two cycles), it chimes $78 \\times 2 = 156$ times.",
 "idea": "Two rounds of 12",
 "hints": [
  "How often does a clock strike 1 o'clock in one day?",
  "A day has two equal halves. Find the chimes of one half.",
  "Add 1 to 12 in pairs: $1 + 12$, $2 + 11, \\ldots$ How many pairs are there? Then double."
 ],
 "steps": [
  "Notice that a standard clock completes two $12$-hour cycles in a $24$-hour day. Write out the chimes for one $12$-hour cycle: $1 + 2 + 3 + \\dots + 12$.",
  "Use the sum formula $\\frac{n(n + 1)}{2}$ with $n = 12$ (or pair from the ends: $(1 + 12) + (2 + 11) + \\dots + (6 + 7) = 6 \\times 13$) to find the chimes in one $12$-hour cycle: $78$.",
  "Multiply the number of chimes in one $12$-hour cycle ($78$) by $2$ to get the total number of chimes in a $24$-hour day."
 ],
 "remember": "Pair the first with the last. All the pairs have the same sum."
},
{
 "n": 5,
 "topic": "Algebra & Word Problems",
 "q": "Find the missing number in the sequence: $3, 7, 15, 31, 63, ?, 255$.",
 "options": [
  "131",
  "127",
  "125",
  "129",
  "123"
 ],
 "answer": "B",
 "solution": "Each term is double the previous term plus 1 ($T_n = 2T_{n-1} + 1$). The missing number is $2 \\times 63 + 1 = 127$.",
 "idea": "Look at the steps",
 "hints": [
  "What do you add each time?",
  "Write the steps between the numbers. How does one step become the next?",
  "Steps: 4, 8, 16, … What is the next step? Check with 255."
 ],
 "steps": [
  "Compute the differences between consecutive terms: $7 - 3 = 4$, $15 - 7 = 8$, $31 - 15 = 16$, and $63 - 31 = 32$.",
  "Notice that each difference doubles ($4, 8, 16, 32, \\dots$), or equivalently, each term follows the rule $\\text{Next Term} = 2 \\times (\\text{Previous Term}) + 1$ (for instance, $2 \\times 3 + 1 = 7$ and $2 \\times 7 + 1 = 15$).",
  "Apply the pattern to $63$ by calculating $2 \\times 63 + 1$ (or adding $64$ to $63$), and check that applying the rule once more produces $255$."
 ],
 "remember": "If the numbers grow fast, look at the differences, or test \"double it and add something\"."
},
{
 "n": 6,
 "topic": "Number Theory & Arithmetic",
 "q": "How many 2-digit positive integers are divisible by both 3 and 4?",
 "options": [
  "9",
  "10",
  "8",
  "12",
  "7"
 ],
 "answer": "C",
 "solution": "A number divisible by both 3 and 4 must be a multiple of $\\text{LCM}(3, 4) = 12$. The 2-digit multiples of 12 are $12, 24, 36, 48, 60, 72, 84, 96$ (8 numbers).",
 "idea": "One number for both",
 "hints": [
  "If 3 and 4 both divide a number, what else must divide it?",
  "Find the smallest number that both divide. The others are its multiples.",
  "List its multiples up to 99."
 ],
 "steps": [
  "Since $3$ and $4$ share no common factors greater than $1$, find their Least Common Multiple: $\\text{LCM}(3, 4) = 3 \\times 4 = 12$. Any number divisible by both $3$ and $4$ must be a multiple of $12$.",
  "A $2$-digit positive integer ranges from $10$ to $99$. Find the smallest $2$-digit multiple of $12$ ($12 \\times 1 = 12$) and find the largest $2$-digit multiple of $12$ by dividing $99 \\div 12$.",
  "Divide the largest $2$-digit multiple ($96$) by $12$ (or list all multiples from $12$ to $96$) to count how many $2$-digit multiples of $12$ exist."
 ],
 "remember": "Divisible by 3 and by 4 means divisible by 12."
},
{
 "n": 7,
 "topic": "Algebra & Word Problems",
 "q": "The average score of 5 students in a test is 84. When a 6th student's score is added, the average becomes 85. What is the score of the 6th student?",
 "options": [
  "90",
  "89",
  "92",
  "86",
  "85"
 ],
 "answer": "A",
 "solution": "Total score of 5 students = $5 \\times 84 = 420$. Total score of 6 students = $6 \\times 85 = 510$. The 6th student's score is $510 - 420 = 90$.",
 "idea": "How much did the new one add?",
 "hints": [
  "What was the total before? What is it after?",
  "Average × number = total. The new score is the difference of the totals.",
  "Or think: the new student has 85 for himself, and gives 1 point to each of the other five."
 ],
 "steps": [
  "Calculate the total score of the first $5$ students: $5 \\times 84 = 420$.",
  "Calculate the new total score for all $6$ students using the new average of $85$: $6 \\times 85 = 510$.",
  "Subtract the original total for $5$ students ($420$) from the new total for $6$ students ($510$) to find the score of the 6th student."
 ],
 "remember": "New score = new average + what the others gained."
},
{
 "n": 8,
 "topic": "Algebra & Word Problems",
 "q": "In a fraction, if the numerator is increased by 2 and the denominator is decreased by 1, the fraction becomes 1. If the numerator is decreased by 1 and the denominator is increased by 2, the fraction becomes $\\frac{1}{3}$. Find the original fraction.",
 "options": [
  "2/5",
  "7/10",
  "3/6",
  "4/7",
  "5/8"
 ],
 "answer": "D",
 "solution": "Let the fraction be $\\frac{N}{D}$. First condition: $\\frac{N+2}{D-1} = 1 \\implies D - N = 3$. Second condition: $\\frac{N-1}{D+2} = \\frac{1}{3} \\implies 3N - D = 5$. Solving gives $N = 4$ and $D = 7$.",
 "idea": "What does \"becomes 1\" mean?",
 "hints": [
  "When is a fraction equal to 1?",
  "The first clue tells you how far top and bottom are apart. Then test the choices with the second clue.",
  "Top + 2 equals bottom − 1. So how much bigger is the bottom? Which choices fit?"
 ],
 "steps": [
  "Let the original fraction be $\\frac{N}{D}$. Translate the first condition into an equation: $\\frac{N + 2}{D - 1} = 1$, which gives $N + 2 = D - 1$, or $D = N + 3$.",
  "Translate the second condition into an equation: $\\frac{N - 1}{D + 2} = \\frac{1}{3}$. Cross-multiply to get $3(N - 1) = D + 2$, and substitute $D = N + 3$ to obtain $3N - 3 = (N + 3) + 2$.",
  "Solve $3N - 3 = N + 5$ to find $N$, use $D = N + 3$ to find $D$, and write the original fraction $\\frac{N}{D}$."
 ],
 "remember": "A fraction is 1 when top = bottom. Use the easy clue first."
},
{
 "n": 9,
 "topic": "Algebra & Word Problems",
 "q": "How many 3-digit numbers contain at least one digit '8'?",
 "options": [
  "270",
  "216",
  "225",
  "252",
  "280"
 ],
 "answer": "D",
 "solution": "Total 3-digit numbers = 900. Numbers with no '8': hundreds digit has 8 choices (1–9 except 8), tens and units have 9 choices each. $8 \\times 9 \\times 9 = 648$. Numbers with at least one '8' = $900 - 648 = 252$.",
 "idea": "Count those without 8",
 "hints": [
  "\"At least one\" has many cases. What is the opposite?",
  "Count all three-digit numbers, then those with no 8 at all. Subtract.",
  "Without 8: how many choices for the first digit (not 0, not 8)? For the second? For the third?"
 ],
 "steps": [
  "Count the total number of $3$-digit numbers (from $100$ to $999$ inclusive): $999 - 100 + 1 = 900$.",
  "Count the opposite case—how many $3$-digit numbers contain NO digit $8$. The hundreds digit has $8$ choices ($1$–$9$ excluding $8$), the tens digit has $9$ choices ($0$–$9$ excluding $8$), and the units digit has $9$ choices, giving $8 \\times 9 \\times 9 = 648$ numbers without an $8$.",
  "Subtract the count of numbers with no $8$ ($648$) from the total count of $3$-digit numbers ($900$) to find how many contain at least one $8$."
 ],
 "remember": "At least one = all − none."
},
{
 "n": 10,
 "topic": "Geometry & Spatial",
 "q": "The perimeter of a rectangle is 36 cm. If the length and width are whole numbers, what is the maximum possible area of the rectangle?",
 "options": [
  "64 cm²",
  "72 cm²",
  "90 cm²",
  "80 cm²",
  "81 cm²"
 ],
 "answer": "E",
 "solution": "Length + Width = $36 / 2 = 18$ cm. The area is maximized when length = width = 9 cm (a square). Maximum area = $9 \\times 9 = 81\\text{ cm}^2$.",
 "idea": "As square as possible",
 "hints": [
  "What do length and width add up to?",
  "Try some pairs with that sum. Which pair gives the biggest area?",
  "Compare $17 \\times 1$, $12 \\times 6$, $10 \\times 8$. What happens when the two sides get closer?"
 ],
 "steps": [
  "Divide the perimeter by $2$ to find the sum of the length $L$ and width $W$: $L + W = 36 \\div 2 = 18\\text{ cm}$.",
  "For two numbers with a fixed sum, their product $L \\times W$ is maximized when the two numbers are equal (forming a square). Set $L = W = 18 \\div 2 = 9\\text{ cm}$.",
  "Multiply the optimal length and width ($9\\text{ cm} \\times 9\\text{ cm}$) to compute the maximum possible area in $\\text{cm}^2$."
 ],
 "remember": "Same perimeter: the square has the largest area."
},
{
 "n": 11,
 "topic": "Algebra & Word Problems",
 "q": "A bag contains 6 red balls, 8 blue balls, and 10 yellow balls. What is the minimum number of balls to pick without looking to ensure drawing at least 2 balls of each color?",
 "options": [
  "18",
  "19",
  "21",
  "20",
  "22"
 ],
 "answer": "D",
 "solution": "Worst-case scenario: draw all 10 yellow balls, all 8 blue balls (total 18 balls), and still have no red balls. Drawing 2 more balls guarantees at least 2 red balls. Total = $10 + 8 + 2 = 20$ balls.",
 "idea": "Imagine the worst luck",
 "hints": [
  "What is the unluckiest order of picking?",
  "Bad luck: you get all balls of the two big groups first, and the smallest group comes last.",
  "Which colour has the fewest balls? Take all the others. How many more do you need of this colour?"
 ],
 "steps": [
  "Imagine the unluckiest sequence of picks where you avoid getting $2$ balls of every color for as long as possible. To do this, pick all of the two largest color groups first so none of the smallest group is drawn yet.",
  "Add the counts of the two largest color groups—all $10$ yellow balls and all $8$ blue balls: $10 + 8 = 18$ balls. At this point, you still have $0$ red balls.",
  "Add the exact number of red balls needed to guarantee at least $2$ balls of each color ($2$) to your worst-case count ($18$)."
 ],
 "remember": "For \"to be sure\", take the worst case and then add what is missing."
},
{
 "n": 12,
 "topic": "Algebra & Word Problems",
 "q": "Evaluate $100 - 98 + 96 - 94 + 92 - 90 + \\dots + 4 - 2$.",
 "options": [
  "25",
  "100",
  "50",
  "52",
  "48"
 ],
 "answer": "C",
 "solution": "Group in pairs: $(100 - 98) + (96 - 94) + \\dots + (4 - 2)$. There are 25 pairs, each equal to 2. Total sum = $25 \\times 2 = 50$.",
 "idea": "Make pairs",
 "hints": [
  "What is $100 - 98$? And $96 - 94$?",
  "All the pairs give the same. Count the pairs.",
  "How many even numbers are there up to 100? How many pairs is that?"
 ],
 "steps": [
  "Group consecutive terms into pairs from left to right: $(100 - 98) + (96 - 94) + (92 - 90) + \\dots + (4 - 2)$. Notice every pair equals $2$.",
  "Count how many pairs there are by looking at the first number in each pair ($100, 96, 92, \\dots, 4$), which decreases by $4$ each time: $\\frac{100 - 4}{4} + 1 = 25$ pairs.",
  "Multiply the number of pairs ($25$) by the value of each pair ($2$) to find the total sum."
 ],
 "remember": "Plus–minus sums: group into equal pairs and count."
},
{
 "n": 13,
 "topic": "Algebra & Word Problems",
 "q": "Four years ago, the ratio of Alice's age to Bob's age was $3 : 4$. Four years from now, the ratio of their ages will be $4 : 5$. How old is Alice now?",
 "options": [
  "16",
  "24",
  "28",
  "20",
  "32"
 ],
 "answer": "C",
 "solution": "Let ages 4 years ago be $3x$ and $4x$. Ages in 4 years will be $3x + 8$ and $4x + 8$. Given $\\frac{3x+8}{4x+8} = \\frac{4}{5} \\implies x = 8$. Alice's current age = $3(8) + 4 = 28$.",
 "idea": "The age gap stays the same",
 "hints": [
  "How many years are between \"four years ago\" and \"four years from now\"?",
  "The difference between their ages never changes. In both ratios it is one part.",
  "$3:4$ and $4:5$: in 8 years Alice goes from 3 parts to 4 parts. So how big is a part? How old was she then, and now?"
 ],
 "steps": [
  "Let Alice's and Bob's ages $4$ years ago be $3x$ and $4x$. Since $4$ years from now is $8$ years after \"$4$ years ago\" ($4 + 4 = 8$), their ages $4$ years from now will be $3x + 8$ and $4x + 8$.",
  "Set up a proportion with the future ratio: $\\frac{3x + 8}{4x + 8} = \\frac{4}{5}$. Cross-multiply to get $5(3x + 8) = 4(4x + 8)$, which simplifies to $15x + 40 = 16x + 32$, giving $x = 8$.",
  "Compute Alice's age $4$ years ago ($3x = 3 \\times 8$), and then add $4$ years to find Alice's age now."
 ],
 "remember": "The difference of two ages is always the same."
},
{
 "n": 14,
 "topic": "Logic & Patterns",
 "q": "Three friends Amy, Ben, and Carl made statements:\n• Amy: 'I got the highest mark.'\n• Ben: 'I did not get the lowest mark.'\n• Carl: 'I got the lowest mark.'\nIf only one person is lying, who got the highest mark?",
 "options": [
  "Amy",
  "Carl",
  "Amy and Ben tie",
  "Ben",
  "Cannot be determined"
 ],
 "answer": "D",
 "solution": "Test each person as the only liar.\n• **Carl lies:** then Amy is highest and Ben is not lowest, so Carl must be lowest. But that makes Carl's statement true. Contradiction.\n• **Ben lies:** then Ben is lowest, but Carl also says he is lowest, truthfully. Contradiction.\n• **Amy lies:** Carl is lowest, Ben is not lowest, and Amy is not highest. So the order is Ben, Amy, Carl. This works.\nBen got the highest mark.",
 "idea": "Who can be the liar?",
 "hints": [
  "Exactly one lies. Take each one as the liar in turn.",
  "For each case, check: is there exactly one highest and one lowest?",
  "If Ben lies, who is lowest? If Carl lies, who is lowest? Which cases are impossible?"
 ],
 "steps": [
  "Since only one person is lying and two tell the truth, test the three possible cases for who is the liar: (1) only the first speaker lies, (2) only the second speaker lies, or (3) only the third speaker lies.",
  "Check Case 2 first: if only the second speaker lies, then both the second and third speakers would have the lowest mark, which is impossible for distinct ranks. Then compare the remaining cases carefully to see who takes the highest, middle, and lowest positions.",
  "Identify the consistent ranking where two statements are true and one statement is false, and read off who has the highest mark."
 ],
 "remember": "Try each person as the liar and throw out the cases that can't happen."
},
{
 "n": 15,
 "topic": "Algebra & Word Problems",
 "q": "Find the total number of triangles in a standard 5-pointed star (pentagram).",
 "options": [
  "10",
  "15",
  "12",
  "8",
  "5"
 ],
 "answer": "A",
 "solution": "A 5-pointed star contains 5 small outer triangles at the tips and 5 larger overlapping triangles containing the central pentagon. Total = 10 triangles.",
 "idea": "Small ones, then big ones",
 "hints": [
  "Draw a star. Where are the small triangles?",
  "Count the points first. Then look for bigger triangles made of several pieces.",
  "A big triangle has two points of the star in it. Find one and turn the star. How many are there?"
 ],
 "steps": [
  "Count the small, non-overlapping triangles at the outer points (tips) of the $5$-pointed star: there are $5$ small outer triangles sitting around the central pentagon.",
  "Now count the larger overlapping triangles that enclose the central pentagon. Each of the $5$ long sides of the star forms the base of one larger triangle meeting at an inner corner of the pentagon on the opposite side, giving $5$ larger triangles.",
  "Add the count of small outer triangles ($5$) and the count of larger overlapping triangles ($5$) together to get the total number of triangles."
 ],
 "remember": "Count by size. If the figure can be turned, each kind appears equally often."
},
{
 "n": 16,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the sum of all distinct prime factors of 2016.",
 "options": [
  "12",
  "16",
  "20",
  "14",
  "18"
 ],
 "answer": "A",
 "solution": "The prime factorization of $2016 = 2^5 \\times 3^2 \\times 7$. The distinct prime factors are 2, 3, and 7. Sum = $2 + 3 + 7 = 12$.",
 "idea": "Break into primes",
 "hints": [
  "2016 is even. How often can you halve it?",
  "Divide by 2 as long as it goes, then try 3 and so on.",
  "After the twos an odd number is left. In which times tables is it? Write each prime once."
 ],
 "steps": [
  "Divide $2016$ repeatedly by the smallest prime, $2$: $2016 \\div 2 = 1008$, $1008 \\div 2 = 504$, $504 \\div 2 = 252$, $252 \\div 2 = 126$, and $126 \\div 2 = 63$. This gives $2016 = 2^5 \\times 63$.",
  "Factor $63$ completely into primes: $63 = 9 \\times 7 = 3^2 \\times 7$. So the full prime factorization is $2016 = 2^5 \\times 3^2 \\times 7$.",
  "Take each distinct (different) prime factor once—$2$, $3$, and $7$—and add them together (ignoring the exponents)."
 ],
 "remember": "\"Distinct primes\": each prime counts only once."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "A train 150 meters long traveling at $18\\text{ m/s}$ passes completely through a tunnel in 25 seconds. What is the length of the tunnel?",
 "options": [
  "350 m",
  "400 m",
  "250 m",
  "450 m",
  "300 m"
 ],
 "answer": "E",
 "solution": "Total distance traveled = $\\text{Speed} \\times \\text{Time} = 18 \\times 25 = 450\\text{ m}$. Length of tunnel = $450 - 150 = 300\\text{ m}$.",
 "idea": "How far does the front go?",
 "hints": [
  "When is the train completely out of the tunnel?",
  "From going in until the last wagon is out, the front travels the tunnel **and** the train's length.",
  "How far does it go in 25 seconds? Take away the length of the train."
 ],
 "steps": [
  "Calculate the total distance the front of the train travels in $25$ seconds using $\\text{Distance} = \\text{Speed} \\times \\text{Time}$: $18 \\times 25 = 450\\text{ m}$.",
  "To pass *completely* through the tunnel—from the front entering to the back exiting—the train travels a total distance equal to $\\text{Tunnel Length} + \\text{Train Length} = \\text{Tunnel Length} + 150\\text{ m}$.",
  "Subtract the train's length ($150\\text{ m}$) from the total distance traveled ($450\\text{ m}$) to find the length of the tunnel."
 ],
 "remember": "Through a tunnel: distance = tunnel + train."
},
{
 "n": 18,
 "topic": "Algebra & Word Problems",
 "q": "A water tank is $\\frac{3}{5}$ full. After 24 liters of water are used, the tank becomes $\\frac{1}{3}$ full. What is the total capacity of the water tank in liters?",
 "options": [
  "80 L",
  "100 L",
  "90 L",
  "120 L",
  "150 L"
 ],
 "answer": "C",
 "solution": "Fraction of water used = $\\frac{3}{5} - \\frac{1}{3} = \\frac{4}{15}$. Total capacity = $24 \\div \\frac{4}{15} = 90\\text{ liters}$.",
 "idea": "What part was used?",
 "hints": [
  "From $\\frac35$ to $\\frac13$: which part is gone?",
  "The 24 litres are exactly this part. Then find the whole tank.",
  "Write both fractions in fifteenths and subtract. If this many fifteenths are 24 litres, how much is one fifteenth?"
 ],
 "steps": [
  "Find the fraction of the tank's capacity that was used by subtracting the final fraction from the starting fraction: $\\frac{3}{5} - \\frac{1}{3}$.",
  "Use the common denominator $15$ to compute $\\frac{9}{15} - \\frac{5}{15} = \\frac{4}{15}$. This tells us that $\\frac{4}{15}$ of the total tank capacity equals $24\\text{ liters}$.",
  "Find $\\frac{1}{15}$ of the tank by dividing $24 \\div 4$, and then multiply by $15$ (equivalently, calculate $24 \\div \\frac{4}{15}$) to find the full capacity in liters."
 ],
 "remember": "Match the litres with the fraction that changed. Then find one part."
},
{
 "n": 19,
 "topic": "Algebra & Word Problems",
 "q": "If $A \\star B = A \\times B - (A + B)$, calculate $(5 \\star 3) \\star 4$.",
 "options": [
  "20",
  "21",
  "17",
  "18",
  "25"
 ],
 "answer": "C",
 "solution": "First, $5 \\star 3 = 5 \\times 3 - (5 + 3) = 15 - 8 = 7$. Next, $7 \\star 4 = 7 \\times 4 - (7 + 4) = 28 - 11 = 17$.",
 "idea": "Follow the new rule exactly",
 "hints": [
  "The star means: product minus sum.",
  "Do the bracket first and use the result for the second star.",
  "$5 \\times 3$ minus $5 + 3$. Now do the same with your result and 4."
 ],
 "steps": [
  "Evaluate inside the parentheses first by substituting $A = 5$ and $B = 3$ into $A \\star B = A \\times B - (A + B)$: compute $5 \\times 3 - (5 + 3) = 15 - 8 = 7$.",
  "Replace $(5 \\star 3)$ with $7$ so the expression becomes $7 \\star 4$. Substitute $A = 7$ and $B = 4$ into the same rule: $7 \\times 4 - (7 + 4)$.",
  "Compute $7 \\times 4 = 28$ and $7 + 4 = 11$, then subtract $11$ from $28$ to find the final value."
 ],
 "remember": "A new symbol is a recipe. Brackets first."
},
{
 "n": 20,
 "topic": "Algebra & Word Problems",
 "q": "How many rectangles (including squares) are there in a $3 \\times 3$ grid?",
 "options": [
  "36",
  "25",
  "40",
  "30",
  "16"
 ],
 "answer": "A",
 "solution": "Selecting 2 horizontal lines out of 4 and 2 vertical lines out of 4 yields $\\binom{4}{2} \\times \\binom{4}{2} = 6 \\times 6 = 36$ rectangles.",
 "idea": "Choose the lines",
 "hints": [
  "How many lines run across in the grid? How many run up?",
  "A rectangle is made by two lines across and two lines up.",
  "In how many ways can you choose 2 of the lines across? The same for the lines up. Multiply."
 ],
 "steps": [
  "Count the grid lines in a $3 \\times 3$ grid of squares: there are $3 + 1 = 4$ horizontal lines and $3 + 1 = 4$ vertical lines.",
  "Every rectangle (including squares) is uniquely formed by choosing $2$ horizontal lines and $2$ vertical lines. Calculate the number of ways to choose $2$ lines from $4$: $\\binom{4}{2} = \\frac{4 \\times 3}{2} = 6$.",
  "Multiply the number of horizontal line pairs ($6$) by the number of vertical line pairs ($6$) to get the total number of rectangles."
 ],
 "remember": "Rectangles in a grid: (pairs of lines across) × (pairs of lines up)."
},
{
 "n": 21,
 "topic": "Logic & Patterns",
 "q": "In the cryptarithm $AB + BC = CDE$, where different letters represent different non-zero digits, what is the value of $C$?",
 "options": [
  "9",
  "3",
  "2",
  "1",
  "5"
 ],
 "answer": "D",
 "solution": "The maximum sum of two 2-digit numbers is $99 + 99 = 198$. Since $CDE$ is a 3-digit number starting with $C$, $C$ must be 1.",
 "idea": "How big can the sum be?",
 "hints": [
  "Two two-digit numbers are added. What is the largest possible result?",
  "The sum has three digits. What can its first digit be?",
  "Is a sum of 200 or more possible?"
 ],
 "steps": [
  "Find the largest possible sum of any two $2$-digit numbers by calculating $99 + 99 = 198$.",
  "Notice that $CDE$ is a $3$-digit number, so it must be at least $100$ and at most $198$ (even smaller once we apply that all letters are distinct non-zero digits).",
  "Look at the hundreds digit $C$ of any $3$-digit number between $100$ and $198$ to determine the only possible non-zero value for $C$."
 ],
 "remember": "Adding two two-digit numbers can give only a 1 at the front."
},
{
 "n": 22,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the units digit of $3^{2016}$.",
 "options": [
  "1",
  "7",
  "3",
  "5",
  "9"
 ],
 "answer": "A",
 "solution": "Powers of 3 end in a repeating cycle of $3, 9, 7, 1$. Since 2016 is divisible by 4, the units digit is 1.",
 "idea": "Watch the last digit",
 "hints": [
  "Write the last digits of 3, 9, 27, 81, 243. When do they start again?",
  "Find the length of the cycle and see where 2016 falls.",
  "Is 2016 a multiple of the cycle length? Which place of the cycle is that?"
 ],
 "steps": [
  "List the units digits of the first few powers of $3$: $3^1 = 3$, $3^2 = 9$, $3^3 = 27$ (ends in $7$), $3^4 = 81$ (ends in $1$), and $3^5 = 243$ (ends in $3$).",
  "Notice the units digits repeat in a cycle of length $4$: $(3, 9, 7, 1)$. Divide the exponent $2016$ by the cycle length $4$: $2016 \\div 4 = 504$ with a remainder of $0$.",
  "Since $2016$ is an exact multiple of $4$ (remainder $0$), look at the $4\\text{th}$ position in the cycle $(3, 9, 7, 1)$ to identify the units digit of $3^{2016}$."
 ],
 "remember": "Last digits of powers repeat. No remainder means the last place of the cycle."
},
{
 "n": 23,
 "topic": "Algebra & Word Problems",
 "q": "Worker A takes 6 hours to build a wall alone, while Worker B takes 8 hours. Working together with an apprentice, they finish in 2 hours. How many hours would the apprentice take alone?",
 "options": [
  "5 hours",
  "4.8 hours",
  "6 hours",
  "3.5 hours",
  "4.2 hours"
 ],
 "answer": "B",
 "solution": "Rate equation: $\\frac{1}{6} + \\frac{1}{8} + \\frac{1}{x} = \\frac{1}{2} \\implies \\frac{7}{24} + \\frac{1}{x} = \\frac{12}{24} \\implies \\frac{1}{x} = \\frac{5}{24}$. So $x = 4.8$ hours.",
 "idea": "How much in one hour?",
 "hints": [
  "What part of the wall does A build in one hour? And B?",
  "Work with one hour. Together with the apprentice they build half a wall in an hour.",
  "Use 24ths: A has 4, B has 3, all three have 12. What is left for the apprentice? How long for 24?"
 ],
 "steps": [
  "Express each hourly work rate as a fraction of the wall built in $1$ hour: Worker A builds $\\frac{1}{6}$ per hour, Worker B builds $\\frac{1}{8}$ per hour, and all three together build $\\frac{1}{2}$ per hour.",
  "Subtract Worker A's and Worker B's rates from the team's rate using the common denominator $24$: compute $\\frac{1}{2} - \\left(\\frac{1}{6} + \\frac{1}{8}\\right) = \\frac{12}{24} - \\frac{7}{24} = \\frac{5}{24}$ of the wall per hour for the apprentice.",
  "Take the reciprocal of the apprentice's hourly rate ($1 \\div \\frac{5}{24} = \\frac{24}{5}$) and convert that fraction to a decimal to find how many hours the apprentice takes alone."
 ],
 "remember": "Work problems: find what each does in one hour."
},
{
 "n": 24,
 "topic": "Geometry & Spatial",
 "q": "What is the smaller angle between the hour hand and minute hand of a clock at 3:30?",
 "options": [
  "65°",
  "90°",
  "85°",
  "80°",
  "75°"
 ],
 "answer": "E",
 "solution": "At 3:30, the minute hand points at $180^\\circ$ and the hour hand is at $3.5 \\times 30^\\circ = 105^\\circ$. Angle = $180^\\circ - 105^\\circ = 75^\\circ$.",
 "idea": "Both hands move",
 "hints": [
  "At half past three, is the hour hand still on 3?",
  "The hour hand is halfway to the next number. Count the steps between the hands.",
  "How many degrees are between two numbers? How many steps from the hour hand to the 6? Don't forget the half step."
 ],
 "steps": [
  "Find the angle of each hand clockwise from $12$. A full clock is $360^\\circ$, so each hour mark is $360^\\circ \\div 12 = 30^\\circ$. At $3\\text{:30}$, the minute hand points at the $6$, which is $6 \\times 30^\\circ = 180^\\circ$.",
  "Remember that the hour hand moves continuously: at $3\\text{:30}$, it is halfway between $3$ and $4$ (at $3.5$ hours). Multiply $3.5 \\times 30^\\circ = 105^\\circ$ to find the hour hand's angle from $12$.",
  "Subtract the hour hand's angle ($105^\\circ$) from the minute hand's angle ($180^\\circ$) to find the smaller angle between the hands in degrees."
 ],
 "remember": "Between two numbers are $30^\\circ$. In half an hour the hour hand moves half a step."
},
{
 "n": 25,
 "topic": "Number Theory & Arithmetic",
 "q": "Find the remainder when $2^{100}$ is divided by 7.",
 "options": [
  "4",
  "1",
  "5",
  "2",
  "3"
 ],
 "answer": "D",
 "solution": "Powers of 2 mod 7 cycle as $2, 4, 1$. Since $100 = 3 \\times 33 + 1$, $2^{100} \\equiv 2^1 \\equiv 2 \\pmod 7$.",
 "idea": "Watch the remainders",
 "hints": [
  "What are the remainders of 2, 4, 8, 16, 32 when divided by 7?",
  "They repeat. Find how long the cycle is.",
  "Divide 100 by the length of the cycle. The remainder tells you the place."
 ],
 "steps": [
  "Find the remainders of the first few powers of $2$ when divided by $7$: $2^1 = 2$ (remainder $2$), $2^2 = 4$ (remainder $4$), $2^3 = 8$ (remainder $1$), and $2^4 = 16$ (remainder $2$).",
  "Observe that the remainders repeat in a cycle of length $3$: $(2, 4, 1)$, because $2^3 \\equiv 1 \\pmod 7$. Divide the exponent $100$ by $3$ to write $100 = 3 \\times 33 + 1$, so $2^{100} = (2^3)^{33} \\times 2^1$.",
  "Since $(2^3)^{33}$ leaves a remainder of $1^{33} = 1$ when divided by $7$, look at the $1\\text{st}$ position in the cycle $(2, 4, 1)$ (corresponding to the remaining $2^1$) to find the remainder."
 ],
 "remember": "Remainders of powers go round in a cycle."
}
]);
