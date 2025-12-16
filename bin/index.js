#!/usr/bin/env node 

import { program } from "commander";  //cli functionality
import gameState from "../src/lib/state.js"; //game State object
import { showMainMenu } from "../src/lib/triviaLogic.js"; //showMainMenu function is imported to start off the game and get it running

showMainMenu(); //call showMainMenu
program.parse(process.argv); //command processing 