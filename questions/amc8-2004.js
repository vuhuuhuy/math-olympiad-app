addPaper("amc8-2004", [
{
 "n": 1,
 "topic": "Algebra & Word Problems",
 "q": "On a map, a 12-centimeter length represents 72 kilometers. How many kilometers does a 17-centimeter length represent?",
 "options": [
  "6",
  "102",
  "204",
  "864",
  "1224"
 ],
 "answer": "B",
 "solution": "If 12 centimeters represents 72 kilometers, then 1 centimeter represents $72 / 12 = 6\\text{ kilometers}$. A 17-centimeter length represents $17 \\times 6 = 102\\text{ kilometers}$.",
 "idea": "Find what 1 cm means",
 "hints": [
  "12 cm stands for 72 km. What does just 1 cm stand for?",
  "Go down to one unit first, then up to what you need.",
  "Divide to get the kilometres for 1 cm. Then think of 17 of them."
 ],
 "steps": [
  "Find out how many kilometers $1\\text{ cm}$ on the map represents by dividing the distance by the map length: $72 \\div 12 = 6\\text{ km per cm}$.",
  "Since each centimeter on the map stands for $6\\text{ km}$, a $17\\text{ cm}$ length represents $17$ times that unit distance.",
  "Multiply the unit rate ($6\\text{ km/cm}$) by $17\\text{ cm}$ to find the total number of kilometers."
 ],
 "remember": "Find the value of one, then multiply."
},
{
 "n": 2,
 "topic": "Algebra & Word Problems",
 "q": "How many different four-digit numbers can be formed by rearranging the four digits in 2004?",
 "options": [
  "4",
  "6",
  "16",
  "24",
  "81"
 ],
 "answer": "B",
 "solution": "To form a four-digit number using the digits 2, 0, 0, and 4, the thousands digit must be 2 or 4. If the thousands digit is 2, the remaining digits (0, 0, 4) can be arranged in 3 ways: 2004, 2040, 2400. If the thousands digit is 4, the remaining digits (0, 0, 2) can also be arranged in 3 ways: 4002, 4020, 4200. Thus, there are $3 + 3 = 6$ possible numbers.",
 "idea": "Don't start with 0",
 "hints": [
  "Which digits can be at the front of a four-digit number?",
  "Make two cases, by the first digit. In each case, only one digit left is not 0.",
  "If it starts with 2, where can the 4 go? Then do the same with 4 at the front."
 ],
 "steps": [
  "Remember that a four-digit number cannot start with $0$, so the thousands digit must be either $2$ or $4$. Split the problem into two cases based on the first digit.",
  "In Case 1 (starting with $2$), you have the digits $0, 0, 4$ left for the last three places; count how many distinct arrangements exist by choosing where the $4$ goes (such as $2004, 2040, \\dots$). In Case 2 (starting with $4$), you have $0, 0, 2$ left to arrange in the last three places.",
  "List and count the valid numbers in Case 1 and Case 2, then add the counts from both cases together."
 ],
 "remember": "Decide the first digit first. When digits repeat, count the places of the different one."
},
{
 "n": 3,
 "topic": "Algebra & Word Problems",
 "q": "Twelve friends met for dinner at Oscar's Overstuffed Oyster House, and each ordered one meal. The portions were so large, there was enough food for 18 people. If they share, how many meals should they have ordered to have just enough food for the 12 of them?",
 "options": [
  "8",
  "9",
  "10",
  "15",
  "18"
 ],
 "answer": "A",
 "solution": "If 12 meals feed 18 people, each meal feeds $18 / 12 = 1.5$ people. To feed 12 people, they should have ordered $12 / 1.5 = 8$ meals.",
 "idea": "Use the ratio",
 "hints": [
  "12 meals feed 18 people. Does one meal feed more or less than one person?",
  "Look for a smaller group: how many meals feed 6 people, or 3 people?",
  "Simplify \"12 meals for 18 people\". Then build up to 12 people."
 ],
 "steps": [
  "Find out how many people $1$ meal can feed by dividing the number of people fed by the number of meals ordered: $18 \\div 12 = \\frac{3}{2} = 1.5\\text{ people per meal}$.",
  "You want just enough food for $12$ people, where each meal feeds $1.5$ people, so set up the division $12 \\div 1.5$ (or use the equivalent proportion $\\frac{12}{18} = \\frac{x}{12}$).",
  "Divide $12$ by $1.5$ (or solve the proportion for $x$) to find the exact number of meals they should have ordered."
 ],
 "remember": "Simplify the ratio first, then scale it up."
},
{
 "n": 4,
 "topic": "Counting & Probability",
 "q": "Ms. Hamilton's eighth-grade class wants to participate in the annual three-person-team basketball tournament. Lance, Sally, Joy and Fred are chosen for the team. In how many ways can the three starters be chosen?",
 "options": [
  "2",
  "4",
  "6",
  "8",
  "10"
 ],
 "answer": "B",
 "solution": "Choosing 3 starters out of 4 players is equivalent to choosing 1 alternate out of 4 players. Since any of the 4 players can be the alternate, there are 4 ways to select the starting team.",
 "idea": "Choose who stays out",
 "hints": [
  "Four players, three places. How many players do not start?",
  "Choosing 3 to play is the same as choosing the one who sits out.",
  "How many people could be the one who sits out?"
 ],
 "steps": [
  "Instead of picking $3$ starters out of the $4$ players (Lance, Sally, Joy, and Fred), notice that every choice of $3$ starters leaves out exactly $1$ player as the alternate.",
  "Each different choice of the $1$ player sitting out creates a unique group of $3$ starters, so the number of ways to pick $3$ starters equals the number of ways to pick $1$ alternate from the $4$ players.",
  "Count how many different players could be chosen as that single alternate to find the total number of starting lineups."
 ],
 "remember": "If you choose almost everyone, count the ones left out instead."
},
{
 "n": 5,
 "topic": "Algebra & Word Problems",
 "q": "Ms. Hamilton's eighth-grade class wants to participate in the annual three-person-team basketball tournament. The losing team of each game is eliminated from the tournament. If sixteen teams compete, how many games will be played to determine the winner?",
 "options": [
  "4",
  "7",
  "8",
  "15",
  "16"
 ],
 "answer": "D",
 "solution": "In a single-elimination tournament, each game eliminates exactly 1 team. To eliminate 15 teams and leave 1 winner out of 16 teams, 15 games must be played.",
 "idea": "Every game has one loser",
 "hints": [
  "What happens to the losing team in each game?",
  "Don't draw the whole tournament. Count the losers instead.",
  "At the end, how many teams have never lost? So how many teams must lose? How many teams go out in one game?"
 ],
 "steps": [
  "Notice that in every single game played, there is $1$ winner and $1$ loser, and the losing team is immediately eliminated from the tournament.",
  "Start with $16$ teams. At the end of the tournament, only $1$ champion remains undefeated, which means $16 - 1$ teams had to be eliminated along the way.",
  "Since each game eliminates exactly $1$ team, compute $16 - 1$ to find the total number of games played."
 ],
 "remember": "In a knock-out contest, one game sends one team home."
},
{
 "n": 6,
 "topic": "Algebra & Word Problems",
 "q": "Ms. Hamilton's eighth-grade class wants to participate in the annual three-person-team basketball tournament. After Sally takes 20 shots, she has made 55% of her shots. After she takes 5 more shots, she raises her percentage to 56%. How many of the last 5 shots did she make?",
 "options": [
  "1",
  "2",
  "3",
  "4",
  "5"
 ],
 "answer": "C",
 "solution": "In her first 20 shots, Sally made $0.55 \\times 20 = 11$ shots. After 25 total shots, she made $0.56 \\times 25 = 14$ shots. Therefore, she made $14 - 11 = 3$ of the last 5 shots.",
 "idea": "From percent to number",
 "hints": [
  "You can't work with $55\\%$ and $56\\%$ directly. How many shots are they?",
  "Change each percent into a number of shots. The total number of shots is different in the two cases.",
  "Find $55\\%$ of 20. How many shots has she taken after 5 more? Find $56\\%$ of that."
 ],
 "steps": [
  "Calculate how many shots Sally made in her first $20$ attempts: $55\\% \\times 20 = 0.55 \\times 20 = 11$ shots made.",
  "After taking $5$ more shots, she has taken $20 + 5 = 25$ shots in total. Find her new total number of made shots by calculating $56\\% \\times 25 = \\frac{56}{100} \\times 25$.",
  "Subtract the $11$ shots she made in the first $20$ attempts from her new total made shots after $25$ attempts."
 ],
 "remember": "Percents of different totals can't be subtracted. Change them to numbers first."
},
{
 "n": 7,
 "topic": "Algebra & Word Problems",
 "q": "An athlete's target heart rate, in beats per minute, is 80% of the theoretical maximum heart rate. The maximum heart rate is found by subtracting the athlete's age, in years, from 220. To the nearest whole number, what is the target heart rate of an athlete who is 26 years old?",
 "options": [
  "134",
  "155",
  "176",
  "194",
  "243"
 ],
 "answer": "B",
 "solution": "The maximum heart rate for a 26-year-old is $220 - 26 = 194$ beats per minute. The target heart rate is $0.80 \\times 194 = 155.2$, which rounds to 155.",
 "idea": "Do it in order",
 "hints": [
  "There are two steps in the rule. Which one comes first?",
  "First subtract to get the maximum. Then take the percent of that answer.",
  "Find the maximum for age 26. A quick way to $80\\%$: find $10\\%$ and take 8 of them. Round at the very end."
 ],
 "steps": [
  "Find the theoretical maximum heart rate for a $26$-year-old athlete by subtracting their age from $220$: $220 - 26 = 194$ beats per minute.",
  "The target heart rate is $80\\%$ of this maximum heart rate, which translates to the multiplication $0.80 \\times 194$ (or $\\frac{4}{5} \\times 194$).",
  "Calculate $0.80 \\times 194$ and round the decimal result to the nearest whole number."
 ],
 "remember": "Follow the steps in the order of the story, and round only at the end."
},
{
 "n": 8,
 "topic": "Algebra & Word Problems",
 "q": "Find the number of two-digit positive integers whose digits total 7.",
 "options": [
  "6",
  "7",
  "8",
  "9",
  "10"
 ],
 "answer": "B",
 "solution": "The two-digit numbers whose digits sum to 7 are 16, 25, 34, 43, 52, 61, and 70. There are 7 such numbers.",
 "idea": "List in order",
 "hints": [
  "Which two-digit number with digit sum 7 is the smallest?",
  "Go through the tens digit from small to large. The other digit is then fixed.",
  "Write the number for tens digit 1, then 2, and so on. Where do you have to stop? Can the units digit be 0?"
 ],
 "steps": [
  "Write a two-digit number as $\\overline{AB}$, where $A$ is the tens digit and $B$ is the units digit. Since it is a two-digit positive integer, $A$ must be at least $1$, and $A + B = 7$.",
  "List the valid pairs $(A, B)$ in order starting from the smallest possible tens digit $A = 1$ (giving $16$) up to the largest possible tens digit $A = 7$ (giving $70$, since $B = 0$ is allowed in the units place).",
  "Count every number in your complete list from $16$ up to $70$."
 ],
 "remember": "List in order so that you can see nothing is missing."
},
{
 "n": 9,
 "topic": "Algebra & Word Problems",
 "q": "The average of the five numbers in a list is 54. The average of the first two numbers is 48. What is the average of the last three numbers?",
 "options": [
  "55",
  "56",
  "57",
  "58",
  "59"
 ],
 "answer": "D",
 "solution": "The sum of all five numbers is $5 \\times 54 = 270$. The sum of the first two numbers is $2 \\times 48 = 96$, so the sum of the last three numbers is $270 - 96 = 174$. The average of the last three numbers is $174 / 3 = 58$.",
 "idea": "Turn averages into totals",
 "hints": [
  "Can you find the total of all five numbers?",
  "Average × how many = total. Subtract totals, not averages.",
  "Find the total of all five and the total of the first two. What is left belongs to how many numbers?"
 ],
 "steps": [
  "Use $\\text{Sum} = \\text{Average} \\times \\text{Count}$ to find the total sum of all $5$ numbers: $5 \\times 54 = 270$.",
  "Find the sum of the first $2$ numbers in the same way: $2 \\times 48 = 96$. Subtract this from the total sum to get the sum of the last $3$ numbers: $270 - 96 = 174$.",
  "Divide the sum of the last three numbers ($174$) by $3$ to find their average."
 ],
 "remember": "Change averages to totals, add or subtract, then divide again."
},
{
 "n": 10,
 "topic": "Algebra & Word Problems",
 "q": "Handy Aaron helped a neighbor $1\\frac{1}{4}$ hours on Monday, 50 minutes on Tuesday, from 8:20 to 10:45 on Wednesday morning, and a half-hour on Friday. He is paid \\$3 per hour. How much did he earn for the week?",
 "options": [
  "\\$8",
  "\\$9",
  "\\$10",
  "\\$12",
  "\\$15"
 ],
 "answer": "E",
 "solution": "Convert Aaron's work time to minutes:\nMonday: $1\\frac{1}{4}\\text{ hours} = 75\\text{ minutes}$\nTuesday: 50 minutes\nWednesday: 8:20 to 10:45 = 2 hours 25 minutes = 145 minutes\nFriday: $\\frac{1}{2}\\text{ hour} = 30\\text{ minutes}$\nTotal time = $75 + 50 + 145 + 30 = 300\\text{ minutes} = 5\\text{ hours}$.\nEarnings = $5 \\times \\$3 = \\$15$.",
 "idea": "One unit for all",
 "hints": [
  "The times are in different forms. Which unit fits all of them?",
  "Change everything to minutes, add, and change back to hours at the end.",
  "How many minutes from 8:20 to 10:45? Count to 9:20, then 10:20, then the rest."
 ],
 "steps": [
  "Convert each day's work time into minutes so they are easy to add: Monday is $1\\frac{1}{4}\\text{ hours} = 75\\text{ minutes}$, Tuesday is $50\\text{ minutes}$, Wednesday ($8:20$ to $10:45$) is $2\\text{ hours } 25\\text{ minutes} = 145\\text{ minutes}$, and Friday ($\\frac{1}{2}\\text{ hour}$) is $30\\text{ minutes}$.",
  "Add all four durations together ($75 + 50 + 145 + 30$) to get the total minutes worked, then divide that total by $60$ to convert it back into hours.",
  "Multiply the total number of hours worked by Aaron's hourly pay rate of \\$3 to find his total earnings."
 ],
 "remember": "Change to one unit before you add. For times of day, count up in steps."
},
{
 "n": 11,
 "topic": "Algebra & Word Problems",
 "q": "The numbers -2, 4, 6, 9 and 12 are rearranged according to these rules:\n1. The largest isn't first, but it is in one of the first three places.\n2. The smallest isn't last, but it is in one of the last three places.\n3. The median isn't first or last.\nWhat is the average of the first and last numbers?",
 "options": [
  "3.5",
  "5",
  "6.5",
  "7.5",
  "8"
 ],
 "answer": "C",
 "solution": "The largest number is 12, the smallest is -2, and the median is 6. By Rule 1, 12 is in position 2 or 3. By Rule 2, -2 is in position 3 or 4. By Rule 3, 6 is in position 2, 3, or 4. Thus, the three middle positions (2, 3, 4) are occupied by 12, -2, and 6 in some order. This leaves 4 and 9 to occupy the first and last positions. The average of the first and last numbers is $(4 + 9) / 2 = 6.5$.",
 "idea": "Which numbers can be at the ends?",
 "hints": [
  "You only need the first and the last number. Which ones are not allowed there?",
  "Go through the rules: each one says that some number can't be first or last.",
  "Which numbers are the largest, the smallest and the median? Where must these three go? Who is left for the ends?"
 ],
 "steps": [
  "Identify the three key numbers in the set $\\{-2, 4, 6, 9, 12\\}$: the largest is $12$, the smallest is $-2$, and the median (middle value when sorted) is $6$.",
  "Check which of positions $1, 2, 3, 4, 5$ each key number can occupy. Rule 1 puts $12$ in position $2$ or $3$; Rule 2 puts $-2$ in position $3$ or $4$; Rule 3 puts $6$ in position $2$, $3$, or $4$. Notice that all three of $12$, $-2$, and $6$ must occupy the middle three positions ($2$, $3$, and $4$).",
  "That leaves only the remaining two numbers, $4$ and $9$, for the first and last positions. Calculate their average using $\\frac{4 + 9}{2}$."
 ],
 "remember": "Ask only for what you need. Here the rules fill the middle and leave the ends."
},
{
 "n": 12,
 "topic": "Algebra & Word Problems",
 "q": "Niki usually leaves her cell phone on. If her cell phone is on but she is not actually using it, the battery will last for 24 hours. If she is using it constantly, the battery will last for only 3 hours. Since the last recharge, her phone has been on 9 hours, and during that time she has used it for 60 minutes. If she doesn't talk any more but leaves the phone on, how many more hours will the battery last?",
 "options": [
  "7",
  "8",
  "11",
  "14",
  "15"
 ],
 "answer": "B",
 "solution": "Talking for 60 minutes (1 hour) uses $1/3$ of the battery capacity. Leaving the phone on for 8 hours without talking uses $8/24 = 1/3$ of the battery capacity. Total battery used is $1/3 + 1/3 = 2/3$. The remaining $1/3$ of the battery capacity will last $\\frac{1}{3} \\times 24 = 8\\text{ hours}$ of standby time.",
 "idea": "Think of the battery as fractions",
 "hints": [
  "If a full battery lasts 3 hours of talking, what part does one hour use?",
  "Split the 9 hours into talking and not talking. Find the part of the battery each one used.",
  "What part does 1 hour of talking use? What part do the other hours use? How much battery is left?"
 ],
 "steps": [
  "Split the $9$ hours the phone has been on into talking time and standby time: she talked for $60\\text{ minutes} = 1\\text{ hour}$, and left it on without using it for $9 - 1 = 8\\text{ hours}$.",
  "Calculate the fraction of battery used by each activity: $1\\text{ hour}$ of talking uses $\\frac{1}{3}$ of the battery, and $8\\text{ hours}$ of standby uses $\\frac{8}{24} = \\frac{1}{3}$ of the battery. Add these to find the total fraction used ($\\frac{1}{3} + \\frac{1}{3} = \\frac{2}{3}$), then subtract from $1$ to find the fraction of battery remaining.",
  "Multiply the remaining fraction of the battery by the $24$-hour standby battery life to find how many more hours it will last."
 ],
 "remember": "If something is used up in $n$ hours, one hour uses $\\frac1n$ of it."
},
{
 "n": 13,
 "topic": "Algebra & Word Problems",
 "q": "Amy, Bill and Celine are friends with different ages. Exactly one of the following statements is true.\nI. Bill is the oldest.\nII. Amy is not the oldest.\nIII. Celine is not the youngest.\nRank the friends from the oldest to the youngest.",
 "options": [
  "Bill, Amy, Celine",
  "Amy, Bill, Celine",
  "Celine, Amy, Bill",
  "Celine, Bill, Amy",
  "Amy, Celine, Bill"
 ],
 "answer": "E",
 "solution": "If Statement I were true (Bill is oldest), then Statement II (Amy is not oldest) would also be true, giving two true statements. Thus, Statement I is false (Bill is not oldest). If Statement II were true (Amy is not oldest), Celine would have to be oldest, making Statement III (Celine is not youngest) also true, which again gives two true statements. Thus, Statement II is false, meaning Amy IS the oldest. Therefore, Statement III must be the single true statement: Celine is not the youngest. The order from oldest to youngest is Amy, Celine, Bill.",
 "idea": "Suppose each one is true",
 "hints": [
  "Exactly one statement is true. What happens if you suppose it is statement I?",
  "Test the statements one by one. If you get a second true statement, that case is impossible.",
  "If Bill is the oldest, is Amy the oldest? So what about statement II? Next suppose II is the true one."
 ],
 "steps": [
  "Remember that *exactly one* of the three statements is true. Test what happens if Statement I (\"Bill is the oldest\") were true: if Bill is the oldest, then Statement II (\"Amy is not the oldest\") would *also* be true, giving two true statements—which breaks the rule. So Statement I must be false.",
  "Next, test what happens if Statement II (\"Amy is not the oldest\") were true: since Bill isn't the oldest (from Step 1) and Amy isn't the oldest, Celine would have to be the oldest. That would make Statement III (\"Celine is not the youngest\") *also* true, again giving two true statements. Thus, Statement II must also be false, which tells you who the oldest friend is.",
  "Since Statements I and II are both false, Statement III (\"Celine is not the youngest\") must be the single true statement. Use this fact together with who you found is oldest to order all three friends from oldest to youngest."
 ],
 "remember": "In \"only one is true\" puzzles, suppose each in turn and look for a contradiction."
},
{
 "n": 14,
 "topic": "Geometry & Spatial",
 "q": "What is the area enclosed by the geoboard quadrilateral below?",
 "options": [
  "15",
  "18 1/2",
  "22 1/2",
  "27",
  "41"
 ],
 "answer": "C",
 "solution": "Enclose the quadrilateral in a $10 \\times 10$ square of area 100. Subtract the surrounding outer regions:\nRegion A (rectangle): $3 \\times 5 = 15$\nRegion B (triangle): $\\frac{1}{2} \\times 6 \\times 7 = 21$\nRegion C (triangle): $\\frac{1}{2} \\times 1 \\times 3 = 1.5$\nRegion D (triangle): $\\frac{1}{2} \\times 4 \\times 5 = 10$\nRegion E (triangle): $\\frac{1}{2} \\times 6 \\times 10 = 30$\nTotal area subtracted = $15 + 21 + 1.5 + 10 + 30 = 77.5$.\nEnclosed area = $100 - 77.5 = 22\\frac{1}{2}$.",
 "idea": "Box it in",
 "hints": [
  "The shape is slanted. What would be easy to measure around it?",
  "Draw a rectangle around the shape. Subtract the corner pieces outside the shape.",
  "Cut the outside pieces into right triangles and rectangles along the grid lines. Find each area by counting squares."
 ],
 "image": "amc8-2004/q14.png",
 "imageWidth": 600,
 "steps": [
  "Draw a bounding $10 \\times 10$ square around the entire quadrilateral on the grid, which has a total area of $10 \\times 10 = 100$ square units.",
  "Split the empty space outside the quadrilateral (inside the $10 \\times 10$ square) into $1$ rectangle ($3 \\times 5 = 15$) and $4$ right triangles along the edges (with legs $6\\text{ and }7$, $1\\text{ and }3$, $4\\text{ and }5$, and $6\\text{ and }10$). Compute each triangle's area using $\\frac{1}{2} \\times \\text{base} \\times \\text{height}$.",
  "Add the areas of the rectangle and all $4$ outer triangles together, then subtract that sum from $100$."
 ],
 "remember": "For a slanted shape on a grid: area of the box minus the pieces outside."
},
{
 "n": 15,
 "topic": "Algebra & Word Problems",
 "q": "Thirteen black and six white hexagonal tiles were used to create the figure below. If a new figure is created by attaching a border of white tiles with the same size and shape as the others, what will be the difference between the total number of white tiles and the total number of black tiles in the new figure?",
 "options": [
  "5",
  "7",
  "11",
  "12",
  "18"
 ],
 "answer": "C",
 "solution": "The new outer border requires 18 additional white tiles. The total number of white tiles becomes $6 + 18 = 24$. The number of black tiles remains 13. The difference between white and black tiles is $24 - 13 = 11$.",
 "idea": "Count only the new ring",
 "hints": [
  "Does the number of black tiles change?",
  "You only need to know how many white tiles go into the new border. Look for the pattern of the rings.",
  "A ring around a hexagon shape has 6 more tiles than the ring inside it. How many tiles are in the outer ring now?"
 ],
 "image": "amc8-2004/q15.png",
 "imageWidth": 600,
 "steps": [
  "Notice that the $13$ black tiles stay the same, and there are already $6$ white tiles inside the original figure. You need to count how many *new* white tiles fit around the entire outer edge to form a complete border.",
  "Trace carefully around the perimeter of the figure in the diagram (marking a starting tile so you do not double-count) to verify that the new outer ring uses $18$ additional white tiles.",
  "Add the $18$ new white tiles to the existing $6$ white tiles to get the total number of white tiles, then subtract the $13$ black tiles from that total."
 ],
 "remember": "Rings of hexagons grow by 6 each time."
},
{
 "n": 16,
 "topic": "Geometry & Spatial",
 "q": "Two 600 ml pitchers contain orange juice. One pitcher is $\\frac{1}{3}$ full and the other pitcher is $\\frac{2}{5}$ full. Water is added to fill each pitcher completely, then both pitchers are poured into one large container. What fraction of the mixture in the large container is orange juice?",
 "options": [
  "1/8",
  "3/16",
  "11/30",
  "11/19",
  "11/15"
 ],
 "answer": "C",
 "solution": "The first pitcher has $\\frac{1}{3} \\times 600 = 200\\text{ ml}$ of juice. The second pitcher has $\\frac{2}{5} \\times 600 = 240\\text{ ml}$ of juice. Total juice = $200 + 240 = 440\\text{ ml}$. Total volume of mixture = $600 + 600 = 1200\\text{ ml}$. The fraction of juice is $\\frac{440}{1200} = \\frac{11}{30}$.",
 "idea": "Juice over everything",
 "hints": [
  "After the water is added, how much liquid is there altogether?",
  "Water changes the total but not the juice. Find the millilitres of juice in each pitcher.",
  "Find $\\frac13$ of 600 and $\\frac25$ of 600. Add them and compare with the liquid from both full pitchers."
 ],
 "steps": [
  "Calculate the exact amount of pure orange juice in each $600\\text{ ml}$ pitcher: the first has $\\frac{1}{3} \\times 600 = 200\\text{ ml}$, and the second has $\\frac{2}{5} \\times 600 = 240\\text{ ml}$.",
  "Find the total amount of orange juice by adding those two amounts ($200 + 240 = 440\\text{ ml}$). After filling both $600\\text{ ml}$ pitchers completely with water and pouring them together, the total volume of the mixture is $600 + 600 = 1200\\text{ ml}$.",
  "Form the fraction $\\frac{\\text{total orange juice}}{\\text{total mixture}} = \\frac{440}{1200}$ and simplify it to lowest terms."
 ],
 "remember": "In mixtures, follow the one thing that doesn't change."
},
{
 "n": 17,
 "topic": "Counting & Probability",
 "q": "Three friends have a total of 6 identical pencils, and each one has at least one pencil. In how many ways can this happen?",
 "options": [
  "1",
  "3",
  "6",
  "10",
  "12"
 ],
 "answer": "D",
 "solution": "Give 1 pencil to each of the 3 friends first. The remaining 3 pencils can be distributed among the 3 friends. Using stars and bars, the number of ways to distribute 3 identical items among 3 people is $\\binom{3 + 3 - 1}{3 - 1} = \\binom{5}{2} = 10$.",
 "idea": "Give everyone one first",
 "hints": [
  "Everybody must have at least one. What can you do with 3 of the pencils straight away?",
  "After that, share the pencils that are left in any way you like. Some friends may get none of these.",
  "How many pencils are left? List the ways to share them among three friends: all to one, two and one, or one each."
 ],
 "steps": [
  "Since each of the $3$ friends must have at least $1$ pencil, hand $1$ pencil to each friend right away. That uses $3$ pencils and leaves $6 - 3 = 3$ identical pencils left to distribute freely (each friend can get $0, 1, 2,$ or $3$ extra pencils).",
  "Either list all ordered triples $(a, b, c)$ of non-negative integers adding up to $3$ (rearrangements of $(3,0,0)$, $(2,1,0)$, and $(1,1,1)$), or use the Stars and Bars formula with $3$ stars (pencils) and $3 - 1 = 2$ bars (dividers): $\\binom{3 + 2}{2} = \\frac{5 \\times 4}{2 \\times 1}$.",
  "Add up the counts from your ordered triples (or evaluate $\\frac{5 \\times 4}{2 \\times 1}$) to find the total number of ways."
 ],
 "remember": "\"At least one each\": hand those out first, then count the ways for the rest."
},
{
 "n": 18,
 "topic": "Algebra & Word Problems",
 "q": "Five friends compete in a dart-throwing contest. Each one has two darts to throw at the same circular target, and each individual's score is the sum of the scores in the target regions that are hit. The scores for the target regions are the whole numbers 1 through 10. Each throw hits the target in a region with a different value. The scores are: Alice 16 points, Ben 4 points, Cindy 7 points, Dave 11 points, and Ellen 17 points. Who hits the region worth 6 points?",
 "options": [
  "Alice",
  "Ben",
  "Cindy",
  "Dave",
  "Ellen"
 ],
 "answer": "A",
 "solution": "Ben's 4 points must come from $1 + 3$. Cindy's 7 points must come from $5 + 2$. Dave's 11 points must come from $7 + 4$. Ellen's 17 points must come from $9 + 8$. This leaves 10 and 6 for Alice, whose sum is $10 + 6 = 16$. Thus, Alice hits the region worth 6 points.",
 "idea": "Start with the least choice",
 "hints": [
  "Each number from 1 to 10 is hit only once. Whose score has only one possible pair?",
  "Begin with the smallest score and cross out the used numbers. Then take the next smallest.",
  "Which two different numbers make 4? Now 7 can't use those numbers. Which pair is left? Go on in this way."
 ],
 "image": "amc8-2004/q18.png",
 "imageWidth": 300,
 "steps": [
  "Since all $10$ darts hit *different* whole numbers from $1$ through $10$, start with the smallest score. Ben's score of $4$ can only be $1 + 3$ (since $2 + 2$ repeats a number).",
  "Use elimination in order: for Cindy's $7$, $1$ and $3$ are taken, so she cannot use $1 + 6$ or $3 + 4$, leaving only $2 + 5$. For Dave's $11$, with $1, 2, 3, 5$ taken, only $4 + 7$ remains available. Since $7$ is now taken, Ellen's $17$ cannot be $7 + 10$ and must be $8 + 9$.",
  "Identify the two numbers from $1$ to $10$ that have not been used yet, check that they add up to the final player's score of $16$, and see who hit the $6$."
 ],
 "remember": "Begin where there is only one possibility. Each step makes the next one easier."
},
{
 "n": 19,
 "topic": "Number Theory & Arithmetic",
 "q": "A whole number larger than 2 leaves a remainder of 2 when divided by each of the numbers 3, 4, 5 and 6. The smallest such number lies between which two numbers?",
 "options": [
  "40 and 49",
  "60 and 79",
  "100 and 129",
  "210 and 249",
  "320 and 369"
 ],
 "answer": "B",
 "solution": "If $N > 2$ leaves a remainder of 2 when divided by 3, 4, 5, and 6, then $N - 2$ is a multiple of 3, 4, 5, and 6. The least common multiple $\\text{LCM}(3, 4, 5, 6) = 60$. So $N - 2 = 60$, which means $N = 62$. The number 62 lies between 60 and 79.",
 "idea": "Take away the remainder",
 "hints": [
  "What happens if you subtract 2 from the number?",
  "After that it can be divided exactly by 3, 4, 5 and 6. Find the smallest such number.",
  "Find the least common multiple of 3, 4, 5 and 6. Don't just multiply them all. Then put the 2 back."
 ],
 "steps": [
  "If a whole number $N > 2$ leaves a remainder of $2$ when divided by $3, 4, 5,$ and $6$, then subtracting $2$ from $N$ removes the remainder—meaning $N - 2$ is evenly divisible by $3, 4, 5,$ and $6$.",
  "Find the Least Common Multiple $\\text{LCM}(3, 4, 5, 6)$ using prime factorizations ($3$, $2^2$, $5$, and $2 \\times 3$): multiply the highest power of each prime, $2^2 \\times 3 \\times 5 = 60$. Since $N > 2$, the smallest positive value for $N - 2$ is $60$.",
  "Solve $N - 2 = 60$ by adding $2$ to $60$, then check which range among the answer choices contains $N$."
 ],
 "remember": "Same remainder every time? Take it away, use the least common multiple, and add it back."
},
{
 "n": 20,
 "topic": "Algebra & Word Problems",
 "q": "Two-thirds of the people in a room are seated in three-fourths of the chairs. The rest of the people are standing. If there are 6 empty chairs, how many people are in the room?",
 "options": [
  "12",
  "18",
  "24",
  "27",
  "36"
 ],
 "answer": "D",
 "solution": "The 6 empty chairs represent $1 - \\frac{3}{4} = \\frac{1}{4}$ of the total chairs, so there are $6 \\times 4 = 24$ chairs in total. The number of seated chairs is $24 - 6 = 18$. Since 18 people are seated, and this represents $\\frac{2}{3}$ of the people present, the total number of people in the room is $18 / (2/3) = 27$.",
 "idea": "Begin with the empty chairs",
 "hints": [
  "What part of the chairs is empty?",
  "Work backwards: empty chairs, then all chairs, then seated people, then all people.",
  "If 6 chairs are that part, how many chairs are there? How many are taken? Those people are two-thirds of everybody."
 ],
 "steps": [
  "Since $\\frac{3}{4}$ of the chairs are occupied, the $6$ empty chairs make up $1 - \\frac{3}{4} = \\frac{1}{4}$ of all the chairs. Multiply $6 \\times 4$ to find that there are $24$ chairs in total.",
  "Find the number of seated people by taking $\\frac{3}{4}$ of the $24$ chairs (or $24 - 6$), which gives $18$ seated people. Since these $18$ people represent $\\frac{2}{3}$ of everyone in the room, set up the equation $\\frac{2}{3} \\times P = 18$.",
  "Divide $18$ by $\\frac{2}{3}$ (or find $\\frac{1}{3}$ of the people using $18 \\div 2$, then multiply by $3$) to find the total number of people $P$."
 ],
 "remember": "If you know the size of one part, you can find the whole. Go step by step."
},
{
 "n": 21,
 "topic": "Counting & Probability",
 "q": "Spinners A and B are spun. On each spinner, the arrow is equally likely to land on each number. What is the probability that the product of the two spinners' numbers is even?",
 "options": [
  "1/4",
  "1/3",
  "1/2",
  "2/3",
  "3/4"
 ],
 "answer": "D",
 "solution": "The product is odd if and only if both spinners land on odd numbers. Spinner A (numbers 1, 2, 3, 4) has probability $1/2$ of landing on an odd number. Spinner B (numbers 1, 2, 3) has probability $2/3$ of landing on an odd number. The probability of an odd product is $\\frac{1}{2} \\times \\frac{2}{3} = \\frac{1}{3}$. Therefore, the probability of an even product is $1 - \\frac{1}{3} = \\frac{2}{3}$.",
 "idea": "When is a product odd?",
 "hints": [
  "Is it easier to count even products or odd products?",
  "A product is odd only when both numbers are odd. Find that chance and take it from 1.",
  "What part of spinner A is odd? What part of spinner B? Multiply the two."
 ],
 "image": "amc8-2004/q21.png",
 "imageWidth": 600,
 "steps": [
  "Recall how multiplication parity works: a product of two whole numbers is *even* if at least one factor is even, and *odd* **only** when both factors are odd. It is faster to find the probability of an odd product first and subtract from $1$.",
  "Read the numbers on each spinner from the diagram: Spinner A has $\\{1, 2, 3, 4\\}$ (a $\\frac{2}{4} = \\frac{1}{2}$ chance of landing on an odd number), and Spinner B has $\\{1, 2, 3\\}$ (a $\\frac{2}{3}$ chance of landing on an odd number). Multiply these to find the probability that *both* spinners land on odd numbers: $\\frac{1}{2} \\times \\frac{2}{3} = \\frac{1}{3}$.",
  "Subtract the probability of getting an odd product ($\\frac{1}{3}$) from $1$ to find the probability that the product is even."
 ],
 "remember": "One even number makes the whole product even. So count the odd products and subtract."
},
{
 "n": 22,
 "topic": "Counting & Probability",
 "q": "At a party there are only single women and married men with their wives. The probability that a randomly selected woman is single is $\\frac{2}{5}$. What fraction of the people in the room are married men?",
 "options": [
  "1/3",
  "3/8",
  "2/5",
  "5/12",
  "3/5"
 ],
 "answer": "B",
 "solution": "Since $\\frac{2}{5}$ of the women are single, $\\frac{3}{5}$ of the women are married. For every 2 single women, there are 3 married women. Since married men attend with their wives, there are also 3 married men for every 3 married women. Thus, in any group of $2 + 3 + 3 = 8$ people, 3 are married men. The fraction of people who are married men is $\\frac{3}{8}$.",
 "idea": "Choose a number of women",
 "hints": [
  "No numbers of people are given. Which number of women makes $\\frac25$ easy?",
  "Pick that number. Every married woman brings exactly one man.",
  "With 5 women, how many are single and how many are married? How many men are there? Count everybody."
 ],
 "image": "amc8-2004/q22.png",
 "imageWidth": 300,
 "steps": [
  "Pick a convenient number of women so the fraction $\\frac{2}{5}$ works cleanly—for example, suppose there are $5$ women in the room. Since $\\frac{2}{5}$ of them are single, there are $2$ single women and $5 - 2 = 3$ married women.",
  "Because every married man attends *with his wife*, the number of married men equals the number of married women ($3$ married men). Add all groups to find the total number of people in the room: $2\\text{ single women} + 3\\text{ married women} + 3\\text{ married men} = 8$ people.",
  "Write the fraction $\\frac{\\text{number of married men}}{\\text{total number of people}}$ using your counts from Step 2."
 ],
 "remember": "With only fractions given, choose an easy number and count."
},
{
 "n": 23,
 "topic": "Logic & Patterns",
 "q": "Tess runs counterclockwise around rectangular block JKLM. She lives at corner J. Which graph could represent her straight-line distance from home?",
 "options": [
  "Graph A",
  "Graph B",
  "Graph C",
  "Graph D",
  "Graph E"
 ],
 "answer": "D",
 "solution": "As Tess runs from J to K, her straight-line distance from J increases. As she runs from K to L, her distance from J continues to increase until reaching a peak at corner L (the farthest point from J). As she runs from L to M, her distance decreases, and as she runs from M back to J, her distance decreases to 0. Graph D shows these continuous distance changes with a peak at L.",
 "idea": "Follow her with your finger",
 "hints": [
  "How far is she from home at the start and at the end? Where is she farthest away?",
  "Think of the straight line from J to Tess, not of how far she has run.",
  "Is the distance growing or shrinking on each side of the block? At which corner is it greatest?"
 ],
 "image": "amc8-2004/q23.png",
 "imageWidth": 600,
 "steps": [
  "Trace Tess's path starting at corner $J$ (where her distance from home is $0$) and moving counterclockwise from $J \\to K \\to L \\to M \\to J$. As she runs from $J$ to $K$, her straight-line distance from $J$ steadily increases until she reaches $K$.",
  "As she turns the corner and runs from $K$ to $L$, she moves even farther from $J$ (along a diagonal of the rectangle), so her distance from $J$ keeps increasing until it reaches a single maximum peak at corner $L$, the corner diagonally opposite $J$.",
  "Follow the second half of the lap ($L \\to M \\to J$): her distance decreases from that peak at $L$ to $M$, and then decreases back to $0$ at $J$. Match the graph that rises continuously to a single peak in the middle and returns to $0$ at the end."
 ],
 "remember": "Distance from home is a straight line, not the path. Watch when it grows and when it shrinks."
},
{
 "n": 24,
 "topic": "Geometry & Spatial",
 "q": "In the figure, ABCD is a rectangle and EFGH is a parallelogram. Using the measurements given in the figure, what is the length d of the segment that is perpendicular to $\\overline{HE}$ and $\\overline{FG}$?",
 "options": [
  "6.8",
  "7.1",
  "7.6",
  "7.8",
  "8.1"
 ],
 "answer": "C",
 "solution": "By the Pythagorean Theorem in right triangle AEH, $HE = \\sqrt{3^2 + 4^2} = 5$. The total area of rectangle ABCD is $10 \\times 8 = 80$. The four corner triangles have areas: two of $\\frac{1}{2} \\times 3 \\times 4 = 6$, and two of $\\frac{1}{2} \\times 5 \\times 6 = 15$. The area of parallelogram EFGH is $80 - 2(6) - 2(15) = 38$. Since area of parallelogram EFGH is $HE \\times d = 5d$, we have $5d = 38$, so $d = 38 / 5 = 7.6$.",
 "idea": "Find the area in two ways",
 "hints": [
  "$d$ is the height of the parallelogram. What formula uses a height?",
  "Find the area by taking the four corner triangles from the rectangle. Then use area = base × height.",
  "For the base HE, look at the right triangle in the corner. What are its two short sides?"
 ],
 "image": "amc8-2004/q24.png",
 "imageWidth": 600,
 "steps": [
  "Find the area of the outer rectangle $ABCD$ ($10 \\times 8 = 80$) and subtract the $4$ corner right triangles shown in the diagram: two congruent triangles with legs $3$ and $4$ (each of area $\\frac{1}{2} \\times 3 \\times 4 = 6$) and two congruent triangles with legs $5$ and $6$ (each of area $\\frac{1}{2} \\times 5 \\times 6 = 15$).",
  "Subtract the four corner triangles from $80$ to get the area of parallelogram $EFGH$: $80 - 2(6) - 2(15) = 38$. Next, apply the Pythagorean Theorem to the $3\\text{-}4$ right triangle $AEH$ to find the base length $HE = \\sqrt{3^2 + 4^2} = 5$.",
  "Since the area of parallelogram $EFGH$ equals $\\text{base} \\times \\text{height} = HE \\times d = 5d$, divide the parallelogram's area ($38$) by $5$ to solve for $d$."
 ],
 "remember": "To find a height, write the area in two ways."
},
{
 "n": 25,
 "topic": "Geometry & Spatial",
 "q": "Two $4 \\times 4$ squares intersect at right angles, bisecting their intersecting sides, as shown. The circle's diameter is the segment between the two points of intersection. What is the area of the shaded region created by removing the circle from the squares?",
 "options": [
  "$16 - 4\\pi$",
  "$16 - 2\\pi$",
  "$28 - 4\\pi$",
  "$28 - 2\\pi$",
  "$32 - 2\\pi$"
 ],
 "answer": "D",
 "solution": "Each square has area $4 \\times 4 = 16$. Their intersection is a $2 \\times 2$ square of area 4. The total area enclosed by the two squares is $2(16) - 4 = 28$. The diameter of the circle is the diagonal of the $2 \\times 2$ intersection square, which is $\\sqrt{2^2 + 2^2} = \\sqrt{8}$. The radius of the circle is $r = \\frac{\\sqrt{8}}{2} = \\sqrt{2}$. The area of the circle is $\\pi r^2 = \\pi (\\sqrt{2})^2 = 2\\pi$. Removing the circle leaves a shaded area of $28 - 2\\pi$.",
 "idea": "Don't count the overlap twice",
 "hints": [
  "Where do the two squares overlap? What shape is it and how big?",
  "Area of both squares together = square + square − overlap. Then take away the circle.",
  "The points in the middle of the sides give you the small square's side. The circle's diameter is the diagonal of that small square."
 ],
 "image": "amc8-2004/q25.png",
 "imageWidth": 600,
 "steps": [
  "Find the combined area of the two $4 \\times 4$ squares without double-counting their overlap. Each square has area $4 \\times 4 = 16$. Because they bisect each other's sides at right angles, their overlap is a $2 \\times 2$ square of area $2 \\times 2 = 4$, giving a combined square area of $16 + 16 - 4 = 28$.",
  "Find the radius $r$ of the circle. Its diameter is the diagonal of that $2 \\times 2$ overlap square, so by the Pythagorean Theorem, $\\text{diameter} = \\sqrt{2^2 + 2^2} = \\sqrt{8} = 2\\sqrt{2}$, meaning $r = \\frac{2\\sqrt{2}}{2} = \\sqrt{2}$. Compute the circle's area using $\\pi r^2 = \\pi(\\sqrt{2})^2 = 2\\pi$.",
  "Subtract the area of the circle ($2\\pi$) from the combined area of the two squares ($28$) to write the exact area of the shaded region."
 ],
 "remember": "When shapes overlap, add them and subtract the overlap once."
}
]);
