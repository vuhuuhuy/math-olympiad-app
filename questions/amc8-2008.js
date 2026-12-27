addPaper("amc8-2008", [
{
 "n": 1,
 "topic": "Algebra & Word Problems",
 "q": "Susan had \\$50 to spend at the carnival. She spent \\$12 on food and twice as much on rides. How many dollars did she have left to spend?",
 "options": [
  "12",
  "14",
  "26",
  "38",
  "50"
 ],
 "answer": "B",
 "solution": "Susan spent 2 * 12 = \\$24 on rides, so she spent a total of 12 + 24 = \\$36. She had 50 - 36 = \\$14 left to spend.",
 "idea": "Step by step",
 "hints": [
  "She pays for two things. Which price is not given directly?",
  "Find the cost of the rides first. Then take both costs from 50.",
  "Twice as much as \\$12 is how much? Add the food and subtract."
 ],
 "image": "amc8-2008/q1.png",
 "imageWidth": 300,
 "steps": [
  "Find how much Susan spent on rides by multiplying her food spending by $2$: $2 \\times 12 = 24$ dollars.",
  "Add her food spending and ride spending together to find the total amount she spent: $12 + 24 = 36$ dollars.",
  "Subtract the total amount she spent ($36$ dollars) from the $50$ dollars she started with: $50 - 36$."
 ],
 "remember": "Find each amount before you subtract. \"Twice as much\" is a new number to work out."
},
{
 "n": 2,
 "topic": "Algebra & Word Problems",
 "q": "The ten-letter code BEST OF LUCK represents the ten digits 0-9, in order. What 4-digit number is represented by the code word CLUE?",
 "options": [
  "8671",
  "8672",
  "9781",
  "9782",
  "9872"
 ],
 "answer": "A",
 "solution": "Matching the letters to the digits 0 through 9 in order gives: B=0, E=1, S=2, T=3, O=4, F=5, L=6, U=7, C=8, K=9. Therefore, C=8, L=6, U=7, and E=1, so CLUE represents 8671.",
 "idea": "Begin with 0",
 "hints": [
  "Which digit belongs to the first letter?",
  "Write the ten letters in a row and the digits under them. Begin with 0, not with 1.",
  "Find C, L, U and E in your list one by one."
 ],
 "steps": [
  "List the $10$ letters `B, E, S, T, O, F, L, U, C, K` in order and pair them one-by-one with the digits $0, 1, 2, 3, 4, 5, 6, 7, 8, 9$ (starting at $\\text{B} = 0$ and ending at $\\text{K} = 9$).",
  "Carefully find the digit assigned to each of the four letters $\\text{C}$, $\\text{L}$, $\\text{U}$, and $\\text{E}$ from your table, making sure not to make an off-by-one error by starting at $0$.",
  "Put the four digits for $\\text{C}$, $\\text{L}$, $\\text{U}$, and $\\text{E}$ together in that exact order to form the $4$-digit number."
 ],
 "remember": "For codes, write the whole table first. Check where it starts."
},
{
 "n": 3,
 "topic": "Algebra & Word Problems",
 "q": "If February is a month that contains Friday the 13th, what day of the week is February 1?",
 "options": [
  "Sunday",
  "Monday",
  "Wednesday",
  "Thursday",
  "Saturday"
 ],
 "answer": "A",
 "solution": "A week before the 13th is the 6th, which is also a Friday. Counting back from Friday the 6th: the 5th is Thursday, the 4th is Wednesday, the 3rd is Tuesday, the 2nd is Monday, and February 1st is a Sunday.",
 "idea": "Go back a week",
 "hints": [
  "What day is it one week before Friday the 13th?",
  "Go back 7 days, then count single days down to the 1st.",
  "The 6th is which day? Go back from there to the 1st."
 ],
 "image": "amc8-2008/q3.png",
 "imageWidth": 300,
 "steps": [
  "Because days of the week repeat every $7$ days, subtract $7$ from $13$ to find an earlier Friday in the same month: $13 - 7 = 6$, so February $6$ is also a Friday.",
  "Count backward day by day from February $6$ (Friday) down to February $2$: the $5\\text{th}$ is Thursday, the $4\\text{th}$ is Wednesday, the $3\\text{rd}$ is Tuesday, and the $2\\text{nd}$ is Monday.",
  "Step back one final day from February $2$ (Monday) to find the day of the week for February $1$."
 ],
 "remember": "The same weekday comes back every 7 days."
},
{
 "n": 4,
 "topic": "Geometry & Spatial",
 "q": "In the figure, the outer equilateral triangle has area 16, the inner equilateral triangle has area 1, and the three trapezoids are congruent. What is the area of one of the trapezoids?",
 "options": [
  "3",
  "4",
  "5",
  "6",
  "7"
 ],
 "answer": "C",
 "solution": "The area of the outer triangle with the inner triangle removed is 16 - 1 = 15, which represents the combined area of the three congruent trapezoids. Thus, the area of one trapezoid is 15 / 3 = 5.",
 "idea": "Share what is left",
 "hints": [
  "What do you get if you remove the small triangle?",
  "The rest is three equal pieces.",
  "Subtract the inner area from the outer one and share the result."
 ],
 "image": "amc8-2008/q4.png",
 "imageWidth": 300,
 "steps": [
  "Subtract the area of the inner triangle ($1$) from the area of the outer triangle ($16$) to find the combined area of all three trapezoids: $16 - 1 = 15$.",
  "Notice that the three trapezoids are congruent, which means all three have the exact same area and together make up the remaining area of $15$.",
  "Divide the combined area ($15$) equally by $3$ to find the area of one trapezoid: $15 \\div 3$."
 ],
 "remember": "Whole − known part = rest. Equal pieces share it."
},
{
 "n": 5,
 "topic": "Algebra & Word Problems",
 "q": "Barney Schwinn notices that the odometer on his bicycle reads 1441, a palindrome, because it reads the same forward and backward. After riding 4 more hours that day and 6 the next, he notices that the odometer shows another palindrome, 1661. What was his average speed in miles per hour?",
 "options": [
  "15",
  "16",
  "18",
  "20",
  "22"
 ],
 "answer": "E",
 "solution": "Barney rides 1661 - 1441 = 220 miles. The total time spent riding is 4 + 6 = 10 hours. His average speed is 220 / 10 = 22 miles per hour.",
 "idea": "Distance over time",
 "hints": [
  "What does the difference of the two readings tell you?",
  "Speed = total distance ÷ total time. Use both days together.",
  "Find how many miles are between the two readings. How many hours in all?"
 ],
 "image": "amc8-2008/q5.png",
 "imageWidth": 300,
 "steps": [
  "Find the total distance Barney rode by subtracting the starting odometer reading from the ending reading: $1661 - 1441 = 220\\text{ miles}$.",
  "Add the riding hours from both days to find the total time spent riding: $4 + 6 = 10\\text{ hours}$.",
  "Divide the total distance ($220\\text{ miles}$) by the total time ($10\\text{ hours}$) using $\\text{Average Speed} = \\frac{220}{10}$."
 ],
 "remember": "Average speed is all the distance divided by all the time."
},
{
 "n": 6,
 "topic": "Geometry & Spatial",
 "q": "In the figure, what is the ratio of the area of the gray squares to the area of the white squares?",
 "options": [
  "3:10",
  "3:8",
  "3:7",
  "3:5",
  "1:1"
 ],
 "answer": "D",
 "solution": "Subdividing the central gray square into 4 smaller unit squares reveals a grid of 16 congruent squares in total, 6 of which are gray and 10 of which are white. The ratio of gray area to white area is 6:10 = 3:5.",
 "idea": "Cut into equal squares",
 "hints": [
  "The squares have different sizes. How can you compare them?",
  "Cut the large ones into small squares of the same size and count.",
  "How many small squares fit along one side? How many are gray, how many white?"
 ],
 "image": "amc8-2008/q6.png",
 "imageWidth": 300,
 "steps": [
  "Notice from the outer border that the whole square is a $4 \\times 4$ grid of $16$ small unit squares, while the central gray square is a $2 \\times 2$ block made of $4$ unit squares.",
  "Subdivide that central $2 \\times 2$ gray square into $4$ unit squares and add the $2$ gray unit squares at the corners to get $4 + 2 = 6$ gray unit squares; then subtract from the $16$ total unit squares to find there are $16 - 6 = 10$ white unit squares.",
  "Write the ratio of gray unit squares to white unit squares as $6 : 10$, and simplify the ratio by dividing both numbers by their greatest common factor, $2$."
 ],
 "remember": "Cut everything into equal pieces, then count."
},
{
 "n": 7,
 "topic": "Algebra & Word Problems",
 "q": "If 3/5 = M/45 = 60/N, what is M + N?",
 "options": [
  "27",
  "29",
  "45",
  "105",
  "127"
 ],
 "answer": "E",
 "solution": "From M/45 = 3/5, we get M = 45 * (3/5) = 27. From 60/N = 3/5, we get N = 60 * (5/3) = 100. Therefore, M + N = 27 + 100 = 127.",
 "idea": "Two separate problems",
 "hints": [
  "Look at $\\frac35 = \\frac{M}{45}$ first. What happened to the 5?",
  "Whatever you do to the bottom, do the same to the top.",
  "5 became 45: times what? Do the same with 3. In the other one, 3 became 60: times what?"
 ],
 "steps": [
  "Use $\\frac{3}{5} = \\frac{M}{45}$ to find $M$: since $5 \\times 9 = 45$, multiply the numerator $3$ by $9$ as well to get $M = 3 \\times 9 = 27$.",
  "Use $\\frac{3}{5} = \\frac{60}{N}$ to find $N$: since $3 \\times 20 = 60$, multiply the denominator $5$ by $20$ as well to get $N = 5 \\times 20 = 100$.",
  "Add your values of $M$ and $N$ together: $27 + 100$."
 ],
 "remember": "Equal fractions: multiply top and bottom by the same number."
},
{
 "n": 8,
 "topic": "Algebra & Word Problems",
 "q": "Candy sales of the Boosters Club for January through April are shown. What were the average sales per month in dollars?",
 "options": [
  "60",
  "70",
  "75",
  "80",
  "85"
 ],
 "answer": "D",
 "solution": "The sales for the four months were \\$100 in January, \\$60 in February, \\$40 in March, and \\$120 in April. The total sales were 100 + 60 + 40 + 120 = 320. The average sales per month were 320 / 4 = \\$80.",
 "idea": "Read, add, share",
 "hints": [
  "Read the four bars carefully. What is the scale?",
  "Average = total ÷ number of months.",
  "Write the four amounts, add them, and divide by 4."
 ],
 "image": "amc8-2008/q8.png",
 "imageWidth": 300,
 "steps": [
  "Read the sales amount for each of the four months from the graph: \\$100 in January, \\$60 in February, \\$40 in March, and \\$120 in April.",
  "Add all four monthly sales amounts together to find the total sales: $100 + 60 + 40 + 120 = 320$ dollars.",
  "Divide the total sales ($320$ dollars) by the number of months ($4$): $\\frac{320}{4}$."
 ],
 "remember": "Before reading a graph, look at the scale."
},
{
 "n": 9,
 "topic": "Algebra & Word Problems",
 "q": "In 2005 Tycoon Tammy invested \\$100 for two years. During the first year her investment suffered a 15% loss, but during the second year the remaining investment showed a 20% gain. Over the two-year period, what was the change in Tammy's investment?",
 "options": [
  "5% loss",
  "2% loss",
  "1% gain",
  "2% gain",
  "5% gain"
 ],
 "answer": "D",
 "solution": "After the first year, her investment was 85% of \\$100 = \\$85. After the second year, it gained 20%, giving 1.20 * 85 = \\$102. Over two years, the investment went from \\$100 to \\$102, representing a 2% gain.",
 "idea": "Each percent has its own start",
 "hints": [
  "Is it just $-15 + 20$? Why not?",
  "The second percent is taken from the new amount.",
  "What is left of \\$100 after a $15\\%$ loss? What is $20\\%$ of that?"
 ],
 "steps": [
  "Calculate the value after the $15\\%$ loss in Year 1 by finding $100\\% - 15\\% = 85\\%$ of \\$100: $0.85 \\times 100 = 85$ dollars.",
  "Apply the $20\\%$ gain in Year 2 to the *new* amount (\\$85), not the original \\$100: multiply $85 \\times 1.20$ (or add $\\frac{1}{5} \\times 85 = 17$ to $85$) to find the final value of \\$102.",
  "Compare the final value (\\$102) to the initial \\$100 investment by computing $102 - 100$ to determine both the percent change and whether it is a gain or a loss."
 ],
 "remember": "Two percent changes can't simply be added."
},
{
 "n": 10,
 "topic": "Algebra & Word Problems",
 "q": "The average age of the 6 people in Room A is 40. The average age of the 4 people in Room B is 25. If the two groups are combined, what is the average age of all the people?",
 "options": [
  "32.5",
  "33",
  "33.5",
  "34",
  "35"
 ],
 "answer": "D",
 "solution": "The sum of ages in Room A is 6 * 40 = 240. The sum of ages in Room B is 4 * 25 = 100. The total sum of ages for all 10 people is 240 + 100 = 340. The average age is 340 / 10 = 34.",
 "idea": "Total age over total people",
 "hints": [
  "Is it just halfway between 40 and 25? Which room has more people?",
  "Find the total age in each room. Join the rooms and divide.",
  "$6 \\times 40$ and $4 \\times 25$. How many people are there altogether?"
 ],
 "steps": [
  "Find the total sum of the ages in each room separately by multiplying each average by its group size: Room A has $6 \\times 40 = 240$, and Room B has $4 \\times 25 = 100$.",
  "Combine both rooms to find the total sum of ages ($240 + 100 = 340$) and the total number of people ($6 + 4 = 10$).",
  "Divide the combined sum of ages ($340$) by the total number of people ($10$): $\\frac{340}{10}$."
 ],
 "remember": "Averages of different-sized groups: go back to totals."
},
{
 "n": 11,
 "topic": "Algebra & Word Problems",
 "q": "Each of the 39 students in the eighth grade at Lincoln Middle School has one dog or one cat or both a dog and a cat. Twenty students have a dog and 26 students have a cat. How many students have both a dog and a cat?",
 "options": [
  "7",
  "13",
  "19",
  "39",
  "46"
 ],
 "answer": "A",
 "solution": "The sum of dog owners and cat owners is 20 + 26 = 46. Since there are only 39 students in total, 46 - 39 = 7 students must have both a dog and a cat.",
 "idea": "Counted twice",
 "hints": [
  "Add the dogs and the cats. Why is it more than 39?",
  "Some students are counted two times. Which ones?",
  "By how much is the sum too big?"
 ],
 "image": "amc8-2008/q11.png",
 "imageWidth": 300,
 "steps": [
  "Add the number of dog owners and cat owners together: $20 + 26 = 46$.",
  "Notice that $46$ is larger than the $39$ total students because the students who own *both* a dog and a cat were counted twice (once in the $20$ and once in the $26$).",
  "Subtract the actual total number of students ($39$) from the combined sum ($46$) to find the overlap: $46 - 39$."
 ],
 "remember": "Too many after adding? The extra ones are in both groups."
},
{
 "n": 12,
 "topic": "Algebra & Word Problems",
 "q": "A ball is dropped from a height of 3 meters. On its first bounce it rises to a height of 2 meters. It keeps falling and bouncing to 2/3 of the height it reached in the previous bounce. On which bounce will it not rise to a height of 0.5 meters?",
 "options": [
  "3",
  "4",
  "5",
  "6",
  "7"
 ],
 "answer": "C",
 "solution": "Bounce 1: 2 m. Bounce 2: 4/3 m. Bounce 3: 8/9 m. Bounce 4: 16/27 m (since 16/27 > 0.5). Bounce 5: 32/81 m (since 32/81 < 0.5). Thus, the ball fails to rise to 0.5 meters on the 5th bounce.",
 "idea": "Bounce by bounce",
 "hints": [
  "How do you get from one height to the next?",
  "Multiply by $\\frac23$ again and again. Compare each height with one half.",
  "Write the first bounce as 2, the next as $\\frac43$, and go on. Is the top still at least half of the bottom?"
 ],
 "image": "amc8-2008/q12.png",
 "imageWidth": 300,
 "steps": [
  "List the first two bounce heights by multiplying each height by $\\frac{2}{3}$: Bounce 1 is $2\\text{ m}$, and Bounce 2 is $2 \\times \\frac{2}{3} = \\frac{4}{3}\\text{ m}$.",
  "Compute Bounce 3 as $\\frac{4}{3} \\times \\frac{2}{3} = \\frac{8}{9}\\text{ m}$ (which is still greater than $0.5 = \\frac{1}{2}$), and keep multiplying each new height by $\\frac{2}{3}$ while comparing each fraction $\\frac{a}{b}$ to $\\frac{1}{2}$ (by checking if $2a < b$).",
  "Continue generating the sequence bounce by bounce ($\\text{Bounce } 4, \\dots$) until you reach the very first bounce number where the height is strictly less than $\\frac{1}{2}\\text{ m}$."
 ],
 "remember": "For a small number of steps, write out the list."
},
{
 "n": 13,
 "topic": "Algebra & Word Problems",
 "q": "Mr. Harman needs to know the combined weight in pounds of three boxes he wants to mail. However, the only available scale is not accurate for weights less than 100 pounds or more than 150 pounds. So the boxes are weighed in pairs in every possible way. The results are 122, 125 and 127 pounds. What is the combined weight in pounds of the three boxes?",
 "options": [
  "160",
  "170",
  "187",
  "195",
  "354"
 ],
 "answer": "C",
 "solution": "Since each box is weighed twice (once with each of the other two boxes), summing the pairwise weights gives 122 + 125 + 127 = 374 pounds, which is twice the total combined weight. The total weight of all three boxes is 374 / 2 = 187 pounds.",
 "idea": "Add all the pairs",
 "hints": [
  "You don't need each box. What do you get if you add the three results?",
  "In that sum every box appears the same number of times. How many?",
  "Add 122, 125 and 127. The sum counts each box twice."
 ],
 "image": "amc8-2008/q13.png",
 "imageWidth": 300,
 "steps": [
  "Label the weights of the three boxes $a$, $b$, and $c$, and write equations for the three pairs: $a + b = 122$, $b + c = 125$, and $a + c = 127$.",
  "Add all three equations together so each box is counted exactly twice: $(a + b) + (b + c) + (a + c) = 2(a + b + c) = 122 + 125 + 127 = 374$.",
  "Divide the doubled total ($374$) by $2$ to find the combined weight $a + b + c$: $\\frac{374}{2}$."
 ],
 "remember": "Sums of all pairs: add them and divide by 2."
},
{
 "n": 14,
 "topic": "Algebra & Word Problems",
 "q": "Three As, three Bs and three Cs are placed in the nine spaces so that each row and column contain one of each letter. If A is placed in the upper left corner, how many arrangements are possible?",
 "options": [
  "2",
  "3",
  "4",
  "5",
  "6"
 ],
 "answer": "C",
 "solution": "With A fixed in the upper-left corner, the remaining two spots in the top row can be (B, C) or (C, B) [2 choices]. Similarly, the remaining spots in the left column can be (B, C) or (C, B) [2 choices]. Once these are chosen, all remaining cells in the grid are completely forced. Thus, there are 2 * 2 = 4 possible arrangements.",
 "idea": "Fill the edge first",
 "hints": [
  "A is in the corner. What can the rest of the first row look like?",
  "Fill the first row and the first column. Then see whether the other places are forced.",
  "How many ways for the row? How many for the column? Try one and fill in the rest."
 ],
 "image": "amc8-2008/q14.png",
 "imageWidth": 300,
 "steps": [
  "Place $\\text{A}$ in the top-left cell of the $3 \\times 3$ grid, and look at the remaining two cells in the top row: they must be filled with one $\\text{B}$ and one $\\text{C}$, giving $2$ choices ($(\\text{B}, \\text{C})$ or $(\\text{C}, \\text{B})$).",
  "Next, look at the remaining two cells in the first column: they must also be filled with one $\\text{B}$ and one $\\text{C}$, giving $2$ independent choices ($(\\text{B}, \\text{C})$ or $(\\text{C}, \\text{B})$); once the top row and first column are filled, every remaining cell in the grid has only $1$ forced letter that avoids repeats in its row and column.",
  "Multiply the number of choices for the top row ($2$) by the number of choices for the first column ($2$): $2 \\times 2$."
 ],
 "remember": "Count only the free choices. Forced places give no new ways."
},
{
 "n": 15,
 "topic": "Number Theory & Arithmetic",
 "q": "In Theresa's first 8 basketball games, she scored 7, 4, 3, 6, 8, 3, 1 and 5 points. In her ninth game, she scored fewer than 10 points and her points-per-game average for the nine games was an integer. Similarly in her tenth game, she scored fewer than 10 points and her points-per-game average for the 10 games was also an integer. What is the product of the number of points she scored in the ninth and tenth games?",
 "options": [
  "35",
  "40",
  "48",
  "56",
  "72"
 ],
 "answer": "B",
 "solution": "Sum of points in the first 8 games is 37. For the 9-game average to be an integer, 37 + g9 must be a multiple of 9. Since g9 < 10, 37 + g9 = 45 -> g9 = 8. For the 10-game average to be an integer, 45 + g10 must be a multiple of 10. Since g10 < 10, 45 + g10 = 50 -> g10 = 5. The product is 8 * 5 = 40.",
 "idea": "Hit a multiple",
 "hints": [
  "If an average is a whole number, what must be true about the total?",
  "Find the total of 8 games. With the ninth game it must be a multiple of 9.",
  "Which multiple of 9 can she reach with fewer than 10 points? Then the same for ten games."
 ],
 "image": "amc8-2008/q15.png",
 "imageWidth": 300,
 "steps": [
  "Add the points from Theresa's first $8$ games: $7 + 4 + 3 + 6 + 8 + 3 + 1 + 5 = 37$.",
  "For the $9$-game average to be a whole number, $37 + g_9$ must be a multiple of $9$ with $0 \\le g_9 < 10$, which forces $37 + g_9 = 45$ (so $g_9 = 8$); then for the $10$-game average to be a whole number, $45 + g_{10}$ must be a multiple of $10$ with $0 \\le g_{10} < 10$, which forces $45 + g_{10} = 50$ (so $g_{10} = 5$).",
  "Multiply Theresa's scores from the ninth and tenth games together: $8 \\times 5$."
 ],
 "remember": "A whole-number average means the total is a multiple of the number of games."
},
{
 "n": 16,
 "topic": "Geometry & Spatial",
 "q": "A shape is created by joining seven unit cubes, as shown. What is the ratio of the volume in cubic units to the surface area in square units?",
 "options": [
  "1:6",
  "7:36",
  "1:5",
  "7:30",
  "6:25"
 ],
 "answer": "D",
 "solution": "The volume is 7 * 1 = 7 cubic units. Six of the unit cubes each have 5 exposed faces, while the central cube has 0 exposed faces. The total surface area is 6 * 5 = 30 square units. The ratio of volume to surface area is 7:30.",
 "idea": "Which faces touch?",
 "hints": [
  "One cube is in the middle. How much of it can you see?",
  "Volume is the number of cubes. For the surface, count the free faces of each outer cube.",
  "How many faces of an outer cube are glued? How many are free? How many outer cubes are there?"
 ],
 "image": "amc8-2008/q16.png",
 "imageWidth": 300,
 "steps": [
  "Find the total volume by counting the $7$ unit cubes: each unit cube has volume $1$, so the total volume is $7 \\times 1 = 7$ cubic units.",
  "To find the surface area, notice the $1$ center cube is completely hidden ($0$ exposed faces), while each of the $6$ outer cubes has $1$ face glued to the center and $6 - 1 = 5$ exposed faces, so the total surface area is $6 \\times 5$ square units.",
  "Compute $6 \\times 5$ for the surface area, and write the ratio of the volume ($7$) to that surface area as $\\text{Volume} : \\text{Surface Area}$."
 ],
 "remember": "Surface = free faces. Look at one cube of each kind and multiply."
},
{
 "n": 17,
 "topic": "Geometry & Spatial",
 "q": "Ms. Osborne asks each student in her class to draw a rectangle with integer side lengths and a perimeter of 50 units. All of her students calculate the area of the rectangle they draw. What is the difference between the largest and smallest possible areas of the rectangles?",
 "options": [
  "76",
  "120",
  "128",
  "132",
  "136"
 ],
 "answer": "D",
 "solution": "Since 2(l + w) = 50, l + w = 25. The smallest area occurs when w = 1 and l = 24, giving 1 * 24 = 24. The largest area occurs when w = 12 and l = 13, giving 12 * 13 = 156. The difference between the largest and smallest areas is 156 - 24 = 132.",
 "idea": "Long and thin or nearly square?",
 "hints": [
  "If the perimeter is 50, what do length and width add up to?",
  "Try some rectangles. Which shape gives a small area, and which a big area?",
  "Make the width as small as possible. Then make width and length as equal as possible."
 ],
 "steps": [
  "Use the perimeter formula $2(l + w) = 50$ to find the semi-perimeter (the sum of length and width): $l + w = \\frac{50}{2} = 25$.",
  "For two numbers with a fixed sum of $25$, their product (area) is smallest when they are as far apart as possible ($1 \\times 24 = 24$) and largest when they are as close together as possible ($12 \\times 13 = 156$).",
  "Subtract the smallest possible area ($24$) from the largest possible area ($156$): $156 - 24$."
 ],
 "remember": "Same perimeter: a nearly square one has the largest area, a thin one the smallest."
},
{
 "n": 18,
 "topic": "Geometry & Spatial",
 "q": "Two circles that share the same center have radii 10 meters and 20 meters. An aardvark runs along the path shown, starting at A and ending at K. How many meters does the aardvark run?",
 "options": [
  "10pi + 20",
  "10pi + 30",
  "10pi + 40",
  "20pi + 20",
  "20pi + 40"
 ],
 "answer": "E",
 "solution": "The path consists of three quarter-circle arcs and three straight line segments. The outer quarter-circle arc has length (1/4)(2pi * 20) = 10pi. The two inner quarter-circle arcs each have length (1/4)(2pi * 10) = 5pi. The straight segments have lengths of 10, 10, and 20 meters. Total distance = 10pi + 5pi + 5pi + 10 + 10 + 20 = 20pi + 40 meters.",
 "idea": "Cut the path into pieces",
 "hints": [
  "Which parts of the path are straight and which are curved?",
  "Each curve is a quarter of a circle. Find out for each one which circle it is on.",
  "A quarter of a circle with radius 20 is how long? With radius 10? How long are the straight parts? Is one of them a diameter?"
 ],
 "image": "amc8-2008/q18.png",
 "imageWidth": 300,
 "steps": [
  "Break the path into curved quarter-circle arcs and straight radial segments: there is $1$ quarter-circle on the outer circle ($r = 20$) and $2$ quarter-circles on the inner circle ($r = 10$).",
  "Calculate the length of each arc using $\\frac{1}{4} \\times 2\\pi r$: the outer quarter-circle is $\\frac{1}{4}(2\\pi \\times 20) = 10\\pi$, and each of the two inner quarter-circles is $\\frac{1}{4}(2\\pi \\times 10) = 5\\pi$; next, add the lengths of the three straight segments along the path, which measure $10\\text{ m}$, $10\\text{ m}$, and $20\\text{ m}$.",
  "Sum all the arc lengths ($10\\pi + 5\\pi + 5\\pi$) and all the straight segment lengths ($10 + 10 + 20$) together to get the total distance in the form $a\\pi + b$."
 ],
 "remember": "Cut a path into simple pieces, find each, and add. Keep $\\pi$ until the end."
},
{
 "n": 19,
 "topic": "Counting & Probability",
 "q": "Eight points are spaced at intervals of one unit around a 2x2 square, as shown. Two of the 8 points are chosen at random. What is the probability that the points are one unit apart?",
 "options": [
  "1/4",
  "2/7",
  "4/11",
  "1/2",
  "4/7"
 ],
 "answer": "B",
 "solution": "There are 28 possible ways to pick 2 points out of 8. Exactly 8 of these pairs consist of adjacent points that are 1 unit apart. The probability is 8 / 28 = 2/7.",
 "idea": "Count pairs",
 "hints": [
  "How many pairs of points can you choose from 8?",
  "Then count the pairs that are neighbours on the edge.",
  "Each of the 8 points can be paired with 7 others, but every pair is counted twice. How many neighbours are there around the square?"
 ],
 "image": "amc8-2008/q19.png",
 "imageWidth": 300,
 "steps": [
  "Count the total number of ways to choose $2$ points out of $8$ using combinations: $\\frac{8 \\times 7}{2} = 28$ possible pairs.",
  "Count how many pairs of points are exactly $1$ unit apart: tracing around the perimeter of the $2 \\times 2$ square, only adjacent points along the sides are $1$ unit apart, which gives $8$ favorable pairs (there are $2$ unit segments on each of the $4$ sides).",
  "Divide the number of favorable pairs ($8$) by the total number of pairs ($28$), and simplify the fraction $\\frac{8}{28}$ to lowest terms."
 ],
 "remember": "Pairs of $n$ things: $n \\times (n-1) \\div 2$."
},
{
 "n": 20,
 "topic": "Algebra & Word Problems",
 "q": "The students in Mr. Neatkin's class took a penmanship test. Two-thirds of the boys and three-fourths of the girls passed the test, and an equal number of boys and girls passed the test. What is the minimum possible number of students in the class?",
 "options": [
  "12",
  "17",
  "24",
  "27",
  "36"
 ],
 "answer": "B",
 "solution": "Let B be the number of boys and G be the number of girls. We are given (2/3)B = (3/4)G -> 8B = 9G. Since 8 and 9 are coprime, the minimum integer solution is B = 9 and G = 8. The minimum total number of students is 9 + 8 = 17.",
 "idea": "A number that fits both",
 "hints": [
  "The same number of boys and girls passed. What must this number be divisible by?",
  "Two-thirds of the boys: this number is a multiple of 2. Three-fourths of the girls: a multiple of 3.",
  "Take the smallest number that is both. How many boys and how many girls does it give?"
 ],
 "steps": [
  "Let $B$ be the number of boys and $G$ be the number of girls, and set the passing counts equal: $\\frac{2}{3}B = \\frac{3}{4}G$.",
  "Clear the fractions by multiplying both sides by $12$ (the LCM of $3$ and $4$) to get $8B = 9G$, or notice that the smallest number of passing students divisible by both $2$ and $3$ is $\\text{LCM}(2, 3) = 6$, which makes $\\frac{2}{3}B = 6$ ($B = 9$) and $\\frac{3}{4}G = 6$ ($G = 8$).",
  "Add the minimum whole-number values for the boys ($9$) and the girls ($8$) together: $9 + 8$."
 ],
 "remember": "\"Smallest possible\" often means a least common multiple."
},
{
 "n": 21,
 "topic": "Geometry & Spatial",
 "q": "Jerry cuts a wedge from a 6-cm cylinder of bologna as shown by the dashed curve. Which answer choice is closest to the volume of his wedge in cubic centimeters?",
 "options": [
  "48",
  "75",
  "151",
  "192",
  "603"
 ],
 "answer": "C",
 "solution": "The full cylinder has radius r = 4 cm and height h = 6 cm, giving a total volume of pi * 16 * 6 = 96pi. The cut divides the cylinder exactly in half, so the volume of the wedge is 96pi / 2 = 48pi = 151 cm³.",
 "idea": "Half a cylinder",
 "hints": [
  "Look at the cut. What part of the whole cylinder is the wedge?",
  "Volume of a cylinder = circle area × height.",
  "What is the radius? Find the whole volume with $\\pi \\approx 3$ to see roughly how big, then take the right part."
 ],
 "image": "amc8-2008/q21.png",
 "imageWidth": 300,
 "steps": [
  "Find the radius $r$ and height $h$ of the full cylinder from the diagram: the diameter is $8\\text{ cm}$ so $r = 4\\text{ cm}$, and the height is $h = 6\\text{ cm}$.",
  "Calculate the volume of the whole cylinder using $V = \\pi r^2 h = \\pi \\times 4^2 \\times 6 = 96\\pi\\text{ cm}^3$, and recognize by symmetry that the diagonal cut slices the cylinder into $2$ identical halves, so the wedge's volume is $\\frac{96\\pi}{2} = 48\\pi\\text{ cm}^3$.",
  "Approximate $48\\pi$ using $\\pi \\approx 3.14$ (compute $48 \\times 3.14$) and round to the nearest whole number to match the closest choice."
 ],
 "remember": "A slanted cut through the middle halves a cylinder. Check if the radius or the diameter is given."
},
{
 "n": 22,
 "topic": "Number Theory & Arithmetic",
 "q": "For how many positive integer values of n are both n/3 and 3n three-digit whole numbers?",
 "options": [
  "12",
  "21",
  "27",
  "33",
  "34"
 ],
 "answer": "A",
 "solution": "For n/3 >= 100, n >= 300 and n must be a multiple of 3. For 3n <= 999, n <= 333. The valid values of n are 300, 303, 306, ..., 333. The number of values is (333 - 300) / 3 + 1 = 12.",
 "idea": "Two limits",
 "hints": [
  "$n \\div 3$ must have three digits. So how big must $n$ be at least?",
  "And $3n$ may have at most three digits. So how big can $n$ be at most?",
  "Can $n$ be any number in between, or must it be divisible by something? List and count."
 ],
 "steps": [
  "Write the three-digit condition ($100$ to $999$) for both expressions: $100 \\le \\frac{n}{3} \\le 999$ gives $n \\ge 300$, and $100 \\le 3n \\le 999$ gives $n \\le 333$.",
  "Since $\\frac{n}{3}$ must be a *whole number*, $n$ must also be a multiple of $3$ between $300$ and $333$ inclusive: $300, 303, 306, \\dots, 333$.",
  "Count how many multiples of $3$ are in the list from $300$ to $333$ inclusive using $\\frac{333 - 300}{3} + 1$."
 ],
 "remember": "Find the smallest and largest value, then check the extra rule."
},
{
 "n": 23,
 "topic": "Geometry & Spatial",
 "q": "In square ABCE, AF = 2FE and CD = 2DE. What is the ratio of the area of triangle BFD to the area of square ABCE?",
 "options": [
  "1/6",
  "2/9",
  "5/18",
  "1/3",
  "7/20"
 ],
 "answer": "C",
 "solution": "Let the side length of square ABCE be 3. Area of square = 9. Then AF = 2, FE = 1, CD = 2, DE = 1. Area of triangle BAF = (1/2) * 3 * 2 = 3. Area of triangle BCD = (1/2) * 3 * 2 = 3. Area of triangle DEF = (1/2) * 1 * 1 = 0.5. Area of triangle BFD = 9 - (3 + 3 + 0.5) = 2.5. The ratio is 2.5 / 9 = 5/18.",
 "idea": "Take away the corners",
 "hints": [
  "Which triangles lie around triangle BFD?",
  "Choose an easy side for the square. The sides are cut into thirds.",
  "Let the side be 3. Then find the areas of the three outside triangles and subtract."
 ],
 "image": "amc8-2008/q23.png",
 "imageWidth": 300,
 "steps": [
  "Choose a convenient side length for square $ABCE$ that divides cleanly by $3$, such as side length $3$, which gives the square an area of $3 \\times 3 = 9$ and sets $AF = 2$, $FE = 1$, $CD = 2$, and $DE = 1$.",
  "Calculate the areas of the three outer right triangles around $\\triangle BFD$ using $\\frac{1}{2} \\times \\text{base} \\times \\text{height}$: $\\text{Area}(\\triangle BAF) = \\frac{1}{2}(3)(2) = 3$, $\\text{Area}(\\triangle BCD) = \\frac{1}{2}(3)(2) = 3$, and $\\text{Area}(\\triangle DEF) = \\frac{1}{2}(1)(1) = 0.5$.",
  "Subtract the sum of those three outer triangles ($3 + 3 + 0.5 = 6.5$) from the square's area ($9$) to find $\\text{Area}(\\triangle BFD)$, then divide that result by $9$ and simplify the fraction (multiply numerator and denominator by $2$ if needed)."
 ],
 "remember": "With only ratios given, choose a side that makes whole numbers."
},
{
 "n": 24,
 "topic": "Counting & Probability",
 "q": "Ten tiles numbered 1 through 10 are turned face down. One tile is turned up at random, and a die is rolled. What is the probability that the product of the numbers on the tile and the die will be a square?",
 "options": [
  "1/10",
  "1/6",
  "11/60",
  "1/5",
  "7/30"
 ],
 "answer": "C",
 "solution": "There are 10 * 6 = 60 total outcomes for (tile, die). Perfect squares less than 60 and their valid pairs are: 1: (1,1); 4: (1,4), (4,1), (2,2); 9: (3,3); 16: (4,4), (8,2); 25: (5,5); 36: (6,6), (9,4). Summing these gives 11 favorable pairs. The probability is 11/60.",
 "idea": "Go through the squares",
 "hints": [
  "What is the largest possible product? So which square numbers can appear?",
  "For each square number, list the pairs (tile, die).",
  "For 4: $1 \\times 4$, $2 \\times 2$, $4 \\times 1$. Remember that the die goes only up to 6. Count all the pairs."
 ],
 "steps": [
  "Find the total number of equally likely $(\\text{tile}, \\text{die})$ pairs by multiplying the $10$ tile options by the $6$ die options: $10 \\times 6 = 60$.",
  "Since the maximum possible product is $10 \\times 6 = 60$, test each perfect square up to $60$ ($1, 4, 9, 16, 25, 36, 49$) with $1 \\le \\text{tile} \\le 10$ and $1 \\le \\text{die} \\le 6$: for $1$ you get $(1,1)$; for $4$ you get $(1,4), (2,2), (4,1)$; for $9$ you get $(3,3), (9,1)$; continue listing all valid pairs for $16$, $25$, $36$, and $49$.",
  "Add up the total number of valid $(\\text{tile}, \\text{die})$ pairs across all seven perfect squares and divide that count by $60$ to get the probability."
 ],
 "remember": "List by the result you want and watch the limits of each number."
},
{
 "n": 25,
 "topic": "Geometry & Spatial",
 "q": "Margie's winning art design is shown. The smallest circle has radius 2 inches, with each successive circle's radius increasing by 2 inches. Approximately what percent of the design is black?",
 "options": [
  "42",
  "44",
  "45",
  "46",
  "48"
 ],
 "answer": "A",
 "solution": "The radii of the 6 circles are 2, 4, 6, 8, 10, and 12 inches, with total area 144pi. The black regions consist of the smallest circle (4pi), the 3rd ring (36pi - 16pi = 20pi), and the 5th ring (100pi - 64pi = 36pi). Total black area = 4pi + 20pi + 36pi = 60pi. The percentage is 60pi / 144pi = 5/12 = 42%.",
 "idea": "Rings by subtraction",
 "hints": [
  "How do you find the area of a ring?",
  "Ring = big circle − small circle. Do this for every black part.",
  "Leave out $\\pi$: the circles are $4, 16, 36, \\ldots$ Which ones do you subtract for each black ring? Compare with the largest circle."
 ],
 "image": "amc8-2008/q25.png",
 "imageWidth": 300,
 "steps": [
  "List the radii of all $6$ concentric circles ($2, 4, 6, 8, 10, 12$ inches) and use $A = \\pi r^2$ to find each circle's area: $4\\pi, 16\\pi, 36\\pi, 64\\pi, 100\\pi,$ and $144\\pi$ square inches (so the whole design has area $144\\pi$).",
  "Find the area of each black region by subtracting the inner circle's area from the outer circle's area for each black ring: the center black circle is $4\\pi$, the middle black ring is $36\\pi - 16\\pi = 20\\pi$, and the outer black ring is $100\\pi - 64\\pi = 36\\pi$; add them to get the total black area ($4\\pi + 20\\pi + 36\\pi = 60\\pi$).",
  "Divide the total black area ($60\\pi$) by the whole design's area ($144\\pi$)—the $\\pi$ cancels out—then simplify the fraction and multiply by $100\\%$ (rounding to the nearest whole percent)."
 ],
 "remember": "Area of a ring is the difference of two circles. $\\pi$ cancels in a percent."
}
]);
