/**********************************************************
 Fitness Tracker Dashboard — Unit 0 Skills Demo
 (1) Values, Data Types, and Operations
 (2) Stringing Characters Together
 (3) Control Structures and Logic
 (4) Building Arrays
 (5) Using Arrays
 (6) Creating and Using Objects
**********************************************************/

// ========================================================
// 1) Values, Data Types, and Operations
//    - Skill: numbers, strings, booleans; arithmetic + assignment
// --------------------------------------------------------
// PSEUDOCODE:
// - Store a user's name (string) and today's calories (number)
// - Add an additional workout's calories to the total
// - Log results to verify values and operations
const userName = "Dovrannazar"; // string (Values/Data Types)
let caloriesToday = 350; // number (Values/Data Types)
const extraWorkout = 200; // number (Values/Data Types)
caloriesToday += extraWorkout; // operation: += (Operations)
console.log("[1] Calories today:", caloriesToday); // 550


// ========================================================
// 2) Stringing Characters Together
//    - Skill: template literals / concatenation to create messages
// --------------------------------------------------------
// PSEUDOCODE:
// - Build a dynamic message that congratulates the user by name
// - Show the calories total inside the string
const message = `Great job, ${userName}! You burned ${caloriesToday} calories today.`; // (Stringing Characters Together)
console.log("[2]", message);


// ========================================================
// 3) Control Structures and Logic
//    - Skill: if/else with a goal check
// --------------------------------------------------------
// PSEUDOCODE:
// - Define a daily goal
// - If calories burned meet/exceed the goal, print a success message
// - Else, print encouragement to keep going
const dailyGoal = 500; // number (Values/Data Types)
if (caloriesToday >= dailyGoal) { // (Control Structures and Logic)
  console.log("[3] Goal met! ✅");
} else {
  console.log("[3] Keep pushing, you're almost there!");
}


// ========================================================
// 4) Building Arrays
//    - Skill: create arrays to store related data
// --------------------------------------------------------
// PSEUDOCODE:
// - Create an array of today's workouts (name, minutes, calories)
// - Array literal builds a small table of data
const workouts = [ // (Building Arrays)
  ["Running", 30, 300],
  ["Yoga", 45, 150],
  ["Cycling", 20, 100]
];
console.log("[4] Workouts array length:", workouts.length);


// ========================================================
// 5) Using Arrays
//    - Skill: forEach, map, filter, find, findIndex
// --------------------------------------------------------
// PSEUDOCODE:
// - Print each workout nicely (forEach)
// - Build a summary of just the names (map)
// - Filter high-calorie workouts (> 200)
// - Find the first workout named "Yoga" and its index
console.log("[5] All workouts (pretty):");
workouts.forEach(w => console.log(`  • ${w[0]} — ${w[1]} mins — ${w[2]} cal`)); // (Using Arrays: forEach)

const namesOnly = workouts.map(w => w[0]); // (Using Arrays: map)
console.log("[5] Names only:", namesOnly);

const highCal = workouts.filter(w => w[2] > 200); // (Using Arrays: filter)
console.log("[5] High-calorie (>200):", highCal);

const firstYoga = workouts.find(w => w[0] === "Yoga"); // (Using Arrays: find)
const yogaIndex = workouts.findIndex(w => w[0] === "Yoga"); // (Using Arrays: findIndex)
console.log("[5] First Yoga:", firstYoga, "at index", yogaIndex);


// ========================================================
// 6) Creating and Using Objects
//    - Skill: object for structured user/profile data; property access & update
// --------------------------------------------------------
// PSEUDOCODE:
// - Create a user profile object with name, goal, and history
// - Push today’s calories into history
// - Compute total-to-date from object data (simple loop)
// - Log a summary string
const profile = { // (Creating and Using Objects)
  name: userName, // key-value pairs
  dailyGoal,
  calorieHistory: [420, 510, 480] // array nested inside object
};

// update object state
profile.calorieHistory.push(caloriesToday); // using .push on nested array
console.log("[6] Updated calorie history:", profile.calorieHistory);

// simple accumulation using for...of (looping is fine for Unit 0)
let lifetimeTotal = 0;
for (const c of profile.calorieHistory) lifetimeTotal += c; // (Control Structures + Using Arrays)
console.log(`[6] ${profile.name}'s lifetime total calories burned:`, lifetimeTotal);

// Final summary that strings data together
console.log(`[6] Summary: ${profile.name} aims for ${profile.dailyGoal} cal/day and has logged ${profile.calorieHistory.length} days total.`);
