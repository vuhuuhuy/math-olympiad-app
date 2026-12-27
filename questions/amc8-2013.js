addPaper("amc8-2013", [
{
 "n": 1,
 "topic": "Number Theory & Arithmetic",
 "q": "Danica wants to arrange her model cars in rows with exactly 6 cars in each row. She now has 23 model cars. What is the smallest number of additional cars she must buy in order to be able to arrange her cars in this way?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "5"
 ],
 "answer": "A",
 "solution": "The smallest multiple of 6 that is at least 23 is 24, so Danica must buy 1 additional car.",
 "idea": "The next multiple",
 "hints": [
  "Which numbers of cars can be put in rows of 6?",
  "Find the first multiple of 6 that is not less than 23.",
  "Say the 6 times table. Where is 23? How many are missing?"
 ],
 "steps": [
  "Divide the $23$ cars Danica already has by $6$ cars per row: $23 \\div 6 = 3$ with a remainder of $5$.",
  "Since $3$ full rows only hold $6 \\times 3 = 18$ cars, she needs enough cars to complete $4$ full rows: $6 \\times 4 = 24$.",
  "Subtract the $23$ cars she currently owns from $24$ to find the smallest number of additional cars she must buy."
 ],
 "remember": "\"Full rows\" means a multiple. Go up to the next one."
},
{
 "n": 2,
 "topic": "Algebra & Word Problems",
 "q": "A sign at the fish market says, \"50% off, today only: half-pound packages for just \\$3 per package.\" What is the regular price for a full pound of fish, in dollars?",
 "options": [
  "6",
  "9",
  "10",
  "12",
  "15"
 ],
 "answer": "D",
 "solution": "A half-pound package costs \\$3 at the sale price, so it would cost \\$6 at the regular price. A whole pound would cost \\$12 at the regular price.",
 "idea": "Undo the sale, then double",
 "hints": [
  "Is \\$3 the normal price? And is it for a full pound?",
  "Two things to change: half price to full price, and half a pound to one pound.",
  "What does half a pound cost without the sale? How many half pounds make a pound?"
 ],
 "steps": [
  "A $50\\%$ discount means the $\\$3$ sale price is half of the regular price, so double $\\$3$ to find the regular price of a half-pound package: $\\$3 \\times 2 = \\$6$.",
  "A full pound of fish is made up of two half-pound packages ($1 = \\frac{1}{2} + \\frac{1}{2}$).",
  "Multiply the regular price of one half-pound package ($\\$6$) by $2$ to get the regular price for a full pound."
 ],
 "remember": "Do one change at a time, and check that you have done them all."
},
{
 "n": 3,
 "topic": "Algebra & Word Problems",
 "q": "What is the value of $4 \\cdot (-1 + 2 - 3 + 4 - 5 + 6 - 7 + \\dots + 1000)$?",
 "options": [
  "-10",
  "0",
  "1",
  "500",
  "2000"
 ],
 "answer": "E",
 "solution": "Inside the parentheses are 500 pairs of numbers, each with a sum of 1. Therefore the expression equals $4 \\cdot 500 = 2000$.",
 "idea": "Make pairs",
 "hints": [
  "Look at $-1 + 2$, then $-3 + 4$. What do you see?",
  "Group the numbers in pairs. All the pairs have the same sum.",
  "How many pairs are there up to 1000? Don't forget the 4 in front."
 ],
 "steps": [
  "Group the numbers inside the parentheses into consecutive pairs from left to right: $(-1 + 2) + (-3 + 4) + (-5 + 6) + \\dots + (-999 + 1000)$.",
  "Each pair adds up to $-1 + 2 = 1$. Since there are $1000$ numbers in total, there are $1000 \\div 2 = 500$ pairs, so the entire sum inside the parentheses equals $500 \\times 1 = 500$.",
  "Multiply the sum inside the parentheses ($500$) by the $4$ in front of the parentheses."
 ],
 "remember": "In long sums with plus and minus, look for equal pairs."
},
{
 "n": 4,
 "topic": "Algebra & Word Problems",
 "q": "Eight friends ate at a restaurant and agreed to share the bill equally. Because Judi forgot her money, each of her seven friends paid an extra \\$2.50 to cover her portion of the total bill. What was the total bill?",
 "options": [
  "\\$120",
  "\\$128",
  "\\$140",
  "\\$144",
  "\\$160"
 ],
 "answer": "C",
 "solution": "Judi's share of the bill was $7(\\$2.50) = \\$17.50$, so the total bill was $8(\\$17.50) = \\$140$.",
 "idea": "What did Judi's part cost?",
 "hints": [
  "What do the seven extra payments pay for?",
  "The extra money together is one share. The bill is made of equal shares.",
  "Find $7 \\times \\$2.50$. How many shares does the whole bill have? Not seven!"
 ],
 "steps": [
  "Multiply the extra $\\$2.50$ paid by each of the $7$ friends to find the total amount they paid to cover Judi's portion: $7 \\times \\$2.50 = \\$17.50$.",
  "Because all $8$ friends agreed to share the bill equally, this $\\$17.50$ equals one person's equal share of the bill.",
  "Multiply one person's share ($\\$17.50$) by all $8$ friends to calculate the total bill."
 ],
 "remember": "Find one share, then multiply by all the people."
},
{
 "n": 5,
 "topic": "Algebra & Word Problems",
 "q": "Hammie is in the $6^{th}$ grade and weighs 106 pounds. His quadruplet sisters are tiny babies and weigh 5, 5, 6, and 8 pounds. Which is greater, the average (mean) weight of these five children or the median weight, and by how many pounds?",
 "options": [
  "median, by 60",
  "median, by 20",
  "average, by 5",
  "average, by 15",
  "average, by 20"
 ],
 "answer": "E",
 "solution": "The total weight is 130 pounds, so the average is 26 pounds. The median is 6 pounds, so the average is greater by 20 pounds.",
 "idea": "One very big number",
 "hints": [
  "Which value is far from the others? Which measure feels it more?",
  "Mean = total ÷ 5. Median = the middle one when ordered.",
  "Add the five weights and divide. Write them in order and take the third. Compare."
 ],
 "steps": [
  "Add all five weights together ($5 + 5 + 6 + 8 + 106 = 130\\text{ pounds}$) and divide by $5$ to find the average (mean): $130 \\div 5 = 26\\text{ pounds}$.",
  "List the five weights in order from smallest to largest ($5, 5, 6, 8, 106$) and identify the middle ($3\\text{rd}$) value, which gives a median of $6\\text{ pounds}$.",
  "Compare the mean ($26$) and the median ($6$) to determine which is greater, then subtract the smaller value from the larger value to find the difference in pounds."
 ],
 "remember": "One very big value pulls the mean up, but not the median."
},
{
 "n": 6,
 "topic": "Algebra & Word Problems",
 "q": "The number in each box below is the product of the numbers in the two boxes that touch it in the row above. For example, $30 = 6 \\times 5$. What is the missing number in the top row?",
 "options": [
  "2",
  "3",
  "4",
  "5",
  "6"
 ],
 "answer": "C",
 "solution": "The product of the two numbers in the second row is 600, so the missing number in that row is $600 / 30 = 20$. The missing number in the top row is $20 / 5 = 4$.",
 "idea": "Work from the bottom up",
 "hints": [
  "Which boxes do you know near the bottom?",
  "To go up, do the opposite of multiplying.",
  "30 times what gives 600? This number is a product too. One of its factors is 5."
 ],
 "image": "amc8-2013/q6.png",
 "imageWidth": 300,
 "steps": [
  "Look at the bottom box ($600$) and the known box touching it from the second row ($30$). Divide $600$ by $30$ to find the missing number in the second row: $600 \\div 30 = 20$.",
  "That second-row number ($20$) must be the product of the two top-row boxes touching it—one of which is $5$ and the other is the missing number.",
  "Divide $20$ by $5$ to find the missing number in the top row."
 ],
 "remember": "Going back through a product means dividing."
},
{
 "n": 7,
 "topic": "Algebra & Word Problems",
 "q": "Trey and his mom stopped at a railroad crossing to let a train pass. As the train began to pass, Trey counted 6 cars in the first 10 seconds. It took the train 2 minutes and 45 seconds to clear the crossing at a constant speed. Which of the following was the most likely number of cars in the train?",
 "options": [
  "60",
  "80",
  "100",
  "120",
  "140"
 ],
 "answer": "C",
 "solution": "Using proportion, in 165 seconds the number of cars is $N = (6/10) \\times 165 = 99$, which is approximately 100 cars.",
 "idea": "Seconds for all",
 "hints": [
  "Which time unit is easiest here?",
  "Change the whole time into seconds. How many groups of 10 seconds is it?",
  "2 minutes 45 seconds is how many seconds? Each 10 seconds bring 6 cars. The answer is a round number near your result."
 ],
 "image": "amc8-2013/q7.png",
 "imageWidth": 300,
 "steps": [
  "Convert the total time it took the train to pass into seconds: $2\\text{ minutes and }45\\text{ seconds} = (2 \\times 60) + 45 = 165\\text{ seconds}$.",
  "Use the constant rate of $6$ cars per $10$ seconds to estimate the number of cars in $165$ seconds: $\\frac{6}{10} \\times 165 = 99$.",
  "Compare $99$ with the given answer choices and choose the round number closest to it."
 ],
 "remember": "Same unit first, then count the groups."
},
{
 "n": 8,
 "topic": "Counting & Probability",
 "q": "A fair coin is tossed 3 times. What is the probability of at least two consecutive heads?",
 "options": [
  "$\\frac{1}{8}$",
  "$\\frac{1}{4}$",
  "$\\frac{3}{8}$",
  "$\\frac{1}{2}$",
  "$\\frac{3}{4}$"
 ],
 "answer": "C",
 "solution": "Out of 8 possible outcomes, HHH, HHT, and THH have at least 2 consecutive heads, giving a probability of $3/8$.",
 "idea": "List all eight",
 "hints": [
  "What can happen with three coins? Write it all down.",
  "Make the list in order: HHH, HHT, HTH, and so on. Then mark the good ones.",
  "\"Consecutive\" means next to each other. Is HTH good?"
 ],
 "steps": [
  "Find the total number of possible coin-toss outcomes for $3$ tosses ($2 \\times 2 \\times 2 = 8$) and list them all systematically: $HHH, HHT, HTH, HTT, THH, THT, TTH, TTT$.",
  "Check each of the $8$ outcomes and count how many have at least two $H$'s right next to each other (the first two tosses are $HH$, the last two tosses are $HH$, or all three are $HHH$).",
  "Write the probability as a fraction with your count of favorable outcomes in the numerator and $8$ in the denominator."
 ],
 "remember": "With few outcomes, a full list is the safest way."
},
{
 "n": 9,
 "topic": "Algebra & Word Problems",
 "q": "The Incredible Hulk can double the distance he jumps with each succeeding jump. If his first jump is 1 meter, the second jump is 2 meters, the third jump is 4 meters, and so on, then on which jump will he first be able to jump more than 1 kilometer?",
 "options": [
  "$9^{th}$",
  "$10^{th}$",
  "$11^{th}$",
  "$12^{th}$",
  "$13^{th}$"
 ],
 "answer": "C",
 "solution": "On the $11^{th}$ jump, the distance is $2^{10} = 1024$ meters, which exceeds 1 kilometer.",
 "idea": "Keep doubling",
 "hints": [
  "How many metres is one kilometre?",
  "Write the jumps in a row and number them. Stop at the first one over 1000.",
  "1, 2, 4, 8, … Write the number of the jump above each. Be careful: jump 1 is 1 metre."
 ],
 "steps": [
  "Convert $1\\text{ kilometer}$ into meters: $1\\text{ km} = 1000\\text{ meters}$. Notice that the jump distances follow powers of $2$: Jump $1$ is $1\\text{ m}$, Jump $2$ is $2\\text{ m}$, Jump $3$ is $4\\text{ m}$, and so on.",
  "Keep doubling the jump distance until you first exceed $1000\\text{ meters}$: $8, 16, 32, 64, 128, 256, 512, 1024$.",
  "Count along your list ($1\\text{st}$ jump $= 1$, $2\\text{nd}$ jump $= 2$, $3\\text{rd}$ jump $= 4$, etc.) to find which jump number reaches $1024\\text{ meters}$."
 ],
 "remember": "Number your list, so you don't miscount by one."
},
{
 "n": 10,
 "topic": "Number Theory & Arithmetic",
 "q": "What is the ratio of the least common multiple of 180 and 594 to the greatest common factor of 180 and 594?",
 "options": [
  "110",
  "165",
  "330",
  "625",
  "660"
 ],
 "answer": "C",
 "solution": "The ratio simplifies to $(2^2 \\cdot 3^3 \\cdot 5 \\cdot 11) / (2 \\cdot 3^2) = 2 \\cdot 3 \\cdot 5 \\cdot 11 = 330$.",
 "idea": "Use the primes",
 "hints": [
  "Break both numbers into primes. Which do they share?",
  "The greatest common factor takes the shared primes. The least common multiple takes all primes that are needed.",
  "Write both as products of primes. When you divide LCM by GCF, what cancels? What is left?"
 ],
 "steps": [
  "Write both numbers as products of prime factors: $180 = 2^2 \\times 3^2 \\times 5$ and $594 = 2 \\times 3^3 \\times 11$.",
  "Build the $\\text{LCM}$ using the highest power of each prime ($2^2 \\times 3^3 \\times 5 \\times 11$) and the $\\text{GCF}$ using the lowest power of shared primes ($2^1 \\times 3^2$).",
  "Simplify the ratio $\\frac{\\text{LCM}}{\\text{GCF}} = \\frac{2^2 \\times 3^3 \\times 5 \\times 11}{2 \\times 3^2}$ by canceling common prime factors, then multiply the remaining factors together."
 ],
 "remember": "LCM ÷ GCF is just the primes the two numbers don't share."
},
{
 "n": 11,
 "topic": "Algebra & Word Problems",
 "q": "Ted's grandfather used his treadmill on 3 days this week. He went 2 miles each day at varying speeds on Monday (5 mph), Wednesday (3 mph), and Friday (4 mph). If Grandfather had always walked at 4 miles per hour, how many minutes less would he have spent on the treadmill?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "5"
 ],
 "answer": "D",
 "solution": "Actual time spent was $24 + 40 + 30 = 94$ minutes. At a constant 4 mph, it would take 90 minutes, saving 4 minutes.",
 "idea": "Minutes for each day",
 "hints": [
  "How long does it take to walk 2 miles at each speed?",
  "Time = distance ÷ speed. Change to minutes at once.",
  "At 5 miles an hour, 1 mile takes 12 minutes. How long is 1 mile at 3, and at 4? Compare each day with the 4 mph day."
 ],
 "image": "amc8-2013/q11.png",
 "imageWidth": 300,
 "steps": [
  "Convert each $2\\text{-mile}$ walk into minutes using $\\text{Time} = \\frac{\\text{Distance}}{\\text{Speed}} \\times 60$: Monday took $\\frac{2}{5} \\times 60 = 24\\text{ min}$, Wednesday took $\\frac{2}{3} \\times 60 = 40\\text{ min}$, and Friday took $\\frac{2}{4} \\times 60 = 30\\text{ min}$.",
  "Add his actual walking times ($24 + 40 + 30 = 94\\text{ minutes}$), then calculate the time to walk all $2 \\times 3 = 6\\text{ miles}$ at a steady $4\\text{ mph}$: $\\frac{6}{4} \\times 60 = 90\\text{ minutes}$.",
  "Subtract the steady-speed time ($90\\text{ minutes}$) from his actual total time ($94\\text{ minutes}$) to find how many minutes less he would have spent."
 ],
 "remember": "Find the minutes for one mile: 60 ÷ speed."
},
{
 "n": 12,
 "topic": "Algebra & Word Problems",
 "q": "At the 2013 Winnebago County Fair a vendor is offering a 'fair special' on sandals. If you buy one pair of sandals at the regular price of &#36;50, you get a second pair at a 40% discount, and a third pair at half the regular price. Javier took advantage of the 'fair special' to buy three pairs of sandals. What percentage of the &#36;150 regular price did he save?",
 "options": [
  "25",
  "30",
  "33",
  "40",
  "45"
 ],
 "answer": "B",
 "solution": "Javier spent &#36;50 on the first pair, &#36;30 on the second pair, and &#36;25 on the third pair, for a total of &#36;105. This is a savings of &#36;45 off the &#36;150 list price, which is 30% off.",
 "idea": "Add up the savings",
 "hints": [
  "How many dollars does he save on each pair?",
  "Look only at the savings. Then compare them with \\$150.",
  "First pair: nothing. Second: $40\\%$ of 50. Third: half of 50. Put the sum over 150."
 ],
 "image": "amc8-2013/q12.png",
 "imageWidth": 300,
 "steps": [
  "Find how many dollars Javier saved on each pair: $\\$0$ on the first pair, $40\\%$ of $\\$50 = 0.40 \\times \\$50 = \\$20$ on the second pair, and half of $\\$50 = \\$25$ on the third pair.",
  "Add the savings across all three pairs to find his total dollar savings: $\\$0 + \\$20 + \\$25 = \\$45$.",
  "Divide the total savings ($\\$45$) by the regular price of three pairs ($\\$150$) and multiply by $100\\%$ to find the percentage saved."
 ],
 "remember": "Percent saved = money saved ÷ regular price."
},
{
 "n": 13,
 "topic": "Number Theory & Arithmetic",
 "q": "When Clara totaled her scores, she inadvertently reversed the units digit and the tens digit of one score. By which of the following might her incorrect sum have differed from the correct one?",
 "options": [
  "45",
  "46",
  "47",
  "48",
  "49"
 ],
 "answer": "A",
 "solution": "Reversing two digits changes the sum by a multiple of 9. Among the choices, 45 is a possible difference.",
 "idea": "Try an example",
 "hints": [
  "Take 52 and turn it around. What is the difference?",
  "Try two or three more numbers. What do all the differences have in common?",
  "Look at 83 and 38, or 41 and 14. In which times table are the differences?"
 ],
 "steps": [
  "Represent the original two-digit score with tens digit $t$ and units digit $u$ as $10t + u$, and the reversed-digit score as $10u + t$.",
  "Subtract one from the other to find how much the sum changes: $(10t + u) - (10u + t) = 9t - 9u = 9(t - u)$. This shows the difference must always be a multiple of $9$.",
  "Test the given answer choices for divisibility by $9$ and choose the one that is a multiple of $9$."
 ],
 "remember": "Swapping two digits always changes a number by a multiple of 9."
},
{
 "n": 14,
 "topic": "Counting & Probability",
 "q": "Abe holds 1 green and 1 red jelly bean. Bea holds 1 green, 1 yellow, and 2 red jelly beans. Each randomly picks a jelly bean to show the other. What is the probability that the colors match?",
 "options": [
  "$\\frac{1}{4}$",
  "$\\frac{1}{3}$",
  "$\\frac{3}{8}$",
  "$\\frac{1}{2}$",
  "$\\frac{2}{3}$"
 ],
 "answer": "C",
 "solution": "Out of 8 equally likely pairings, only 3 result in matching colors, giving a probability of $3/8$.",
 "idea": "Colour by colour",
 "hints": [
  "Which colours can match? Does Abe have yellow?",
  "Find the chance of \"both green\" and of \"both red\". Then add them.",
  "Abe: green is 1 of 2. Bea: green is 1 of 4. Multiply. Then do the same with red."
 ],
 "image": "amc8-2013/q14.png",
 "imageWidth": 300,
 "steps": [
  "Note that Abe has $2$ jelly beans ($1$ green, $1$ red) and Bea has $1 + 1 + 2 = 4$ jelly beans ($1$ green, $1$ yellow, $2$ red). The only colors they can both match on are green or red.",
  "Find the probability of matching each color: both pick green with probability $\\frac{1}{2} \\times \\frac{1}{4} = \\frac{1}{8}$, and both pick red with probability $\\frac{1}{2} \\times \\frac{2}{4} = \\frac{2}{8}$.",
  "Add the two matching probabilities ($\\frac{1}{8} + \\frac{2}{8}$) together to get the total probability that the colors match."
 ],
 "remember": "\"Both\" means multiply. \"This or that\" means add."
},
{
 "n": 15,
 "topic": "Algebra & Word Problems",
 "q": "If $3^p + 3^4 = 90$, $2^r + 44 = 76$, and $5^3 + 6^s = 1421$, what is the product of p, r, and s?",
 "options": [
  "27",
  "40",
  "50",
  "70",
  "90"
 ],
 "answer": "B",
 "solution": "Solving the equations gives $p = 2$, $r = 5$, and $s = 4$. Their product is $2 \\times 5 \\times 4 = 40$.",
 "idea": "One at a time",
 "hints": [
  "These are three separate puzzles. Which is the easiest?",
  "Work out the known power, subtract, and ask which power is left.",
  "$3^4 = 81$, so what is $3^p$? Do the same with $2^r$ and $6^s$. Read the question: what do you do with the three numbers?"
 ],
 "steps": [
  "Evaluate the known powers ($3^4 = 81$ and $5^3 = 125$) and isolate each unknown power: $3^p = 90 - 81 = 9$, $2^r = 76 - 44 = 32$, and $6^s = 1421 - 125 = 1296$.",
  "Match each power to find the exponents: $3^2 = 9$ gives $p = 2$, $2^5 = 32$ gives $r = 5$, and $6^4 = 1296$ gives $s = 4$.",
  "Multiply the three values $p \\times r \\times s$ ($2 \\times 5 \\times 4$) together."
 ],
 "remember": "Find the unknown power first, then write down the powers until you reach it."
},
{
 "n": 16,
 "topic": "Algebra & Word Problems",
 "q": "A number of students from Fibonacci Middle School are taking part in a community service project. The ratio of $8^{th}$-graders to $6^{th}$-graders is 5:3, and the ratio of $8^{th}$-graders to $7^{th}$-graders is 8:5. What is the smallest number of students that could be participating in the project?",
 "options": [
  "16",
  "40",
  "55",
  "79",
  "89"
 ],
 "answer": "E",
 "solution": "Using 40 as the number of $8^{th}$-graders, there are $24$ sixth-graders and $25$ seventh-graders, totaling $40 + 24 + 25 = 89$ students.",
 "idea": "The 8th graders are in both",
 "hints": [
  "Which grade appears in both ratios?",
  "Make the number of 8th graders the same in both ratios.",
  "It must be a multiple of 5 and of 8. Make both ratios bigger until they match, then add all three grades."
 ],
 "steps": [
  "Since the number of $8^{th}$-graders appears in both ratios ($5:3$ and $8:5$), it must be a multiple of both $5$ and $8$. Find $\\text{LCM}(5, 8) = 40$.",
  "Scale both ratios so the $8^{th}$-graders equal $40$: multiply $5:3$ by $8$ to get $40:24$ (so $24$ sixth-graders), and multiply $8:5$ by $5$ to get $40:25$ (so $25$ seventh-graders).",
  "Add the smallest integer counts for all three grades ($40 + 24 + 25$) to find the minimum number of participating students."
 ],
 "remember": "To join two ratios, make the shared part equal."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "The sum of six consecutive positive integers is 2013. What is the largest of these six integers?",
 "options": [
  "335",
  "338",
  "340",
  "345",
  "350"
 ],
 "answer": "B",
 "solution": "The average of the six integers is $2013 / 6 = 335.5$, making the numbers $333$ through $338$.",
 "idea": "Look at the middle",
 "hints": [
  "What is the average of the six numbers?",
  "With six numbers in a row, the average lies between the third and the fourth.",
  "Divide 2013 by 6. Which whole numbers are just below and just above? Count on to the sixth."
 ],
 "steps": [
  "Divide the sum by $6$ to find the average of the six consecutive integers: $2013 \\div 6 = 335.5$.",
  "Because there are $6$ consecutive integers (an even count), their average $335.5$ lies halfway between the $3\\text{rd}$ integer ($335$) and the $4\\text{th}$ integer ($336$).",
  "Count up two more consecutive integers past the $4\\text{th}$ integer ($336$) to reach the $6\\text{th}$ and largest integer."
 ],
 "remember": "The average of numbers in a row is in the middle."
},
{
 "n": 18,
 "topic": "Geometry & Spatial",
 "q": "Isabella uses one-foot cubical blocks to build a rectangular fort that is 12 feet long, 10 feet wide, and 5 feet high. The floor and the four walls are all one foot thick. How many blocks does the fort contain?",
 "options": [
  "204",
  "280",
  "320",
  "340",
  "600"
 ],
 "answer": "B",
 "solution": "Total outer volume is 600 cubic feet and inner empty volume is 320 cubic feet, leaving $600 - 320 = 280$ blocks.",
 "idea": "Solid minus empty",
 "hints": [
  "Imagine the fort is a full block. What is missing inside?",
  "Blocks = whole block − empty room. Which walls make the room smaller?",
  "Length and width lose 1 at each end. The height loses only the floor, because there is no roof. How big is the room?"
 ],
 "image": "amc8-2013/q18.png",
 "imageWidth": 300,
 "steps": [
  "Compute the total outer volume of the rectangular prism: $12 \\times 10 \\times 5 = 600\\text{ cubic feet}$.",
  "Find the dimensions of the hollow interior: subtract $1\\text{ foot}$ from each end for the walls to get inner length $12 - 2 = 10\\text{ ft}$ and inner width $10 - 2 = 8\\text{ ft}$, and subtract $1\\text{ foot}$ only for the floor (no roof) to get inner height $5 - 1 = 4\\text{ ft}$. Multiply to find the empty inner volume: $10 \\times 8 \\times 4 = 320\\text{ cubic feet}$.",
  "Subtract the empty inner volume ($320$) from the outer volume ($600$) to find how many $1\\text{-foot}$ blocks form the fort."
 ],
 "remember": "Think: is there something on both sides or only on one side?"
},
{
 "n": 19,
 "topic": "Algebra & Word Problems",
 "q": "Bridget, Cassie and Hannah talk about their test scores. Hannah shows her test to Bridget and Cassie, but Bridget and Cassie don't show theirs to anyone. Cassie says, \"I didn't get the lowest score,\" and Bridget adds, \"I didn't get the highest score.\" What is the ranking of the three girls from highest to lowest?",
 "options": [
  "Hannah, Cassie, Bridget",
  "Hannah, Bridget, Cassie",
  "Cassie, Bridget, Hannah",
  "Cassie, Hannah, Bridget",
  "Bridget, Cassie, Hannah"
 ],
 "answer": "D",
 "solution": "Cassie and Bridget have seen only Hannah's score. Cassie can be sure that she is not the lowest only if she scored more than Hannah. Bridget can be sure that she is not the highest only if she scored less than Hannah. So the order from highest to lowest is Cassie, Hannah, Bridget.",
 "idea": "What does each one know?",
 "hints": [
  "Whose score can the others see? Only that one!",
  "Each girl can compare herself only with Hannah. So what do Cassie and Bridget know?",
  "Cassie is sure that she isn't last. So is she above or below Hannah? Do the same for Bridget."
 ],
 "steps": [
  "Everybody has seen only Hannah's test. So Cassie and Bridget can compare themselves only with Hannah.",
  "Cassie is sure she is not the lowest, so she beat Hannah. Bridget is sure she is not the highest, so Hannah beat her.",
  "Put the three names in order."
 ],
 "remember": "In talking puzzles, ask what each person can see."
},
{
 "n": 20,
 "topic": "Geometry & Spatial",
 "q": "A $1 \\times 2$ rectangle is inscribed in a semicircle with the longer side on the diameter. What is the area of the semicircle?",
 "options": [
  "$\\frac{\\pi}{2}$",
  "$\\frac{2\\pi}{3}$",
  "$\\pi$",
  "$\\frac{4\\pi}{3}$",
  "$\\frac{5\\pi}{3}$"
 ],
 "answer": "C",
 "solution": "By the Pythagorean Theorem, the radius of the semicircle is $\\sqrt{2}$, so its area is $\\pi(\\sqrt{2})^2 / 2 = \\pi$.",
 "idea": "Draw a radius to the corner",
 "hints": [
  "Where is the centre of the circle? How far is it from the ends of the long side?",
  "Draw a line from the centre to an upper corner of the rectangle. This line is a radius.",
  "You have a right triangle. Its short sides are half of 2 and the height 1. Find $r^2$. You don't need $r$ itself."
 ],
 "steps": [
  "By symmetry, the center of the semicircle's diameter sits at the midpoint of the rectangle's longer side (length $2$), splitting that base into two halves of length $2 \\div 2 = 1$.",
  "Draw a radius $r$ from the center of the semicircle to one of the rectangle's upper corners. This creates a right triangle with horizontal leg $1$ and vertical leg $1$, so by the Pythagorean Theorem, $r^2 = 1^2 + 1^2 = 2$.",
  "Plug $r^2 = 2$ into the semicircle area formula $\\text{Area} = \\frac{1}{2}\\pi r^2$ and simplify."
 ],
 "remember": "If a corner lies on the circle, draw the radius to it."
},
{
 "n": 21,
 "topic": "Algebra & Word Problems",
 "q": "Samantha lives 2 blocks west and 1 block south of the southwest corner of City Park. Her school is 2 blocks east and 2 blocks north of the northeast corner of City Park. On school days she rides her bike on streets to the southwest corner of the park, takes a diagonal path through the park to the northeast corner, and then rides on streets to school. If her route is as short as possible, how many different routes can she take?",
 "options": [
  "3",
  "6",
  "9",
  "12",
  "18"
 ],
 "answer": "E",
 "solution": "From home to the park she rides 2 blocks east and 1 block north. The block north can come first, second or third: $3$ ways. Through the park there is $1$ way. From the park to school she rides 2 blocks east and 2 blocks north: $6$ ways (EENN, ENEN, ENNE, NEEN, NENE, NNEE). Together $3 \\times 1 \\times 6 = 18$ routes.",
 "idea": "Three parts of the way",
 "hints": [
  "The way has three parts. Which ones?",
  "Count the routes for the part before the park and for the part after it. Then multiply.",
  "Write at each corner the number of ways to get there. It is the sum of the numbers from the two corners before."
 ],
 "steps": [
  "Break Samantha's shortest route into three parts: navigating the grid to the park entrance, taking the single diagonal shortcut across City Park, and navigating the grid from the park exit to her destination.",
  "Count the shortest grid paths for each stage (by adding path counts at grid corners or using combinations): there are $3$ shortest routes to the park entrance ($1$ step one way and $2$ the other, $\\binom{3}{1} = 3$), $1$ diagonal path through the park, and $6$ shortest routes from the park exit to the end ($2$ steps one way and $2$ the other, $\\binom{4}{2} = 6$).",
  "Use the Multiplication Principle by multiplying the number of choices for the first grid section ($3$) by the number of choices for the second grid section ($6$)."
 ],
 "remember": "Count routes by writing numbers at the corners. Parts one after the other multiply."
},
{
 "n": 22,
 "topic": "Algebra & Word Problems",
 "q": "Toothpicks are used to make a grid that is 60 toothpicks long and 32 toothpicks high. How many toothpicks are used altogether?",
 "options": [
  "1920",
  "1952",
  "1980",
  "2013",
  "3932"
 ],
 "answer": "E",
 "solution": "The grid requires $(61 \\times 32) + (33 \\times 60) = 3932$ toothpicks.",
 "idea": "Rows and columns",
 "hints": [
  "Draw a small grid, 3 long and 2 high. How many lines go across?",
  "Count the lying toothpicks and the standing ones separately. There is one more line than squares.",
  "How many lines lie across if the grid is 32 high? How many toothpicks are in each? Then the standing ones."
 ],
 "image": "amc8-2013/q22.png",
 "imageWidth": 300,
 "steps": [
  "Count horizontal and vertical toothpicks separately. A grid $32$ squares high needs $32 + 1 = 33$ horizontal lines, each $60$ toothpicks long, giving $33 \\times 60 = 1980$ horizontal toothpicks.",
  "Similarly, a grid $60$ squares long needs $60 + 1 = 61$ vertical lines, each $32$ toothpicks high, giving $61 \\times 32 = 1952$ vertical toothpicks.",
  "Add the horizontal toothpicks ($1980$) and vertical toothpicks ($1952$) together to get the total number of toothpicks used."
 ],
 "remember": "A grid with $n$ squares has $n + 1$ lines."
},
{
 "n": 23,
 "topic": "Geometry & Spatial",
 "q": "Angle ABC of $\\triangle ABC$ is a right angle. The sides of $\\triangle ABC$ are diameters of semicircles. The semicircle area on $AB$ is $8\\pi$ and arc length on $AC$ is $8.5\\pi$. What is the radius of the semicircle on $BC$?",
 "options": [
  "7",
  "7.5",
  "8",
  "8.5",
  "9"
 ],
 "answer": "B",
 "solution": "Sides are $AB = 8$ and $AC = 17$. By Pythagorean theorem, $BC = 15$, making its radius $7.5$.",
 "idea": "From circles to sides",
 "hints": [
  "Every side is a diameter. Which two sides can you find?",
  "AB from the area, AC from the arc. Then use the right angle.",
  "A semicircle with area $8\\pi$: what is $r^2$? The arc is $\\pi r$: what is $r$? Double both to get the sides. In the end, halve again."
 ],
 "image": "amc8-2013/q23.png",
 "imageWidth": 300,
 "steps": [
  "Use the semicircle area formula $\\frac{1}{2}\\pi r^2 = 8\\pi$ on $AB$ to get $r^2 = 16$, so $r = 4$ and diameter $AB = 2 \\times 4 = 8$.",
  "Use the semicircle arc length formula $\\pi r = 8.5\\pi$ on $AC$ to get $r = 8.5$, so hypotenuse $AC = 2 \\times 8.5 = 17$. Apply the Pythagorean Theorem ($AB^2 + BC^2 = AC^2$): $8^2 + BC^2 = 17^2 \\implies BC^2 = 289 - 64 = 225$, giving $BC = 15$.",
  "Since $BC$ ($15$) is the diameter of its semicircle, divide $15$ by $2$ to find its radius."
 ],
 "remember": "Watch out: radius or diameter? Use Pythagoras with the sides."
},
{
 "n": 24,
 "topic": "Geometry & Spatial",
 "q": "Squares ABCD, EFGH, and GHIJ are equal in area. Points C and D are midpoints of IH and HE. What is the ratio of the area of the shaded pentagon AJICB to the sum of the areas of the three squares?",
 "options": [
  "$\\frac{1}{4}$",
  "$\\frac{7}{24}$",
  "$\\frac{1}{3}$",
  "$\\frac{3}{8}$",
  "$\\frac{5}{12}$"
 ],
 "answer": "C",
 "solution": "The total area of the three squares is 3 and the shaded area is 1, giving a ratio of $1/3$.",
 "idea": "Choose an easy side",
 "hints": [
  "Only the ratio is asked. Which side length gives easy midpoints?",
  "Let the side be 2. Find a big triangle or rectangle around the pentagon.",
  "Make a large right triangle with the corner outside. What are its two short sides? Which rectangle is too much?"
 ],
 "image": "amc8-2013/q24.png",
 "imageWidth": 300,
 "steps": [
  "Because the question asks for a ratio, set the side length of each of the three equal squares to $2$. Then each square has area $2 \\times 2 = 4$, and the sum of the areas of all three squares is $3 \\times 4 = 12$.",
  "Extend side $AB$ past $B$ and side $JI$ past $I$ to meet at a right-angle corner $K$, forming right triangle $AKJ$ with base $AK = 2 + 1 = 3$ and height $KJ = 2 + 2 = 4$, which has area $\\frac{1}{2} \\times 3 \\times 4 = 6$. Remove the unshaded $1 \\times 2$ corner rectangle $BKIC$ (area $1 \\times 2 = 2$) to find the area of pentagon $AJICB$: $6 - 2 = 4$.",
  "Form the ratio $\\frac{\\text{Area of } AJICB}{\\text{Total area of 3 squares}} = \\frac{4}{12}$ and simplify the fraction to lowest terms."
 ],
 "remember": "Choose numbers for the lengths, make the shape bigger to something easy, then subtract."
},
{
 "n": 25,
 "topic": "Geometry & Spatial",
 "q": "A ball with diameter 4 inches starts at point A to roll along the track comprised of 3 semicircular arcs with radii $R_1 = 100$, $R_2 = 60$, and $R_3 = 80$ inches. What is the distance the center of the ball travels from A to B?",
 "options": [
  "$238\\pi$",
  "$240\\pi$",
  "$260\\pi$",
  "$280\\pi$",
  "$500\\pi$"
 ],
 "answer": "A",
 "solution": "The center of the ball rolls through semicircles of radii $98$, $62$, and $78$ inches, yielding a total path length of $\\pi(98 + 62 + 78) = 238\\pi$.",
 "idea": "Follow the centre",
 "hints": [
  "Where is the centre of the ball? How far from the track?",
  "The centre moves on half circles too, but with another radius.",
  "If the ball rolls inside a bend, is its path shorter or longer than the track? And when it rolls over the top of a bend? The difference is the ball's radius."
 ],
 "image": "amc8-2013/q25.png",
 "imageWidth": 300,
 "steps": [
  "Divide the ball's diameter by $2$ to find its radius: $r_{\\text{ball}} = 4 \\div 2 = 2\\text{ inches}$.",
  "As the ball rolls, its center stays $2\\text{ inches}$ away from the track: for the two inward-curving (concave) arcs of radii $100$ and $80$, the center traces smaller semicircles of radii $100 - 2 = 98\\text{ in}$ and $80 - 2 = 78\\text{ in}$; for the middle outward-curving (convex) arc of radius $60$, it traces a larger semicircle of radius $60 + 2 = 62\\text{ in}$. Using the semicircle arc length $\\pi R$, the three distances are $98\\pi$, $62\\pi$, and $78\\pi$.",
  "Add the three semicircle arc lengths ($98\\pi + 62\\pi + 78\\pi$) together to find the total distance the center travels."
 ],
 "remember": "The centre of a rolling ball stays one radius away from the track."
}
]);
