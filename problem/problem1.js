// The dealer can't recall the information for a car with an id of 33 on his lot. Help the dealer find out which car has an id of 33 by calling a function that will return the data for that car. Then log the car's year, make, and model in the console log in the format of:

import { inventory } from "../data.js";


function problem1(inventory) {
  for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].id === 33) {   
      return inventory[i];
    }
  }
  return null;
}

export { problem1 };
