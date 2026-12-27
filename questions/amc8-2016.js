addPaper("amc8-2016", [
{
 "n": 1,
 "topic": "Algebra & Word Problems",
 "q": "The longest professional tennis match ever played lasted a total of 11 hours and 5 minutes. How many minutes was this?",
 "options": [
  "605",
  "655",
  "665",
  "1005",
  "1105"
 ],
 "answer": "C",
 "solution": "There are 60 minutes in 1 hour, so 11 hours plus 5 minutes is equal to 11 * 60 + 5 = 665 minutes.",
 "idea": "Hours into minutes",
 "hints": [
  "How many minutes are in one hour?",
  "Change only the hours, then add the extra minutes.",
  "10 hours are 600 minutes. And 11 hours?"
 ],
 "image": "amc8-2016/q1.png",
 "imageWidth": 300,
 "steps": [
  "Recall that $1\\text{ hour} = 60\\text{ minutes}$, so start by converting the $11\\text{ hours}$ into minutes using $11 \\times 60$.",
  "Break up the multiplication to make it easy to check: $11 \\times 60 = (10 \\times 60) + (1 \\times 60) = 600 + 60 = 660\\text{ minutes}$.",
  "Add the extra $5\\text{ minutes}$ to $660$ to get the total number of minutes."
 ],
 "remember": "1 hour is 60 minutes, not 100."
},
{
 "n": 2,
 "topic": "Geometry & Spatial",
 "q": "In rectangle ABCD, AB = 6 and AD = 8. Point M is the midpoint of segment AD. What is the area of triangle AMC?",
 "options": [
  "12",
  "15",
  "18",
  "20",
  "24"
 ],
 "answer": "A",
 "solution": "The altitude from C to the base segment AM is CD. Thus the area of the shaded triangle AMC is (1/2) * AM * CD = (1/2) * 4 * 6 = 12.",
 "idea": "Choose an easy base",
 "hints": [
  "Draw it. Which side of triangle AMC lies on the rectangle's edge?",
  "Take AM as the base. How far is C from the line AD?",
  "How long is AM if M is the midpoint? Which side of the rectangle is the height?"
 ],
 "steps": [
  "Since $M$ is the midpoint of side $AD$ and $AD = 8$, divide $8$ in half to find the length of base $AM$: $AM = 8 \\div 2 = 4$.",
  "Identify the height of $\\triangle AMC$ when using $AM$ as the base. Because $ABCD$ is a rectangle, side $CD$ is perpendicular to line $AD$, so the perpendicular height from vertex $C$ to base $AM$ is $CD = AB = 6$.",
  "Substitute the base ($4$) and height ($6$) into the area formula $\\text{Area} = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$ and compute the result."
 ],
 "remember": "Choose the base on an edge. The height can lie outside the triangle."
},
{
 "n": 3,
 "topic": "Algebra & Word Problems",
 "q": "Four students take an exam. Three of their scores are 70, 80, and 90. If the average of their four scores is 70, then what is the remaining score?",
 "options": [
  "40",
  "50",
  "55",
  "60",
  "70"
 ],
 "answer": "A",
 "solution": "The given scores 70, 80, and 90 are a total of 30 above the stated average. Thus the remaining score is 30 points below the average, so 70 - 30 = 40.",
 "idea": "Use the total you need",
 "hints": [
  "What must the four scores add up to?",
  "Average × 4 = total. Take away what you know.",
  "Or think: 80 is 10 above and 90 is 20 above the average. How far below must the last one be?"
 ],
 "steps": [
  "Since the average of $4$ scores is $70$, multiply to find what all four scores must add up to: $\\text{Total Sum} = 4 \\times 70 = 280$.",
  "Add together the three known scores: $70 + 80 + 90 = 240$.",
  "Subtract the sum of the three known scores ($240$) from the total sum of all four scores ($280$) to find the remaining score."
 ],
 "remember": "Values above and below the average must balance."
},
{
 "n": 4,
 "topic": "Algebra & Word Problems",
 "q": "When Cheenu was a boy he could run 15 miles in 3 hours and 30 minutes. As an old man he can now walk 10 miles in 4 hours. How many minutes longer does it take for him to walk a mile now compared to when he was a boy?",
 "options": [
  "6",
  "10",
  "15",
  "18",
  "30"
 ],
 "answer": "B",
 "solution": "As a boy it took 210 minutes for 15 miles (14 minutes per mile). As an old man it takes 240 minutes for 10 miles (24 minutes per mile). Difference is 24 - 14 = 10 minutes.",
 "idea": "Minutes for one mile",
 "hints": [
  "What can you compare fairly?",
  "Find the minutes for one mile then and now.",
  "3 h 30 min is how many minutes? Divide by 15. Do the same for the old man."
 ],
 "steps": [
  "Convert both times completely into minutes. As a boy, $3\\text{ hours and }30\\text{ minutes} = (3 \\times 60) + 30 = 210\\text{ minutes}$. As an old man, $4\\text{ hours} = 4 \\times 60 = 240\\text{ minutes}$.",
  "Find the unit rate (minutes per mile) for each stage by dividing total minutes by distance: as a boy, $\\frac{210}{15} = 14\\text{ minutes per mile}$; as an old man, $\\frac{240}{10} = 24\\text{ minutes per mile}$.",
  "Subtract his boy pace ($14$) from his old-man pace ($24$) to find how many minutes longer one mile takes now."
 ],
 "remember": "Find the value for one, then compare."
},
{
 "n": 5,
 "topic": "Number Theory & Arithmetic",
 "q": "The number N is a two-digit number. When N is divided by 9, the remainder is 1. When N is divided by 10, the remainder is 3. What is the remainder when N is divided by 11?",
 "options": [
  "0",
  "2",
  "4",
  "5",
  "7"
 ],
 "answer": "E",
 "solution": "The two-digit numbers leaving remainder 3 when divided by 10 and remainder 1 when divided by 9 intersect only at 73. When 73 is divided by 11 the remainder is 7.",
 "idea": "One clue at a time",
 "hints": [
  "The remainder with 10 tells you something about the number at once. What?",
  "List the two-digit numbers for that clue. Then test the other clue.",
  "All of them end in the same digit. Which one is 1 more than a multiple of 9? Then divide by 11."
 ],
 "steps": [
  "Use the second clue first: any two-digit number that leaves a remainder of $3$ when divided by $10$ must end in the digit $3$. List all possibilities: $13, 23, 33, 43, 53, 63, 73, 83, 93$.",
  "Check which number in that list leaves a remainder of $1$ when divided by $9$ (meaning $N - 1$ is a multiple of $9$). Testing them shows only $N = 73$ works, since $73 - 1 = 72 = 9 \\times 8$.",
  "Divide $73$ by $11$ ($73 = 11 \\times 6 + \\text{remainder}$) and write down the remainder."
 ],
 "remember": "The remainder with 10 is the last digit. Begin with the strongest clue."
},
{
 "n": 6,
 "topic": "Algebra & Word Problems",
 "q": "The following bar graph represents the length (in letters) of the names of 19 people. What is the median length of these names?",
 "options": [
  "3",
  "4",
  "5",
  "6",
  "7"
 ],
 "answer": "B",
 "solution": "The 19 name lengths are ordered, and the tenth value, 4, is the median.",
 "idea": "Find the person in the middle",
 "hints": [
  "19 people stand in order of name length. Which one is in the middle?",
  "The bars tell you how many people have each length. Count along the bars.",
  "The middle one is number 10. Add the bars from the left until you reach 10."
 ],
 "image": "amc8-2016/q6.png",
 "imageWidth": 300,
 "steps": [
  "When $19$ numbers are placed in order from least to greatest, find the exact middle position using $\\frac{19 + 1}{2} = 10$. So the median is the $10\\text{th}$ name length.",
  "On the bar graph, start at the leftmost bar (shortest name length) and keep a running total of the bar heights (number of people) as you move from left to right.",
  "Find the bar where your running total reaches or passes $10$; read the name length below that bar on the horizontal axis."
 ],
 "remember": "For the median in a bar graph, count people, not bars."
},
{
 "n": 7,
 "topic": "Geometry & Spatial",
 "q": "Which of the following numbers is not a perfect square?",
 "options": [
  "1^2016",
  "2^2017",
  "3^2018",
  "4^2019",
  "5^2020"
 ],
 "answer": "B",
 "solution": "The number 2^2017 is not a perfect square because it is twice a square 2(2^1008)^2.",
 "idea": "Pairs of equal factors",
 "hints": [
  "What does a square number look like as a product?",
  "If the exponent is even, the factors can be put into two equal groups. Check the odd exponents.",
  "Which two have odd exponents? One of these bases is a square itself. What does that change?"
 ],
 "steps": [
  "A power $b^k$ is a perfect square if you can rewrite it in the form $(\\text{integer})^2$. Any power with an even exponent $2m$ is automatically a perfect square because $b^{2m} = (b^m)^2$.",
  "Look closely at the two choices that have odd exponents ($2017$ and $2019$). Even though $2019$ is odd, notice that the base $4 = 2^2$ is already a square, so $4^{2019} = (2^2)^{2019} = 2^{4038} = (2^{2019})^2$, which IS a perfect square.",
  "Pick the remaining choice whose base is a prime number and whose exponent is odd, since it has an odd number of that prime factor and cannot be split into two equal groups."
 ],
 "remember": "Even exponent: always a square. Odd exponent: only if the base is a square."
},
{
 "n": 8,
 "topic": "Algebra & Word Problems",
 "q": "Find the value of the expression 100 - 98 + 96 - 94 + 92 - 90 + ... + 8 - 6 + 4 - 2.",
 "options": [
  "20",
  "40",
  "50",
  "80",
  "100"
 ],
 "answer": "C",
 "solution": "Evaluate by grouping pairs: (100-98) + (96-94) + ... + (4-2) = 2 * 25 = 50.",
 "idea": "Make pairs",
 "hints": [
  "What is $100 - 98$? And $96 - 94$?",
  "Each pair gives the same number. Count the pairs.",
  "How many even numbers are there from 2 to 100? How many pairs do they make?"
 ],
 "steps": [
  "Group consecutive terms into subtraction pairs: $(100 - 98) + (96 - 94) + (92 - 90) + \\dots + (4 - 2)$. Each pair simplifies to $2$.",
  "Count how many pairs there are. Notice the larger number in each pair is a multiple of $4$: $4, 8, 12, \\dots, 100$. Dividing the last number by $4$ gives $\\frac{100}{4} = 25$ pairs in total.",
  "Multiply the value of one pair ($2$) by the total number of pairs ($25$) to find the value of the entire expression."
 ],
 "remember": "In long plus–minus sums, look for equal pairs, then count them."
},
{
 "n": 9,
 "topic": "Number Theory & Arithmetic",
 "q": "What is the sum of the distinct prime integer divisors of 2016?",
 "options": [
  "9",
  "12",
  "16",
  "49",
  "63"
 ],
 "answer": "B",
 "solution": "The prime factorization of 2016 is (2^5)(3^2)(7), so the distinct prime divisors are 2, 3, and 7, and their sum is 2 + 3 + 7 = 12.",
 "idea": "Break into primes",
 "hints": [
  "2016 is even. How often can you halve it?",
  "Divide by 2 as long as it goes. Then look at the rest.",
  "What small primes divide the odd number that is left? List each different prime once."
 ],
 "steps": [
  "Factor $2016$ by dividing out $2$'s repeatedly: $2016 = 2 \\times 1008 = 2^2 \\times 504 = 2^3 \\times 252 = 2^4 \\times 126 = 2^5 \\times 63$.",
  "Factor the remaining odd part $63$ into primes: $63 = 9 \\times 7 = 3^2 \\times 7$. So the complete prime factorization is $2016 = 2^5 \\times 3^2 \\times 7$.",
  "List the distinct (different) prime divisors—$2$, $3$, and $7$—and add those three prime numbers together once each."
 ],
 "remember": "\"Distinct\" means every prime counts only once."
},
{
 "n": 10,
 "topic": "Algebra & Word Problems",
 "q": "Suppose that a \\* b means 3a - b. What is the value of x if<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2 \\* (5 \\* x) = 1?",
 "options": [
  "1/10",
  "2",
  "10/3",
  "10",
  "14"
 ],
 "answer": "D",
 "solution": "Since 2*(5*x) = 1, 6 - (5*x) = 1, so 5*x = 5. Applying the formula again, 15 - x = 5, therefore x = 10.",
 "idea": "From the outside in",
 "hints": [
  "There is something unknown in the bracket. Call it a box.",
  "First find what the box must be. Then use the rule again for the bracket.",
  "$2 * \\text{box} = 1$ means $3 \\times 2 - \\text{box} = 1$. What is the box? Now $5 * x$ must be that number."
 ],
 "steps": [
  "Treat $(5 * x)$ as a single unknown block $B$, so the equation becomes $2 * B = 1$. Apply the rule $a * b = 3a - b$ with $a = 2$ and $b = B$: $3(2) - B = 1$, which gives $6 - B = 1$.",
  "Solve $6 - B = 1$ to get $B = 5$. Replace $B$ back with $5 * x$ to form the equation $5 * x = 5$, and apply the rule $a * b = 3a - b$ one more time with $a = 5$ and $b = x$: $3(5) - x = 5$, or $15 - x = 5$.",
  "Solve $15 - x = 5$ by subtracting $5$ from $15$ to find the value of $x$."
 ],
 "remember": "Cover the unknown bracket, find its value, then look inside."
},
{
 "n": 11,
 "topic": "Algebra & Word Problems",
 "q": "Determine how many two-digit numbers satisfy the following property: When the number is added to the number obtained by reversing its digits, the sum is 132.",
 "options": [
  "5",
  "7",
  "9",
  "11",
  "12"
 ],
 "answer": "B",
 "solution": "Let ab be the two-digit number. Then (10a+b) + (10b+a) = 11(a+b) = 132, so a+b = 12. There are 7 two-digit numbers meeting this criterion.",
 "idea": "Try one, then find the rule",
 "hints": [
  "Try 57 + 75. What do you get? What do the digits add up to?",
  "Tens and units both get the two digits. So the sum is 11 times something.",
  "What times 11 is 132? Which digit pairs have this sum? List them. Can a digit be more than 9?"
 ],
 "steps": [
  "Represent any two-digit number as $10a + b$, where $a$ is the tens digit ($1 \\le a \\le 9$) and $b$ is the units digit ($0 \\le b \\le 9$). Reversing its digits gives $10b + a$.",
  "Add the two expressions and set the sum equal to $132$: $(10a + b) + (10b + a) = 11a + 11b = 11(a + b) = 132$. Divide both sides by $11$ to find the required digit sum: $a + b = 12$.",
  "List and count all pairs of digits $(a, b)$ with $1 \\le a \\le 9$ and $0 \\le b \\le 9$ that add up to $12$, starting from the smallest valid tens digit $a = 3$ (number $39$) up to $a = 9$ (number $93$)."
 ],
 "remember": "A number plus its reverse is 11 times its digit sum."
},
{
 "n": 12,
 "topic": "Algebra & Word Problems",
 "q": "Jefferson Middle School has the same number of boys and girls. Three-fourths of the girls and two-thirds of the boys went on a field trip. What fraction of the students on the field trip were girls?",
 "options": [
  "1/2",
  "9/17",
  "7/13",
  "2/3",
  "14/15"
 ],
 "answer": "B",
 "solution": "Suppose there are 12 boys and 12 girls. Then 9 girls and 8 boys went, total 17 students. The fraction of girls is 9/17.",
 "idea": "Choose an easy number",
 "hints": [
  "How many girls would be easy for quarters? And boys for thirds?",
  "Take the same number of girls and boys, one that works for 3 and 4.",
  "With 12 girls and 12 boys: how many of each go? Then girls over all on the trip."
 ],
 "steps": [
  "Since the school has equal numbers of girls and boys and we take $\\frac{3}{4}$ of the girls and $\\frac{2}{3}$ of the boys, choose $\\text{LCM}(4, 3) = 12$. Assume there are $12$ girls and $12$ boys in the school.",
  "Calculate how many students from each group went on the field trip: $\\frac{3}{4} \\times 12 = 9$ girls went, and compute $\\frac{2}{3} \\times 12$ to find how many boys went.",
  "Add the girls and boys on the trip to find the total number of students on the trip, then write the fraction $\\frac{\\text{girls on the trip}}{\\text{total students on the trip}}$."
 ],
 "remember": "Only fractions given: choose a number that all bottoms divide."
},
{
 "n": 13,
 "topic": "Counting & Probability",
 "q": "Two different numbers are randomly selected from the set {-2, -1, 0, 3, 4, 5} and multiplied together. What is the probability that the product is 0?",
 "options": [
  "1/6",
  "1/5",
  "1/4",
  "1/3",
  "1/2"
 ],
 "answer": "D",
 "solution": "There are 6 * 5 = 30 possible pairs. For a product to be 0, 0 must be paired with one of the other 5 numbers, giving 10 such products. Probability = 10/30 = 1/3.",
 "idea": "When is a product 0?",
 "hints": [
  "What must one of the numbers be?",
  "Count all pairs of numbers. Then count the pairs with 0.",
  "With six numbers, how many pairs are there? How many partners can 0 have?"
 ],
 "steps": [
  "Count the total number of ways to pick $2$ different numbers from the $6$ numbers in the set: $\\frac{6 \\times 5}{2} = 15$ possible pairs.",
  "For a product of two numbers to be $0$, at least one of the two chosen numbers must be $0$. Since there is one $0$ in the set, a winning pair must combine $0$ with any of the other $5$ numbers, giving $5$ winning pairs.",
  "Divide the number of winning pairs ($5$) by the total number of pairs ($15$) and simplify the fraction to lowest terms."
 ],
 "remember": "A product is 0 only if one of the factors is 0."
},
{
 "n": 14,
 "topic": "Algebra & Word Problems",
 "q": "Karl's car uses a gallon of gas every 35 miles, and his gas tank holds 14 gallons when it is full. One day Karl started with a full tank of gas, drove 350 miles, bought 8 gallons of gas, and continued driving to his destination. When he arrived, his gas tank was half full. How many miles did Karl drive that day?",
 "options": [
  "525",
  "560",
  "595",
  "665",
  "735"
 ],
 "answer": "A",
 "solution": "Karl used 14 + 8 - 7 = 15 gallons of gas on his trip, so he drove 15 * 35 = 525 miles.",
 "idea": "Follow the gas",
 "hints": [
  "How much gas did he have altogether, with what he bought?",
  "Used gas = start + bought − left.",
  "Half a tank is left: how many gallons? How many did he use? Each takes him 35 miles."
 ],
 "steps": [
  "Notice that the $350\\text{ miles}$ is already part of the whole trip, so focus on the total gas Karl had and used. He started with $14\\text{ gallons}$ (full tank) and added $8\\text{ gallons}$ during the trip, giving $14 + 8 = 22\\text{ gallons}$ in total.",
  "At the end of the trip, his tank was half full, meaning $\\frac{14}{2} = 7\\text{ gallons}$ were left over. Subtract the leftover gas from the total gas available to find how many gallons he burned: $22 - 7 = 15\\text{ gallons}$.",
  "Since his car drives $35\\text{ miles}$ on each gallon, multiply the gallons burned ($15$) by $35$ to find the total distance driven."
 ],
 "remember": "Follow the whole amount: what came in, what is left."
},
{
 "n": 15,
 "topic": "Number Theory & Arithmetic",
 "q": "What is the largest power of 2 that is a divisor of 13^4 - 11^4?",
 "options": [
  "8",
  "16",
  "32",
  "64",
  "128"
 ],
 "answer": "C",
 "solution": "Factor using difference of two squares: 13^4 - 11^4 = (13^2 + 11^2)(13+11)(13-11) = 290 * 24 * 2 = 32 * 435.",
 "idea": "Difference of squares",
 "hints": [
  "You could work it out, but is there a trick with $a^2 - b^2$?",
  "$a^2 - b^2 = (a - b)(a + b)$. Use it twice.",
  "You get $13 - 11$, $13 + 11$ and $13^2 + 11^2$. How many times is 2 a factor of each one?"
 ],
 "steps": [
  "Apply the difference of squares formula $a^2 - b^2 = (a + b)(a - b)$ to $13^4 - 11^4 = (13^2)^2 - (11^2)^2$ to get $(13^2 + 11^2)(13^2 - 11^2)$.",
  "Factor $13^2 - 11^2$ again as $(13 + 11)(13 - 11)$ and compute each of the three factors: $13^2 + 11^2 = 169 + 121 = 290$, $13 + 11 = 24$, and $13 - 11 = 2$. So $13^4 - 11^4 = 290 \\times 24 \\times 2$.",
  "Pull out all factors of $2$ from each number ($290 = 2 \\times 145$, $24 = 2^3 \\times 3$, and $2 = 2^1$), add the exponents of $2$ together, and evaluate that power of $2$."
 ],
 "remember": "$a^2 - b^2 = (a-b)(a+b)$. Count the twos in each factor."
},
{
 "n": 16,
 "topic": "Algebra & Word Problems",
 "q": "Annie and Bonnie are running laps around a 400-meter oval track. They started together, but Annie has pulled ahead, because she runs 25% faster than Bonnie. How many laps will Annie have run when she first passes Bonnie?",
 "options": [
  "1 1/4",
  "3 1/3",
  "4",
  "5",
  "25"
 ],
 "answer": "D",
 "solution": "For each lap Bonnie completes, Annie runs 5/4 laps, gaining 1/4 of a lap. Annie passes Bonnie when Bonnie has run 4 laps, meaning Annie has run 5 laps.",
 "idea": "How much does she gain?",
 "hints": [
  "When does a faster runner pass the slower one on an oval track?",
  "She must be one full lap ahead. Find how much she gains while Bonnie runs one lap.",
  "Annie runs $1\\frac14$ laps while Bonnie runs 1. How many of Bonnie's laps until the gain is a full lap? The question asks for Annie's laps."
 ],
 "image": "amc8-2016/q16.png",
 "imageWidth": 300,
 "steps": [
  "Convert \"$25\\%$ faster\" into a lap ratio: whenever Bonnie runs $1$ lap, Annie runs $1 + 0.25 = 1.25 = \\frac{5}{4}$ laps.",
  "Find how much Annie gains per Bonnie lap: $\\frac{5}{4} - 1 = \\frac{1}{4}$ of a lap. To lap (pass) Bonnie for the first time, Annie must gain exactly $1$ full lap on her.",
  "Calculate how many laps Bonnie runs for Annie to gain $1$ full lap ($1 \\div \\frac{1}{4} = 4\\text{ laps}$), then add $1$ full lap to Bonnie's $4$ laps (or compute $4 \\times \\frac{5}{4}$) to find how many laps Annie has run."
 ],
 "remember": "To pass on a track you must gain one full lap."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "An ATM password at Fred's Bank is composed of four digits from 0 to 9, with repeated digits allowable. If no password may begin with the sequence 9, 1, 1, then how many passwords are possible?",
 "options": [
  "30",
  "7290",
  "9000",
  "9990",
  "9999"
 ],
 "answer": "D",
 "solution": "Total passwords = 10^4 = 10000. Passwords beginning with 9, 1, 1: there are 10 such passwords. Thus 10000 - 10 = 9990.",
 "idea": "Count the forbidden ones",
 "hints": [
  "Is it easier to count allowed or forbidden passwords?",
  "Count all passwords and take away the forbidden ones.",
  "How many passwords have four digits? If the first three are 9, 1, 1, how many choices are left for the last?"
 ],
 "steps": [
  "Count all possible $4$-digit passwords before applying any restriction. With $10$ digit choices ($0$ through $9$) for each of the $4$ positions, there are $10 \\times 10 \\times 10 \\times 10 = 10{,}000$ total passwords.",
  "Count the forbidden passwords that begin with $9, 1, 1$. The first three digits are locked in as $9, 1, 1$, while the fourth digit still has $10$ choices ($0$ through $9$), giving $1 \\times 1 \\times 1 \\times 10 = 10$ forbidden passwords.",
  "Subtract the number of forbidden passwords ($10$) from the total number of passwords ($10{,}000$)."
 ],
 "remember": "If few are forbidden, count all and subtract."
},
{
 "n": 18,
 "topic": "Geometry & Spatial",
 "q": "In an All-Area track meet, 216 sprinters enter a 100-meter dash competition. The track has 6 lanes, so only 6 sprinters can compete at a time. At the end of each race the five non-winners are eliminated, and the winner will compete again in a later race. How many races are needed to determine the champion sprinter?",
 "options": [
  "36",
  "42",
  "43",
  "60",
  "72"
 ],
 "answer": "C",
 "solution": "Since 215 sprinters must be eliminated and 5 are eliminated per race, 215 / 5 = 43 races are needed.",
 "idea": "Count who goes out",
 "hints": [
  "How many sprinters must lose before there is a champion?",
  "Don't plan the rounds. In each race the same number go out.",
  "How many go out in one race? How often do you need that to send out all but one?"
 ],
 "steps": [
  "Instead of tracking rounds, count how many sprinters must be eliminated. Out of $216$ sprinters, only $1$ champion remains, so $216 - 1 = 215$ sprinters must lose and be eliminated.",
  "Check how many sprinters are eliminated in each race: $6$ sprinters run, $1$ wins, and exactly $6 - 1 = 5$ sprinters are eliminated every time a race is run.",
  "Divide the total number of sprinters who must be eliminated ($215$) by the number eliminated per race ($5$) to find the number of races needed."
 ],
 "remember": "For knock-out contests, count the losers."
},
{
 "n": 19,
 "topic": "Algebra & Word Problems",
 "q": "The sum of 25 consecutive even integers is 10,000. What is the largest of these 25 consecutive even integers?",
 "options": [
  "360",
  "388",
  "412",
  "416",
  "424"
 ],
 "answer": "E",
 "solution": "The average is 10000 / 25 = 400. Since 12 consecutive even integers are larger than 400, the largest is 400 + 12 * 2 = 424.",
 "idea": "Look at the middle",
 "hints": [
  "25 even numbers in a row. What is the average?",
  "The average is the middle number. Then count the steps to the end.",
  "Divide 10,000 by 25. How many numbers come after the middle one? How big is each step?"
 ],
 "steps": [
  "Because consecutive even integers are evenly spaced, the middle ($13\\text{th}$) integer equals the average of all $25$ integers. Divide the total sum by $25$: $\\frac{10{,}000}{25} = 400$.",
  "Since $400$ is the $13\\text{th}$ integer out of $25$, count how many even integers come after it: $25 - 13 = 12$ consecutive even integers. Because each step increases by $2$, the largest integer is $12 \\times 2 = 24$ greater than the middle integer.",
  "Add $24$ to the middle integer ($400$) to find the largest of the $25$ integers."
 ],
 "remember": "Equal steps: average = middle number. Watch the size of the steps."
},
{
 "n": 20,
 "topic": "Number Theory & Arithmetic",
 "q": "The least common multiple of a and b is 12, and the least common multiple of b and c is 15. What is the least possible value of the least common multiple of a and c?",
 "options": [
  "20",
  "30",
  "60",
  "120",
  "180"
 ],
 "answer": "A",
 "solution": "Testing values: when a = 4, b = 3, c = 5, lcm(a,b)=12, lcm(b,c)=15, and the lcm of a and c is 20.",
 "idea": "What must a and c contain?",
 "hints": [
  "Break 12 and 15 into primes. Which prime do they share?",
  "Give the shared prime to $b$. Then $a$ and $c$ can be small.",
  "If $b = 3$, what is the smallest $a$ with least common multiple 12? What is the smallest $c$ for 15?"
 ],
 "steps": [
  "Factor the two given LCMs into primes: $12 = 2^2 \\times 3$ and $15 = 3 \\times 5$. Remember that $\\text{lcm}(x, y)$ takes the largest exponent of each prime from $x$ and $y$.",
  "To minimize $\\text{lcm}(a, c)$, let $b$ carry the shared prime factor $3$ so that $a$ and $c$ do not need any extra factors. Setting $b = 3$, the smallest choice for $a$ to make $\\text{lcm}(a, 3) = 12$ is $a = 2^2 = 4$, and the smallest choice for $c$ to make $\\text{lcm}(3, c) = 15$ is $c = 5$.",
  "Find the least common multiple of $a = 4$ and $c = 5$."
 ],
 "remember": "Give the shared factor to the number that isn't in the question."
},
{
 "n": 21,
 "topic": "Counting & Probability",
 "q": "A box contains 3 red chips and 2 green chips. Chips are drawn randomly, one at a time without replacement, until all 3 of the reds are drawn or until both green chips are drawn. What is the probability that the 3 reds are drawn?",
 "options": [
  "3/10",
  "2/5",
  "1/2",
  "3/5",
  "2/3"
 ],
 "answer": "B",
 "solution": "There are 10 equally likely outcomes. The outcomes where 3 reds are drawn before both greens give 4 out of 10 outcomes, which is 2/5.",
 "idea": "Imagine you draw all of them",
 "hints": [
  "What if you kept on drawing until the box is empty?",
  "Look only at the very last chip. What colour must it be if the reds are finished first?",
  "If the last chip is green, all the reds came before it. How likely is it that the last chip is green?"
 ],
 "steps": [
  "Imagine drawing all $5$ chips ($3$ red and $2$ green) in a row of $5$ spots. The total number of equally likely arrangements of the $2$ green chips among the $5$ spots is $\\frac{5 \\times 4}{2} = 10$.",
  "All $3$ red chips are drawn before both green chips if and only if the very last ($5\\text{th}$) spot in the sequence is a green chip (otherwise, both greens would already have appeared in the first $4$ spots). If the $5\\text{th}$ spot is green, the remaining $1$ green chip can be placed in any of the first $4$ spots, giving $4$ winning arrangements.",
  "Divide the number of winning arrangements ($4$) by the total number of arrangements ($10$) and simplify the fraction to lowest terms."
 ],
 "remember": "Think of a full row of all the chips. Each place has the same chance for each chip."
},
{
 "n": 22,
 "topic": "Geometry & Spatial",
 "q": "Rectangle DEFA is a 3x4 rectangle with DC = CB = BA = 1. The area of the 'bat wings' (the shaded area) is",
 "options": [
  "2",
  "2 1/2",
  "3",
  "3 1/2",
  "4"
 ],
 "answer": "C",
 "solution": "Using similar triangles and subtracting areas, the bat wing's area is 3.",
 "idea": "Two equal wings",
 "hints": [
  "Look at one wing only. Which bigger triangle is it a part of?",
  "Take a big triangle and subtract the small one that isn't shaded.",
  "Two triangles with the same shape touch at a point: one side is 1, the other is 3. How is the height 4 shared?"
 ],
 "image": "amc8-2016/q22.png",
 "imageWidth": 300,
 "steps": [
  "Look at the two symmetric \"wings\" on opposite sides of the rectangle. On one side, notice the bowtie of two similar triangles formed by base $DC = 1$ and the opposite side $EF = 3$. Because $EF$ is $3$ times as long as $DC$, their heights are in the ratio $1 : 3$.",
  "The total perpendicular distance between $DA$ and $EF$ is $4$. Splitting $4$ in the ratio $1 : 3$ gives the smaller triangle on base $DC = 1$ a height of $\\frac{1}{4} \\times 4 = 1$, so its area is $\\frac{1}{2} \\times 1 \\times 1 = \\frac{1}{2}$. Meanwhile, the right triangle $\\triangle DEC$ has base $DC = 1$ and height $DE = 4$, giving an area of $\\frac{1}{2} \\times 1 \\times 4 = 2$.",
  "Subtract the small triangle's area ($\\frac{1}{2}$) from $\\triangle DEC$'s area ($2$) to find the area of one wing, then double it since both wings have the same area."
 ],
 "remember": "Two parallel lines with crossing lines make triangles of the same shape. Heights go with the sides."
},
{
 "n": 23,
 "topic": "Geometry & Spatial",
 "q": "Two congruent circles centered at points A and B each pass through the other's center. The line containing both A and B is extended to intersect the circles at points C and D. The two circles intersect at two points, one of which is E. What is the degree measure of angle CED?",
 "options": [
  "90",
  "105",
  "120",
  "135",
  "150"
 ],
 "answer": "C",
 "solution": "Triangle AEB is equilateral, so angle AEB = 60 degrees. Since DB and AC are diameters, angle DEB and angle AEC are right angles. Thus angle DEC = 90 + 90 - 60 = 120 degrees.",
 "idea": "Equal radii",
 "hints": [
  "Draw EA and EB. How long are they?",
  "A, B and E are equally far from each other. What kind of triangle is it?",
  "In triangle CAE two sides are radii too. The angle at A on the outside is $180^\\circ$ minus the inside one. Find the small angle at E. The other side is the same."
 ],
 "steps": [
  "Draw radii $AE$ and $BE$. Because the two circles are congruent and each passes through the other's center, $AB = AE = BE$ (all three equal the radius). Thus $\\triangle AEB$ is equilateral, so $\\angle AEB = 60^\\circ$.",
  "Since the line through $A$ and $B$ intersects the circles at $C$ and $D$, one of those segments ($AC$ or $AD$) is a diameter of the circle centered at $B$, and the other ($BD$ or $BC$) is a diameter of the circle centered at $A$. By Thales' theorem (any angle inscribed in a semicircle is $90^\\circ$), the two inscribed angles from $E$ to the diameters—$\\angle AEC$ and $\\angle BED$ (or $\\angle AED$ and $\\angle BEC$)—each measure $90^\\circ$ and overlap precisely on $\\angle AEB = 60^\\circ$.",
  "Add the two right angles ($90^\\circ + 90^\\circ$) and subtract the overlapping angle $\\angle AEB$ ($60^\\circ$) to find the degree measure of $\\angle CED$."
 ],
 "remember": "All radii are equal: look for equilateral and isosceles triangles."
},
{
 "n": 24,
 "topic": "Number Theory & Arithmetic",
 "q": "The digits 1, 2, 3, 4, and 5 are each used once to write a five-digit number PQRST. The three-digit number PQR is divisible by 4, the three-digit number QRS is divisible by 5, and the three-digit number RST is divisible by 3. What is P?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "5"
 ],
 "answer": "A",
 "solution": "Since QRS is divisible by 5, S = 5. Testing divisibility rules for PQR and RST yields P = 1, R = 4, T = 3.",
 "idea": "The strongest clue first",
 "hints": [
  "Which of the three clues gives you a digit at once?",
  "The clue about 5 fixes a digit. Then use the clue about 4, and last the clue about 3.",
  "There is no 0, so what is S? QR must be a multiple of 4: which two digits are possible? Test each with the digit sum of RST."
 ],
 "steps": [
  "Start with the divisibility by $5$ clue: $QRS$ is divisible by $5$. Since $0$ is not among the available digits $\\{1, 2, 3, 4, 5\\}$, the units digit $S$ must be $5$.",
  "Next, $PQR$ is divisible by $4$, so its last two digits $QR$ must be a multiple of $4$ using digits from $\\{1, 2, 3, 4\\}$, leaving only $12$, $32$, or $24$. If $R = 2$ (from $12$ or $32$), then $RST = 25T$ must have a digit sum $2 + 5 + T = 7 + T$ divisible by $3$, forcing $T$ to be $2$ or $5$—both already used! Therefore, $QR$ must be $24$ ($Q = 2$ and $R = 4$).",
  "Test the two remaining digits ($1$ and $3$) for $T$ so that $RST = 45T$ has a digit sum divisible by $3$; once you determine $T$, the last unused digit is $P$."
 ],
 "remember": "Start with divisibility by 5. For 4 use the last two digits, for 3 the digit sum."
},
{
 "n": 25,
 "topic": "Geometry & Spatial",
 "q": "A semicircle is inscribed in an isosceles triangle with base 16 and height 15 so that the diameter of the semicircle is contained in the base of the triangle as shown. What is the radius of the semicircle?",
 "options": [
  "$4\\sqrt{3}$",
  "120/17",
  "10",
  "$17\\sqrt{2}/2$",
  "$17\\sqrt{3}/2$"
 ],
 "answer": "B",
 "solution": "Let O be the midpoint of base AB. OBC is a right triangle with OB = 8 and OC = 15, so BC = 17. Using similar triangles, the radius OE is (8 * 15) / 17 = 120/17.",
 "idea": "The area in two ways",
 "hints": [
  "Look at the right half only. What are its sides?",
  "The radius meets the slanted side at a right angle. So it is a height of the half triangle.",
  "Find the slanted side with 8 and 15. Write the area once with 8 and 15, once with the slanted side and $r$."
 ],
 "image": "amc8-2016/q25.png",
 "imageWidth": 300,
 "steps": [
  "Let $O$ be the center of the semicircle (the midpoint of the base of length $16$) and $C$ be the top vertex of the isosceles triangle. Dropping the height $OC = 15$ splits the triangle into two right triangles, each with legs $8$ and $15$. Use the Pythagorean theorem to find the slanted side length: $\\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17$.",
  "Draw the radius $r$ from $O$ perpendicular to the slanted side of length $17$ where the semicircle touches it. This radius $r$ is the altitude to the side of length $17$ inside the half-triangle. Write the area of that right half-triangle in two ways: $\\frac{1}{2} \\times 8 \\times 15 = \\frac{1}{2} \\times 17 \\times r$.",
  "Cancel $\\frac{1}{2}$ from both sides to get $8 \\times 15 = 17 \\times r$, multiply $8 \\times 15$, and divide by $17$ to solve for the radius $r$."
 ],
 "remember": "A right triangle's area can be written with the two short sides, or with the long side and its height."
}
]);
