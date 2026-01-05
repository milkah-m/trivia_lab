#!/usr/bin/env node 


import { program } from "commander";  //cli functionality
import gameState from "../src/lib/state.js"; //game State object
import { showMainMenu } from "../src/lib/triviaLogic.js"; //showMainMenu function is imported to start off the game and get it running

console.log("CLI started")

await showMainMenu(); //call showMainMenu
program.parse(process.argv); //command processing 

// for (const q of questions) { // loop through the questions array
//   const timer = countdownTimer(20, 1000); // per-question timer

//   const selection = await Promise.race([ //await promise.race rather than selection. as in await the race between the player and the timer...?
//     select({ message: q.question, choices: q.choices }), //place the same select logic in there
//     timer.promise //timer.promise (where exactly was this defined and what does it even mean??)
//   ]);

//   timer.stop(); //why is timer.stop here and when is it executed... is it immediately after the race is won??

//   if (selection === "Time Up! Game Over") { //this if block is basically saying that if the game is over, log the game over message and stop the game?
//     console.log(chalk.red(selection));
//     streaking = false; //it also sets streaking to be false because it is not a perfect quiz
//     break; // stop the quiz if time runs out
//   }

//   if (selection === q.rightanswer) { //if the user's selection matches the right answer... let them know
//     console.log(chalk.green("Right answer!"));
//   } else { //finally if it is the wrong answer, let them know tooo and set streaking to be false
//     console.log(chalk.red("Wrong answer!"));
//     streaking = false;
//   }
// }

// //whyyyyy issss the time up game over if block coming first??