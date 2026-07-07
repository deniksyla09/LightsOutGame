// Add an event listener for the DOMContentLoaded event
window.addEventListener("DOMContentLoaded", domLoaded);

// Declare the object that stores information about the current game 
const currentGame = {
   "rowCount": 3,
   "columnCount": 3,
   "lights": [
      true, true, true,
      true, true, true,
      true, true, true
   ],
   "startTime": new Date(),
   
   // Next two properties are for auto-solving
   "toggleHistory": [],
   "autoSolveIntervalID" : 0
};

// Returns true if all lights in the game grid are off, false otherwise.
function allLightsOut(game) {
   for (let i = 0; i < game.lights.length; i++) {
      // Even one light being on implies that not all are out/off
      if (game.lights[i]) {
         return false;
      }
   }
   
   // All lights were checked and none are on, so lights are out!
   return true;
}

// Checks to see if the game is won. If so, a message is displayed in the 
// information <div> and true is returned. Otherwise false is returned.
function checkForWin(game) {
   if (allLightsOut(game)) {
      // Compute the time taken to solve the puzzle
      const now = new Date();
      const timeTaken = Math.floor((now - game.startTime) / 1000);
      
      // Display message
      const infoDIV = document.getElementById("information");
      infoDIV.innerHTML = "You win! Solved in " + timeTaken + " seconds";
      
      // If active, clear the auto-solve interval
      if (game.autoSolveIntervalID) {
         clearInterval(game.autoSolveIntervalID);
         game.autoSolveIntervalID = 0;
      }
      
      return true; // game is won
   }
   
   return false; // game is not won
}

// Handles a click at the specified location. Toggles lights, updates
// the HTML grid on the page, and checks to see if the game is won.
function clickLight(game, row, column) {
   // Ignore if the game is already won or is auto-solving
   if (allLightsOut(game) || game.autoSolveIntervalID) {
      return;
   }
   
   // Toggle the appropriate lights
   toggle(game, row, column);
   
   // Store in toggle history so auto-solver can complete the game
   game.toggleHistory.push([row, column]);
   
   // Update the HTML grid
   updateGridButtons(game);
   
   // Check to see if the game is won