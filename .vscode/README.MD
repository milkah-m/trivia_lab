//GOAL: TO CREATE A TRIVIA APP THAT RUNS IN THE CLI
       //honestly, i have no idea what to do or where to start but i'll just jump right in

//STEP 1. OUTLINE
    // create functions that handle the game logic
       //start game
       //move to next question
       //receive immediate feedback
       //time the quiz
       //get feedback at the end
       //main menu
       //select difficulty level
       //questions from where?
       //break it down further haha

//STEP 3. PREP
        //structure my folders with best practices
           // ./bin 
              //my index.js file lives here: it receives exports and runs my code
           // .src/lib is where my logic lives. behind the curtain typa vibe
               //gameState object has its own file state.js
               //triviaLogic is the module that holds the bulk of the code

//STEP 4. DEFINE GAMESTATE OBJECT
     // i have defined the game state object in the state.js file to keep track of the game's stats and state
     // i will be referring back to it constantly

//STEP 5. IMPORT MODULES INTO INDEX.JS
     //commander
     //gameState
     //show mainMenu

//STEP 6. SETTING UP GAME LOGIC
     //import chalk and select

//STEP 2. DESIGN MAIN MENU
        //refer back to rock-paper-scissors code for guidance on how to do that, technical lesson too
        //why does the main menu need a name and a value?
        //i think exporting happens to keep modules separate
        //

CHALK AVAILABLE COLORS
chalk.black("text")
chalk.red("text")
chalk.green("text")
chalk.yellow("text")
chalk.blue("text")
chalk.magenta("text")
chalk.cyan("text")
chalk.white("text")

// export async function showMainMenu(){
//     const action = await select({
//         message: "Main Menu",
//         choices: [
//             {name: "Start Game", value: "start"},
//             {name: "See Stats", value: "stats"},
//             {name: "Reset Stats", value: "reset"},
//             {name: "Quit", value: "quit"},
//         ]
//     });

// export async function showMainMenu() {
//     const action = await select({
//         message: "Main Menu",
//         choices: [
//              {name: "View the current inventory.", value: "view"},
//             {name: "Add an item to the inventory.", value: "add"},
//             {name: "Quit", value: "quit"}

//1. CREATE A MAIN MENU FUNCTION TO NAVIGATE FROM
   //export it for...? keeping code modules organized and logical
   //await selection of choices and assign them to a variable which will be used later
   //display a message and the options
   //this is what the user will see first


//2. IMPLEMENT SWITCH TO DECIDE WHAT TO DO BETWEEN SELECTIONS
// find out the necessity of the gameState object
    //to store the game's memory in one neat and tidy space 
    //to have a common function parameter for ease of operation and code cleanliness

//3. GAME FUNCTIONALITY
   //.select 3 questions from the questions array and run them 
   // array would need to be an object with true and false values
   //two objects within the array that stand for two question sets
   // similar to winMap 
   // i want it show my questions and await for a selection
   //okay, so how do i get my function to log the questions which are keys, one by one and wait for the user to select before they go to the next one?
   //for in gives me keys and indices, for of gives me values. that's why i kpet getting indices, because i was using for..in
   //

//1. Select answers to questions
    - my code allows the user to input answers
//2. Get feedback on their answers
     - my code lets the user know if their answer is right or wrong
//3. Let the user know when the game is over
    - my code lets the user know that the game is over
//4. 