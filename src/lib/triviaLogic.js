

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
//1.
export async function gamePlay(gameState) {
  let streaking = true;
  const timer = countdownTimer(20, 1000);

  const quizPromise = (async () => {
    for (const q of questions) {
      const selection = await select({
        message: q.question,
        choices: q.choices
      });

      if (selection === q.rightanswer) {
        console.log("Right answer!");
      } else {
        console.log("Wrong answer!");
        streaking = false;
      }
    }
    return "Completed!";
  })();

  const result = await Promise.race([timer.promise, quizPromise]);

  // Stop the interval immediately if quiz finishes first
  timer.stop();

  console.log(result);
  updateStats(result, streaking, gameState);
  showMainMenu();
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
        resolve("Time Up! Game Over");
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
  export function updateStats(result, streaking, gameState) {
    if (result === "Completed!" && streaking) gameState.stats.perfect ++;
  else if (result === "Completed!") gameState.stats.complete ++;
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

