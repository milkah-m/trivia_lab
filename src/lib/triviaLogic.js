

//IMPORTS

import chalk from "chalk" //for beautiful colored wording
import { select,} from "@inquirer/prompts" //to allow for selection 
import gameState from "./state.js"; //importing the gameState object that keeps track of stats

  const questions = [
        {
            question: "What is the capital city of France?",
            choices: ["Nairobi", "Berlin", "Paris"],
            rightanswer: "Paris"
        },
        {
            question: "How many legs does a spider have?",
            choices: ["six", "eight", "nine"],
            rightanswer: "eight"
        },
        {
            question: "In what year was the new Kenyan Constitution written",
            choices: ["2010", "2012", "2008"],
            rightanswer: "2010"
        },
        {
    question: "Which planet is known as the Red Planet?",
    choices: ["Earth", "Mars", "Jupiter"],
    rightanswer: "Mars"
},
{
    question: "Who wrote the play 'Romeo and Juliet'?",
    choices: ["William Shakespeare", "Charles Dickens", "Jane Austen"],
    rightanswer: "William Shakespeare"
}
    ] //creating an array of objects to store my questions
      //each object has three keys: question, choices, and rightanswer
 




export async function showMainMenu(){
    const action = await select({
        message: "Main Menu",
        choices: [
            {name: "Start Game", value: "start"},
            {name: "See Stats", value: "stats"},
            {name: "Reset Stats", value: "reset"},
            {name: "Quit", value: "quit"}
        ]
    }
) //creating a function to display my main Menu
  //it awaits selection and has several different choices whose values are expounded on in the switch function


switch (action){ // a fancy if-else statement that checks if various conditions are true and then executes

    case "start": //in the case i select start
    await gamePlay(gameState); //await the functionn to run
    break; //stop

    //for the stats selection case: follow these instructions
    case "stats":
      showStats(gameState);
      await select({message: "Press Enter to go back", choices: [{ name: "Back", value: "back" }] });
      showMainMenu(gameState);
      break;

    
    //for the reset selection case: follow these instructions
    case "reset":
      resetGame(gameState);
      console.log(chalk.blue("Stats have been reset."));
      showMainMenu(gameState);
      break;
    
    // //for the quit selection case: follow these instructions
    case "quit":
      console.log("Goodbye!");
      process.exit(0);
  }

}

// for (const [i, q] of questions.entries()) { // create a for loop that incorportaes the questions.entries method which takes two params:
   //index and element
//   const isLast = i === questions.length - 1; //define the isLast variable to be the last element in the array
//   ...
// }



// async function askQuestion(q, isLast) { //creating a helper function to help me determine if this is the last question, 
  //it contains A LOT of the logic from the gamePlay function with a few key differences/additions
//   const timer = countdownTimer(10, 1000); 
//   const selection = await Promise.race([
//     select({ message: q.question, choices: q.choices }),
//     timer.promise
//   ]);

//   timer.stop();

//   if (selection === "Time Up! Next question...") {
//     if (isLast) return "gameOver"; //if it is the last loop iteration, return game over (and exit the function?)
//     console.log(chalk.red(selection)); //otherwise log the message
//     return "timeout"; and return this timeout message (and exit the function?)
//   }

//   if (selection === q.rightanswer) {
//     console.log(chalk.green("Right answer!"));
//   } else {
//     console.log(chalk.red("Wrong answer!"));
//     return "wrong";
//   }

//   return "correct"; (and exit the function?) 

//why are there logs and returns?? won't this be confusing!!
  //return is a value; log is a message to the user
// }

async function askQuestion(q, isLast) {
//   let streaking = true;
//  for (const q of questions){
const timer = countdownTimer(10, 1000); //timer must be incorporated for this function because it is being used in selection and basically

  const selection = await Promise.race ([//parentheses before square brackets in promise.race. think of it as a function with two parameters. what are the square brackets for, then??
    select({ //i don't need to do await select since i've already done await promise.race?
        message: q.question,
        choices: q.choices
      }), timer.promise]);

      timer.stop() //stop the timer here for cleanup
  
    if(selection === "Time Up! Next question..."){
      if (isLast) {
        console.log(chalk.red("Time Up! Game Over"))
        return "gameOver";}

      console.log(chalk.red(selection))
      return "timeout"
       //how do i change this break to go to next question and restart for loop?
      
    }
      
if (selection === q.rightanswer) {
        console.log(chalk.green("Right answer!"));
}
      
        else {
        console.log(chalk.red("Wrong answer!"))
        return "wrong"
      }

      return "correct"
    }

    

//     for (const [i, q] of questions.entries()) {
//   const isLast = i === questions.length - 1;
//   const result = await askQuestion(q, isLast); // await the helper function to run and do its cooking

//how to handle the results

//   if (result === "gameOver") { //if the game is over end the loop immediately
//     streaking = false;
//     break;
//   }
//   if (result === "timeout" || result === "wrong") streaking = false;

//   updateStats(result, streaking, gameState);
// }


  //   return "Completed!";
  // // })();

  // // const result = await Promise.race([timer.promise, quizPromise]);

  // // // Stop the interval immediately if quiz finishes first
  // // timer.stop();

  // // console.log(result);

   




//1.
export async function gamePlay(gameState) {
  let streaking = true;

  for (const [i, q] of questions.entries()) {
    const isLast = i === questions.length - 1;
    const result = await askQuestion(q, isLast);

    if (result === "gameOver") {
      streaking = false;
      break; // exit quiz completely
    }

    if (result === "timeout" || result === "wrong") {
      streaking = false;
    }

    updateStats(result, streaking, gameState);
  }

  showMainMenu(); // back to main menu after loop ends
}

//2.
export function countdownTimer(startTime, interval) {
  let timer;
  const promise = new Promise(resolve => {
    timer = setInterval(() => {
      process.stdout.write(`\r ${startTime}s   `);
      startTime--;
      if (startTime < 0) {
        clearInterval(timer);
        process.stdout.write(`\n`);
        resolve("Time Up! Next question...");
      }
    }, interval);
  });

  return {
    promise,
    stop: () => clearInterval(timer)
  };
}

//3. my 3rd function updates the stats. 
    //the gameState object has three keys that this function handles updates for
      //the perfect key is updated if the user has completed the quiz and gotten everything right
      //the complete key is updated if the user has at least completed the quiz even if they haven't gotten everything right
      //otherwise, the only remaining case is that the user did not complete the quiz due to the timer running out. so the incomplete key is updated in this case
  export function updateStats(selection, streaking, gameState) {
    if (streaking) gameState.stats.perfect ++;
  else if (!selection === "timeout") gameState.stats.complete ++;
  else gameState.stats.incomplete ++;
}

//4. my 4th function displays the stats.
   //pretty straightforward this one...
   //different colors for the different stats based on worldly coloring standards
export function showStats(gameState) {
  console.log(chalk.blue("Game Statistics:"));
  console.log(chalk.green(`Perfect: ${gameState.stats.perfect}`));
  console.log(chalk.yellow(`Completed Quizzes: ${gameState.stats.complete}`));
  console.log(chalk.red(`Incomplete Quizzes: ${gameState.stats.incomplete} `));
  

}

    //5. reset the game stats by setting all the key's values to 0
  export function resetGame(gameState) {
  gameState.stats = {perfect: 0, complete: 0, incomplete: 0};
}

//finally logging the function for testing

