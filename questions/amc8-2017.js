addPaper("amc8-2017", [
{
 "n": 1,
 "topic": "Algebra & Word Problems",
 "q": "Which of the following values is largest?",
 "options": [
  "2 + 0 + 1 + 7",
  "2 * 0 + 1 + 7",
  "2 + 0 * 1 + 7",
  "2 + 0 + 1 * 7",
  "2 * 0 * 1 * 7"
 ],
 "answer": "A",
 "solution": "The values of the expressions are, in order, 10, 8, 9, 9, and 0.",
 "idea": "Times before plus",
 "hints": [
  "What does a 0 do in a product? What does it do in a sum?",
  "In each choice do the multiplication first, then add.",
  "Put a ring around each multiplication. Which choice loses the least?"
 ],
 "steps": [
  "Remember that multiplication ($\\times$) always comes before addition ($+$). For example, in the second expression, $2 \\times 0 + 1 + 7$, evaluate $2 \\times 0 = 0$ first, then add $0 + 1 + 7$.",
  "Apply that same rule to all five choices: compute every multiplication product first (notice how multiplying by $0$ turns that entire product into $0$, while $1 \\times 7 = 7$), and then add the remaining terms.",
  "Compare the five resulting sums and select the expression that produces the greatest value."
 ],
 "remember": "Multiply before you add. Times 0 wipes out, plus 0 changes nothing."
},
{
 "n": 2,
 "topic": "Algebra & Word Problems",
 "q": "Alicia, Brenda, and Colby were the candidates in a recent election for student president. The pie chart shows how the votes were distributed among the three candidates. If Brenda received 36 votes, then how many votes were cast all together?",
 "options": [
  "70",
  "84",
  "100",
  "106",
  "120"
 ],
 "answer": "E",
 "solution": "Observe that 36 votes made up 30% of the total number of votes. Thus 12 votes made up 10% of the total number of votes and therefore there were 120 total votes.",
 "idea": "From part to whole",
 "hints": [
  "What percent did Brenda get?",
  "You know the number for one percent value. Find $10\\%$, then $100\\%$.",
  "Read her part of the chart. How do you get from it to $10\\%$?"
 ],
 "image": "amc8-2017/q2.png",
 "imageWidth": 300,
 "steps": [
  "Read Brenda's slice on the pie chart to find her percentage of the votes: she received $30\\%$ of all votes, which corresponds to $36$ votes.",
  "Use proportional reasoning to find $10\\%$ of the total votes by dividing both the percentage and the vote count by $3$: since $30\\% \\div 3 = 10\\%$, $10\\%$ represents $36 \\div 3 = 12$ votes.",
  "Because the entire pie chart is $100\\%$ ($10$ times $10\\%$), multiply the number of votes for $10\\%$ by $10$ to find the total number of votes cast."
 ],
 "remember": "Know one part? Go to $10\\%$, then to $100\\%$."
},
{
 "n": 3,
 "topic": "Algebra & Word Problems",
 "q": "What is the value of the expression $\\sqrt{16\\sqrt{8\\sqrt{4}}}$?",
 "options": [
  "4",
  "$4\\sqrt{2}$",
  "8",
  "$8\\sqrt{2}$",
  "16"
 ],
 "answer": "C",
 "solution": "Simplifying yields $\\sqrt{16\\sqrt{8\\sqrt{4}}} = \\sqrt{16\\sqrt{16}} = \\sqrt{64} = 8$.",
 "idea": "From the inside out",
 "hints": [
  "Which root can you work out at once?",
  "Begin with the innermost root and go out step by step.",
  "$\\sqrt4$ is? Put it in: $\\sqrt{8 \\times \\ldots}$ is? And again."
 ],
 "steps": [
  "Start with the innermost square root and simplify it first: $\\sqrt{4} = 2$.",
  "Substitute $2$ back into the middle square root to get $\\sqrt{8 \\times 2} = \\sqrt{16}$, and simplify that to $4$.",
  "Substitute $4$ into the outermost radical to form $\\sqrt{16 \\times 4}$, multiply the two numbers inside, and take the final square root."
 ],
 "remember": "For nested roots or brackets, start inside."
},
{
 "n": 4,
 "topic": "Algebra & Word Problems",
 "q": "When 0.000315 is multiplied by 7,928,564 the product is closest to which of the following?",
 "options": [
  "210",
  "240",
  "2,100",
  "2,400",
  "24,000"
 ],
 "answer": "D",
 "solution": "The product may be estimated as $(3 \\times 10^{-4})(8 \\times 10^6) = 24 \\times 10^2 = 2400$.",
 "idea": "Round first",
 "hints": [
  "The choices are far apart. Do you need exact numbers?",
  "Round both numbers to one digit that isn't zero. Then take care of the zeros.",
  "About $0.0003 \\times 8{,}000{,}000$. Move the point in one number and move it back in the other."
 ],
 "steps": [
  "Round each number to one leading digit: $0.000315 \\approx 0.0003 = 3 \\times 10^{-4}$, and $7{,}928{,}564 \\approx 8{,}000{,}000 = 8 \\times 10^{6}$.",
  "Group the leading digits and the powers of $10$ separately: $(3 \\times 8) \\times (10^{-4} \\times 10^{6})$. Simplify the powers of $10$ using $10^{-4} \\times 10^{6} = 10^{6 - 4} = 10^{2} = 100$.",
  "Multiply $3 \\times 8$ and then multiply that product by $100$ to find the closest estimate."
 ],
 "remember": "Making one factor 1000 times bigger and the other 1000 times smaller changes nothing."
},
{
 "n": 5,
 "topic": "Algebra & Word Problems",
 "q": "What is the value of the expression $\\frac{1 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 5 \\cdot 6 \\cdot 7 \\cdot 8}{1 + 2 + 3 + 4 + 5 + 6 + 7 + 8}$?",
 "options": [
  "1020",
  "1120",
  "1220",
  "2240",
  "3360"
 ],
 "answer": "B",
 "solution": "The sum $1 + 2 + 3 + \\dots + 8 = 36$, so the desired quotient is $\\frac{1 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 5 \\cdot 6 \\cdot 7 \\cdot 8}{36} = 4 \\cdot 5 \\cdot 7 \\cdot 8 = 1120$.",
 "idea": "Cancel before you multiply",
 "hints": [
  "Do you want to multiply all the numbers? What is the bottom?",
  "Find the sum below. Then look for factors on top that make the same number.",
  "Add in pairs: $1 + 8, 2 + 7, \\ldots$ Which numbers on top multiply to that sum? Cross them out."
 ],
 "steps": [
  "Find the denominator by pairing numbers from opposite ends: $(1+8) + (2+7) + (3+6) + (4+5) = 9 \\times 4 = 36$.",
  "Rewrite the fraction as $\\frac{1 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 5 \\cdot 6 \\cdot 7 \\cdot 8}{36}$ and notice that $2 \\cdot 3 \\cdot 6 = 36$ in the numerator cancels completely with the denominator $36$.",
  "Multiply the remaining factors left in the numerator—$4 \\times 5 \\times 7 \\times 8$ (tip: group $4 \\times 5 = 20$ first)—to get the final value."
 ],
 "remember": "Cancel first, multiply last."
},
{
 "n": 6,
 "topic": "Geometry & Spatial",
 "q": "If the degree measures of the angles of a triangle are in the ratio 3 : 3 : 4, what is the degree measure of the largest angle of the triangle?",
 "options": [
  "18",
  "36",
  "60",
  "72",
  "90"
 ],
 "answer": "D",
 "solution": "Let the degree measures of the angles be 3x, 3x, and 4x. Then $3x + 3x + 4x = 10x = 180$, so $x = 18$. The largest angle has measure $4 \\times 18 = 72$ degrees.",
 "idea": "Parts of 180",
 "hints": [
  "What do the angles of a triangle add up to?",
  "Count all the parts. Share $180^\\circ$ among them.",
  "How many parts are $3 + 3 + 4$? How big is one? How many parts has the largest angle?"
 ],
 "steps": [
  "Represent the three angles using a scale factor $x$: $3x$, $3x$, and $4x$ (or split the triangle's total degrees into $3 + 3 + 4 = 10$ equal parts).",
  "Set the sum of the angles in a triangle equal to $180^\\circ$: $3x + 3x + 4x = 180$, so $10x = 180$, which gives $x = 18^\\circ$ for each part.",
  "Multiply the value of one part ($18^\\circ$) by $4$ (the largest share in the ratio) to find the degree measure of the largest angle."
 ],
 "remember": "Ratio: value of one part = total ÷ number of parts."
},
{
 "n": 7,
 "topic": "Number Theory & Arithmetic",
 "q": "Let Z be a 6-digit positive integer, such as 247247, whose first three digits are the same as its last three digits taken in the same order. Which of the following numbers must be a factor of Z?",
 "options": [
  "11",
  "19",
  "101",
  "111",
  "1111"
 ],
 "answer": "A",
 "solution": "Assume Z has the form abcabc. Then $Z = 1001 \\times abc = 7 \\times 11 \\times 13 \\times abc$. So 11 must be a factor of Z.",
 "idea": "What does 247247 mean?",
 "hints": [
  "Write it as 247 thousands and 247. How many times 247 is that?",
  "Every such number is the first three digits times the same number. Break that number into factors.",
  "You get $247 \\times 1001$. Does 7 divide 1001? What is left?"
 ],
 "steps": [
  "Express $Z$ using place value and its $3$-digit block $\\overline{abc}$: for example, $247247 = 247000 + 247 = 247 \\times 1000 + 247 \\times 1$.",
  "Factor out $\\overline{abc}$ to see that $Z = \\overline{abc} \\times (1000 + 1) = \\overline{abc} \\times 1001$.",
  "Find the prime factorization of $1001$ (try dividing by $7$ first: $1001 \\div 7 = 143$, then factor $143$ into two primes) to identify which option is guaranteed to be a factor of $Z$."
 ],
 "remember": "abcabc is always abc × 1001, and $1001 = 7 \\times 11 \\times 13$."
},
{
 "n": 8,
 "topic": "Number Theory & Arithmetic",
 "q": "Malcolm wants to visit Isabella after school today and knows the street where she lives but doesn't know her house number. She tells him:<br><br>\"My house number has two digits, and exactly three of the following four statements about it are true.\"<br><br>&nbsp;&nbsp;&nbsp;&nbsp;(1) It is prime.<br>&nbsp;&nbsp;&nbsp;&nbsp;(2) It is even.<br>&nbsp;&nbsp;&nbsp;&nbsp;(3) It is divisible by 7.<br>&nbsp;&nbsp;&nbsp;&nbsp;(4) One of its digits is 9.<br><br>This information allows Malcolm to determine Isabella's house number. What is its units digit?",
 "options": [
  "4",
  "6",
  "7",
  "8",
  "9"
 ],
 "answer": "D",
 "solution": "Statement 1 must be false because there are no two-digit even primes and no two-digit prime divisible by 7. Thus statements 2, 3, and 4 are true, making the number 98, so its units digit is 8.",
 "idea": "Which one is false?",
 "hints": [
  "Exactly one statement is false. Can a two-digit prime be even?",
  "Suppose (1) is true. How many of the others can be true with it?",
  "So which one is false? Now find a number that fits the other three: even, a multiple of 7, with a digit 9."
 ],
 "image": "amc8-2017/q8.png",
 "imageWidth": 300,
 "steps": [
  "Test whether statement (1) (\"It is prime\") can be true. Because $3$ of the $4$ statements are true, if (1) were true, at least one of (2) or (3) would also have to be true.",
  "Check those pairs for a two-digit number: there is no two-digit even prime (only $2$ is an even prime), and there is no two-digit prime divisible by $7$ (only $7$ is). Thus statement (1) must be the false statement, so statements (2), (3), and (4) are all true.",
  "List the two-digit multiples of $7$ that contain a digit $9$ (such as $7 \\times 7 = 49$, $7 \\times 13 = 91$, $7 \\times 14 = \\dots$), pick the one that is also even, and write down its units (ones) digit."
 ],
 "remember": "Find two statements that don't go together. One of them must be the false one."
},
{
 "n": 9,
 "topic": "Counting & Probability",
 "q": "All of Marcy's marbles are blue, red, green, or yellow. One third of her marbles are blue, one fourth of them are red, and six of them are green. What is the smallest number of yellow marbles that Marcy could have?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "5"
 ],
 "answer": "D",
 "solution": "The total number of Marcy's marbles must be a multiple of 12. If she has 24 marbles, 8 are blue, 6 are red, and 6 are green, leaving 4 yellow marbles.",
 "idea": "What must the total be?",
 "hints": [
  "The number of marbles can be divided into thirds and quarters. Which totals are possible?",
  "Try the smallest possible total. Does it have room for all the colours?",
  "For each total: take a third, a quarter and 6. Is anything left for yellow? Go up until it works."
 ],
 "steps": [
  "Since $\\frac{1}{3}$ of the marbles are blue and $\\frac{1}{4}$ are red, the total number of marbles $N$ must be divisible by both $3$ and $4$, so $N$ must be a multiple of $\\text{LCM}(3, 4) = 12$.",
  "Test the smallest multiples of $12$. If $N = 12$, then $\\frac{1}{3}$ of $12$ (blue) plus $\\frac{1}{4}$ of $12$ (red) plus $6$ green marbles already totals $13$, which is greater than $12$ (impossible!).",
  "Move to the next multiple, $N = 24$, compute $\\frac{1}{3}(24)$ for blue and $\\frac{1}{4}(24)$ for red, add the $6$ green marbles, and subtract that sum from $24$ to find the smallest possible number of yellow marbles."
 ],
 "remember": "Whole things only: the total is a common multiple. Test from the smallest."
},
{
 "n": 10,
 "topic": "Counting & Probability",
 "q": "A box contains five cards, numbered 1, 2, 3, 4, and 5. Three cards are selected randomly without replacement from the box. What is the probability that 4 is the largest value selected?",
 "options": [
  "1/10",
  "1/5",
  "3/10",
  "2/5",
  "1/2"
 ],
 "answer": "C",
 "solution": "There are 10 ways to select 3 cards. If 4 is the largest, the remaining 2 cards are chosen from 1, 2, and 3 in 3 ways, giving probability 3/10.",
 "idea": "What are the other two cards?",
 "hints": [
  "If 4 is the largest, which card is not taken? Which one is?",
  "Count all ways to take three cards. Then count the ways where 4 is the largest.",
  "The 4 is in, the 5 is out. From which cards do the other two come? How many pairs are there?"
 ],
 "steps": [
  "Count the total number of ways to pick $3$ cards out of $5$ (order does not matter): $\\binom{5}{3} = \\frac{5 \\times 4}{2 \\times 1} = 10$ possible hands.",
  "For $4$ to be the largest number selected, card $4$ must be in the hand, card $5$ must not be in the hand, and the remaining $2$ cards must be chosen from $\\{1, 2, 3\\}$. List or count all ways to pick $2$ cards from $\\{1, 2, 3\\}$.",
  "Divide the number of favorable hands from Step 2 by the $10$ total hands from Step 1 to get the probability."
 ],
 "remember": "\"Largest is 4\" means: 4 is in and nothing bigger."
},
{
 "n": 11,
 "topic": "Geometry & Spatial",
 "q": "A square-shaped floor is covered with congruent square tiles. If the total number of tiles that lie on the two diagonals is 37, how many tiles cover the floor?",
 "options": [
  "148",
  "324",
  "361",
  "1296",
  "1369"
 ],
 "answer": "C",
 "solution": "If the total number of tiles in the two diagonals is 37, there are 19 tiles on each side. Therefore, the floor is covered by $19 \\times 19 = 361$ tiles.",
 "idea": "The tile in the middle",
 "hints": [
  "Draw a small square, 5 by 5. How many tiles are on the diagonals?",
  "Each diagonal has as many tiles as the side. Is one tile counted twice?",
  "In a 5 by 5 square you get 9. So which side gives 37? Then find all tiles."
 ],
 "steps": [
  "Imagine an $n \\times n$ square grid of tiles. Each of the two diagonals has $n$ tiles.",
  "Notice that $37$ is odd because $n$ is odd and the two diagonals share $1$ center tile. By Inclusion-Exclusion, the total number of tiles on the two diagonals is $n + n - 1 = 2n - 1$. Set $2n - 1 = 37$ and solve for $n$ (add $1$ to $37$, then divide by $2$).",
  "Once you have the side length $n$, compute $n \\times n$ to find the total number of tiles covering the square floor."
 ],
 "remember": "Two diagonals share the middle tile if the side is odd."
},
{
 "n": 12,
 "topic": "Number Theory & Arithmetic",
 "q": "The smallest positive integer greater than 1 that leaves a remainder of 1 when divided by 4, 5, and 6 lies between which of the following pairs of numbers?",
 "options": [
  "2 and 19",
  "20 and 39",
  "40 and 59",
  "60 and 79",
  "80 and 124"
 ],
 "answer": "D",
 "solution": "The least common multiple of 4, 5, and 6 is 60. The number is $60 + 1 = 61$, which lies between 60 and 79.",
 "idea": "Take away the remainder",
 "hints": [
  "What happens if you take 1 away?",
  "Then 4, 5 and 6 all divide it. Find the smallest such number.",
  "List multiples of 6 and test 4 and 5. Then add the 1 again."
 ],
 "steps": [
  "If a number $N$ leaves a remainder of $1$ when divided by $4$, $5$, and $6$, then $N - 1$ must be evenly divisible by $4$, $5$, and $6$ (with remainder $0$).",
  "Find the least common multiple using prime factorizations ($4 = 2^2$, $5 = 5$, $6 = 2 \\times 3$): $\\text{LCM}(4, 5, 6) = 2^2 \\times 3 \\times 5 = 60$. Since $N > 1$, the smallest positive value for $N - 1$ is $60$.",
  "Add $1$ back to $60$ to find $N$, and check which given pair of numbers contains that result."
 ],
 "remember": "Same remainder: subtract it, use the least common multiple, add it."
},
{
 "n": 13,
 "topic": "Algebra & Word Problems",
 "q": "Peter, Emma, and Kyler played chess with each other. Peter won 4 games and lost 2 games. Emma won 3 games and lost 3 games. If Kyler lost 3 games, how many games did he win?",
 "options": [
  "0",
  "1",
  "2",
  "3",
  "4"
 ],
 "answer": "B",
 "solution": "Total wins equal total losses. Total losses = $2 + 3 + 3 = 8$. Peter and Emma won $4 + 3 = 7$ games, so Kyler won 1 game.",
 "idea": "Every win is a loss",
 "hints": [
  "When somebody wins, what happens to the other player?",
  "So all the wins together equal all the losses together.",
  "Add the losses of all three. Add the wins you know. What is missing?"
 ],
 "image": "amc8-2017/q13.png",
 "imageWidth": 300,
 "steps": [
  "In every chess game between two players (with no ties, since only wins and losses are counted), one player earns a win and the other earns a loss, so $\\text{Total Wins} = \\text{Total Losses}$.",
  "Add up the losses of all three players: $2 + 3 + 3 = 8$. Because total wins must equal total losses, the sum of Peter's, Emma's, and Kyler's wins must also be $8$.",
  "Add Peter's and Emma's wins ($4 + 3$) and subtract that sum from $8$ to find how many games Kyler won."
 ],
 "remember": "No draws: total wins = total losses."
},
{
 "n": 14,
 "topic": "Algebra & Word Problems",
 "q": "Chloe and Zoe are both students in Ms. Demeanor's math class. Last night they each solved half of the problems in their homework assignment alone and then solved the other half together. Chloe had correct answers to only 80% of the problems she solved alone, but overall 88% of her answers were correct. Zoe had correct answers to 90% of the problems she solved alone. What was Zoe's overall percentage of correct answers?",
 "options": [
  "89",
  "92",
  "93",
  "96",
  "98"
 ],
 "answer": "C",
 "solution": "Chloe's success rate on the joint half was 96%. Zoe's success rate was 90% alone and 96% together, giving an overall average of 93%.",
 "idea": "The shared half",
 "hints": [
  "Which part of the homework is the same for both girls?",
  "The overall percent is halfway between the two halves. Use Chloe to find the shared half.",
  "Chloe: 80 alone, 88 overall. 88 is in the middle, so what is the other half? Now do it for Zoe."
 ],
 "steps": [
  "Since each student did half the problems alone and half together, her overall percentage is the exact average of those two halves: $\\text{Overall} = \\frac{\\text{Alone} + \\text{Together}}{2}$.",
  "Use Chloe's numbers to find their shared \"Together\" score $T$: $\\frac{80\\% + T}{2} = 88\\%$. Notice $88\\%$ is $8\\%$ higher than $80\\%$, so $T$ must be $8\\%$ higher than $88\\%$ (giving $T = 2 \\times 88\\% - 80\\% = 96\\%$).",
  "Average Zoe's \"Alone\" score ($90\\%$) with the \"Together\" score ($96\\%$) by calculating $\\frac{90\\% + 96\\%}{2}$ to find Zoe's overall percentage."
 ],
 "remember": "If two halves are equally big, the overall result is exactly in the middle."
},
{
 "n": 15,
 "topic": "Algebra & Word Problems",
 "q": "In the arrangement of letters and numerals below, by how many different paths can one spell AMC8? Beginning at the A in the middle, a path allows only moves from one letter to an adjacent (above, below, left, or right, but not diagonal) letter. One example of such a path is traced in picture",
 "options": [
  "8",
  "9",
  "12",
  "24",
  "36"
 ],
 "answer": "D",
 "solution": "Starting at A, there are 4 choices for M, 3 for C, and 2 for 8, yielding $4 \\times 3 \\times 2 = 24$ paths.",
 "idea": "Choices at every step",
 "hints": [
  "How many M's touch the A? By symmetry, are they all alike?",
  "Count the choices at each step and multiply.",
  "From one M, how many C's can you reach? From one C, how many 8's? Check that every C has the same number."
 ],
 "image": "amc8-2017/q15.png",
 "imageWidth": 300,
 "steps": [
  "Start at the center letter $A$ and count how many adjacent $M$'s (up, down, left, or right) you can step to: there are $4$ choices for $M$.",
  "From any chosen $M$, count the adjacent $C$'s you can move to: there are $3$ choices for $C$. From any chosen $C$, count the adjacent $8$'s: there are $2$ choices for $8$.",
  "Use the Multiplication Principle and multiply the number of choices at each step ($4 \\times 3 \\times 2$) to find the total number of distinct paths."
 ],
 "remember": "Count paths by multiplying the choices of each step."
},
{
 "n": 16,
 "topic": "Geometry & Spatial",
 "q": "In right triangle ABC with legs AC = 3 and AB = 4 (hypotenuse BC = 5), choose point D on side BC so that triangle ACD and triangle ABD have equal perimeters. What is the area of triangle ABD?",
 "options": [
  "3/4",
  "3/2",
  "2",
  "12/5",
  "5/2"
 ],
 "answer": "D",
 "solution": "Equal perimeters imply $CD = 3$ and $BD = 2$. The area of triangle ABD is (2/5) of the total area of triangle ABC, which is $(2/5) \\times 6 = 12/5$.",
 "idea": "Take away the common side",
 "hints": [
  "The two small triangles share a side. Which one?",
  "If the perimeters are equal, compare only the sides that are not shared.",
  "$3 + CD = 4 + BD$ and $CD + BD = 5$. Where is D? What part of BC is BD? The same part of the whole area."
 ],
 "image": "amc8-2017/q16.png",
 "imageWidth": 300,
 "steps": [
  "Set the perimeters of $\\triangle ACD$ and $\\triangle ABD$ equal: $AC + CD + AD = AB + BD + AD$. Cancel $AD$ from both sides and substitute $AC = 3$ and $AB = 4$ to get $3 + CD = 4 + BD$, or $CD - BD = 1$.",
  "Because $D$ lies on segment $BC$, we also have $CD + BD = 5$. Solve the pair of equations ($CD + BD = 5$ and $CD - BD = 1$) to get $CD = 3$ and $BD = 2$.",
  "Find the area of the whole right triangle $\\triangle ABC$ ($\\frac{1}{2} \\times 3 \\times 4 = 6$). Since $\\triangle ABD$ and $\\triangle ABC$ share the same height from $A$ to $BC$, multiply the total area $6$ by the base ratio $\\frac{BD}{BC} = \\frac{2}{5}$."
 ],
 "remember": "Triangles with the same height: areas go like the bases."
},
{
 "n": 17,
 "topic": "Algebra & Word Problems",
 "q": "Starting with some gold coins and some empty treasure chests, I tried to put 9 gold coins in each treasure chest, but that left 2 treasure chests empty. So instead I put 6 gold coins in each treasure chest, but then I had 3 gold coins left over. How many gold coins did I have?",
 "options": [
  "9",
  "27",
  "45",
  "63",
  "81"
 ],
 "answer": "C",
 "solution": "Let c be the number of chests. $9(c - 2) = 6c + 3$, yielding $c = 7$ chests and 45 coins.",
 "idea": "What does the change do?",
 "hints": [
  "Think of the chests. In the second try, you take 3 coins out of each full chest. Where do they go?",
  "The coins taken out fill the 2 empty chests with 6 each and leave 3 over.",
  "How many coins must be taken out altogether? At 3 from each chest, how many full chests were there?"
 ],
 "image": "amc8-2017/q17.png",
 "imageWidth": 300,
 "steps": [
  "Let $c$ be the number of treasure chests. Write two expressions for the number of gold coins: $9$ coins in all but $2$ chests gives $9(c - 2)$, while $6$ coins in each of the $c$ chests plus $3$ leftover coins gives $6c + 3$.",
  "Set the two expressions equal: $9(c - 2) = 6c + 3$. Expand to $9c - 18 = 6c + 3$, then add $18$ and subtract $6c$ from both sides to get $3c = 21$, which gives $c = 7$ chests.",
  "Substitute $c = 7$ back into either coin expression (such as $6c + 3$ or $9(c - 2)$) and evaluate to find the number of gold coins."
 ],
 "remember": "Compare the two situations: where do the extra coins go?"
},
{
 "n": 18,
 "topic": "Geometry & Spatial",
 "q": "In the non-convex quadrilateral ABCD, angle BCD is a right angle, AB = 12, BC = 4, CD = 3, and AD = 13. What is the area of quadrilateral ABCD?",
 "options": [
  "12",
  "24",
  "26",
  "30",
  "36"
 ],
 "answer": "B",
 "solution": "Using Pythagorean theorem, $BD = 5$. Triangle ABD has area 30 and triangle BCD has area 6, so the quadrilateral area is $30 - 6 = 24$.",
 "idea": "Draw the missing line",
 "hints": [
  "Which line cuts the shape into triangles that you know?",
  "Draw BD. One triangle has a right angle with sides 3 and 4. Look at the other one.",
  "How long is BD? Now a triangle has sides 5, 12, 13: what is special? Is the small triangle inside or outside?"
 ],
 "image": "amc8-2017/q18.png",
 "imageWidth": 300,
 "steps": [
  "Draw segment $BD$. In right triangle $\\triangle BCD$ with legs $BC = 4$ and $CD = 3$, use the Pythagorean Theorem ($BD = \\sqrt{3^2 + 4^2}$) to find $BD = 5$.",
  "Look at $\\triangle ABD$, which has side lengths $5$, $12$, and $13$. Check that $5^2 + 12^2 = 25 + 144 = 169 = 13^2$, which means $\\angle ABD = 90^\\circ$. Because $ABCD$ is non-convex, $\\triangle BCD$ is cut out from inside $\\triangle ABD$.",
  "Calculate $\\text{Area}(\\triangle ABD) = \\frac{1}{2} \\times 5 \\times 12$ and $\\text{Area}(\\triangle BCD) = \\frac{1}{2} \\times 3 \\times 4$, then subtract the smaller area from the larger area."
 ],
 "remember": "Know 3-4-5 and 5-12-13. If a corner points inward, subtract."
},
{
 "n": 19,
 "topic": "Number Theory & Arithmetic",
 "q": "For any positive integer M, M! denotes the product of integers 1 through M. What is the largest integer n for which $5^n$ is a factor of the sum $98! + 99! + 100!$?",
 "options": [
  "23",
  "24",
  "25",
  "26",
  "27"
 ],
 "answer": "D",
 "solution": "Factoring gives $98! \\times 100^2$. The exponent of 5 in 98! is 22, and in $100^2$ is 4, totaling $22 + 4 = 26$.",
 "idea": "Take out what is common",
 "hints": [
  "$99! = 99 \\times 98!$. What do all three parts have in common?",
  "Take 98! out and add what is left in the bracket. Then count the fives.",
  "In the bracket: $1 + 99 + 99 \\times 100$. For 98!: how many multiples of 5 are there up to 98? Which ones give two fives?"
 ],
 "steps": [
  "Factor out the smallest factorial, $98!$, from all three terms: since $99! = 99 \\times 98!$ and $100! = 100 \\times 99 \\times 98!$, the sum becomes $98!(1 + 99 + 100 \\times 99)$.",
  "Simplify inside the parentheses: $1 + 99 = 100$, so $100 + 100 \\times 99 = 100 \\times (1 + 99) = 100^2$. Next, count how many factors of $5$ divide $98!$ using Legendre's Formula: $\\lfloor \\frac{98}{5} \\rfloor + \\lfloor \\frac{98}{25} \\rfloor = 19 + 3 = 22$.",
  "Rewrite $100^2 = (2^2 \\times 5^2)^2$ to find how many extra factors of $5$ are in $100^2$, and add that exponent to $22$ to get $n$."
 ],
 "remember": "Count fives: one for each multiple of 5 and one more for each multiple of 25."
},
{
 "n": 20,
 "topic": "Counting & Probability",
 "q": "An integer between 1000 and 9999, inclusive, is chosen at random. What is the probability that it is an odd integer whose digits are all distinct?",
 "options": [
  "14/75",
  "56/225",
  "107/400",
  "7/25",
  "9/25"
 ],
 "answer": "B",
 "solution": "There are 2240 such integers out of 9000 total integers, giving a probability of 56/225.",
 "idea": "Difficult places first",
 "hints": [
  "Which two places have a rule?",
  "Fill the units place first, then the first digit, then the two in the middle.",
  "Odd digit at the end: how many? First digit: not 0 and not used. Then how many are left for each middle place? Divide by all four-digit numbers."
 ],
 "steps": [
  "Count all $4$-digit integers from $1000$ to $9999$ inclusive: $9999 - 1000 + 1 = 9000$.",
  "Count the $4$-digit odd integers with all distinct digits by filling the most restricted digits first: the units digit must be odd ($1, 3, 5, 7, 9 \\Rightarrow 5$ choices); the thousands digit cannot be $0$ and cannot match the units digit ($8$ choices); the hundreds digit can be $0$ but cannot match the first two chosen digits ($8$ choices); and the tens digit cannot match the three digits already used ($7$ choices).",
  "Multiply $5 \\times 8 \\times 8 \\times 7$ to get the count of favorable integers, divide by $9000$, and simplify the fraction to lowest terms."
 ],
 "remember": "Fill the places with rules first. Four-digit numbers: there are 9000."
},
{
 "n": 21,
 "topic": "Algebra & Word Problems",
 "q": "Suppose a, b, and c are nonzero real numbers, and $a + b + c = 0$. What are the possible value(s) for $\\frac{a}{|a|} + \\frac{b}{|b|} + \\frac{c}{|c|} + \\frac{abc}{|abc|}$?",
 "options": [
  "0",
  "1 and -1",
  "2 and -2",
  "0, 2, and -2",
  "0, 1, and -1"
 ],
 "answer": "A",
 "solution": "Checking cases where numbers are positive or negative due to $a + b + c = 0$ always results in a sum of 0.",
 "idea": "Only the signs count",
 "hints": [
  "What is $\\frac{5}{\\lvert 5\\rvert}$? And $\\frac{-5}{\\lvert -5\\rvert}$?",
  "Each part is just 1 or −1. If the sum is 0, can all three have the same sign?",
  "Case 1: two positive, one negative. Case 2: one positive, two negative. What is the sign of the product in each case?"
 ],
 "steps": [
  "Recall that for any nonzero number $x$, $\\frac{x}{|x|} = 1$ if $x > 0$ and $\\frac{x}{|x|} = -1$ if $x < 0$.",
  "Since $a + b + c = 0$ and none of $a, b, c$ is $0$, they cannot all have the same sign (all positive would sum to $> 0$, all negative to $< 0$). That leaves only two cases:\n  - **Case 1:** Two numbers are positive and one is negative (making the product $abc$ negative).\n  - **Case 2:** One number is positive and two are negative (making the product $abc$ positive).",
  "Replace each fraction in $\\frac{a}{|a|} + \\frac{b}{|b|} + \\frac{c}{|c|} + \\frac{abc}{|abc|}$ with $+1$ or $-1$ for each case and compute the sum."
 ],
 "remember": "A number divided by its size gives only its sign."
},
{
 "n": 22,
 "topic": "Geometry & Spatial",
 "q": "In right triangle ABC, AC = 12, BC = 5, and angle C is a right angle. A semicircle is inscribed in the triangle as shown. What is the radius of the semicircle?",
 "options": [
  "7/6",
  "13/5",
  "59/18",
  "10/3",
  "60/13"
 ],
 "answer": "D",
 "solution": "Using area partitioning: $Area(ABC) = 30 = \\frac{5}{2}r + \\frac{13}{2}r = 9r$, which gives $r = 10/3$.",
 "idea": "Cut through the centre",
 "hints": [
  "Join the centre of the half circle to the corner B. What do you get?",
  "There are two triangles. In both the radius is a height.",
  "Find the long side with 5 and 12. The two small areas together make the whole area: bases 5 and 13, height $r$."
 ],
 "image": "amc8-2017/q22.png",
 "imageWidth": 300,
 "steps": [
  "Use the Pythagorean Theorem to find the hypotenuse: $AB = \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13$, and find the area of right triangle $\\triangle ABC$: $\\text{Area} = \\frac{1}{2} \\times 12 \\times 5 = 30$.",
  "Let $O$ be the center of the semicircle on $AC$ and $r$ be its radius. Because the semicircle is tangent to $BC$ at $C$ and tangent to $AB$, drawing segment $OB$ splits $\\triangle ABC$ into $\\triangle OBC$ (base $BC = 5$, height $r$) and $\\triangle OBA$ (base $AB = 13$, height $r$).",
  "Write the total area equation $\\frac{1}{2}(5)r + \\frac{1}{2}(13)r = 30$, combine the $r$ terms on the left side, and divide $30$ by the resulting coefficient to solve for $r$."
 ],
 "remember": "If a circle touches sides, use the radius as a height and add areas."
},
{
 "n": 23,
 "topic": "Algebra & Word Problems",
 "q": "Each day for four days, Linda traveled for one hour at a speed that resulted in her traveling one mile in an integer number of minutes. Each day after the first, her speed decreased so that the number of minutes to travel one mile increased by 5 minutes. Each of the four days, her distance traveled was an integer number of miles. What was the total number of miles for the four trips?",
 "options": [
  "10",
  "15",
  "25",
  "50",
  "82"
 ],
 "answer": "C",
 "solution": "The only sequence of factors of 60 with common difference 5 is 5, 10, 15, 20. Total distance is $12 + 6 + 4 + 3 = 25$ miles.",
 "idea": "Divide 60",
 "hints": [
  "She drives 60 minutes. If one mile takes 6 minutes, how many miles is that?",
  "The minutes for one mile must divide 60. And they go up by 5 each day.",
  "List the numbers that divide 60. Find four of them with steps of 5. Then find the miles for each day."
 ],
 "steps": [
  "In $1$ hour ($60$ minutes), if it takes $m$ minutes to travel $1$ mile, Linda travels $\\frac{60}{m}$ miles. Because her distance each day is an integer number of miles, $m$ must be a factor of $60$.",
  "List all factors of $60$: $1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60$. Find the only group of four factors that increase by $5$ minutes each day ($m, m+5, m+10, m+15$), which is $5, 10, 15, 20$.",
  "Divide $60$ by each of the four times ($5, 10, 15, 20$) to find the miles traveled on each of the four days, and add those four distances together."
 ],
 "remember": "Whole miles in one hour: the minutes for a mile divide 60."
},
{
 "n": 24,
 "topic": "Algebra & Word Problems",
 "q": "Mrs. Sanders has three grandchildren who call her every 3, 4, and 5 days respectively. All three called her on December 31, 2016. On how many days during the next year did she not receive a phone call from any of her grandchildren?",
 "options": [
  "78",
  "80",
  "144",
  "146",
  "152"
 ],
 "answer": "D",
 "solution": "Using inclusion-exclusion over 60-day cycles for the year 2017 (365 days), the total number of days without any call is 146.",
 "idea": "Find the block that repeats",
 "hints": [
  "After how many days do all three call on the same day again?",
  "Count the days without a call in one such block. Then see how many blocks are in a year.",
  "In 60 days: mark multiples of 3, 4 and 5. Count what isn't marked. For the few days left at the end of the year, check one by one."
 ],
 "image": "amc8-2017/q24.png",
 "imageWidth": 300,
 "steps": [
  "Note that $2017$ has $365$ days (Days $1$ through $365$ starting Jan 1). Because $\\text{LCM}(3, 4, 5) = 60$, the calling pattern repeats every $60$ days, and $365 = 6 \\times 60 + 5$ (six full $60$-day cycles plus Days $361$ to $365$).",
  "Count how many days in one $60$-day cycle (Days $1$ to $60$) she receives *at least one* call using Inclusion-Exclusion: add individual callers ($\\frac{60}{3} + \\frac{60}{4} + \\frac{60}{5} = 20 + 15 + 12 = 47$), subtract double-overlaps ($\\frac{60}{12} + \\frac{60}{15} + \\frac{60}{20} = 5 + 4 + 3 = 12$), and add back the triple-overlap ($\\frac{60}{60} = 1$). That gives $47 - 12 + 1 = 36$ call days, leaving $60 - 36 = 24$ no-call days per $60$-day cycle.",
  "Multiply $24$ no-call days by $6$ full cycles, then check the remaining $5$ days (which match Days $1$ to $5$ of the cycle: check which of $1, 2, 3, 4, 5$ are not divisible by $3$, $4$, or $5$) and add those extra no-call days to your product."
 ],
 "remember": "Repeating events: study one full cycle, then the days left over."
},
{
 "n": 25,
 "topic": "Geometry & Spatial",
 "q": "In the figure shown, US and UT are line segments each of length 2, and measure of angle TUS = 60 degrees. Arcs TR and SR are each one-sixth of a circle with radius 2. What is the area of the region shown?",
 "options": [
  "$3\\sqrt{3} - \\pi$",
  "$4\\sqrt{3} - \\frac{4\\pi}{3}$",
  "$2\\sqrt{3}$",
  "$4\\sqrt{3} - \\frac{2\\pi}{3}$",
  "$4 + \\frac{4\\pi}{3}$"
 ],
 "answer": "B",
 "solution": "The area is the equilateral triangle area minus two 60-degree circular sectors: $(\\frac{\\sqrt{3}}{4} \\times 4^2) - 2(\\frac{1}{6} \\times \\pi \\times 2^2) = 4\\sqrt{3} - \\frac{4\\pi}{3}$.",
 "idea": "Complete the triangle",
 "hints": [
  "Make the lines US and UT longer. What large shape appears?",
  "The region is a big triangle minus two pieces of circles.",
  "The circle centres are the other corners of the big triangle. How long is its side? What part of a circle is each piece?"
 ],
 "image": "amc8-2017/q25.png",
 "imageWidth": 300,
 "steps": [
  "Extend segments $UT$ and $US$ past $T$ and $S$ to the centers $P$ and $Q$ of the two circular arcs $TR$ and $SR$. Because each arc has radius $2$, $TP = 2$ and $SQ = 2$, forming an equilateral triangle $\\triangle UPQ$ with side length $s = 2 + 2 = 4$.",
  "Compute the area of equilateral triangle $\\triangle UPQ$ using $\\frac{\\sqrt{3}}{4}s^2$ with $s = 4$, and compute the area of the two circular sectors inside $\\triangle UPQ$: each sector is $\\frac{1}{6}$ of a circle of radius $r = 2$, so each has area $\\frac{1}{6}\\pi r^2 = \\frac{1}{6}\\pi(2^2)$.",
  "Subtract the combined area of the two sectors from the area of $\\triangle UPQ$ and simplify the fractions."
 ],
 "remember": "If a shape has curved-in sides, find the centres of the circles and complete the figure."
}
]);
