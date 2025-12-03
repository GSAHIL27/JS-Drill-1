// The dealer needs the information on the last car in their inventory. Execute a function to find what the make and model of the last car in the inventory is?  Log the make and model into the console in the format of:

import {inventory} from "../data.js";

function problem2() {
  let lastCar = null;

  for (let i = 0; i < inventory.length; i++) {
    if (i === inventory.length - 1) {
      lastCar = inventory[i];
    }
  }

  return lastCar;
}
export { problem2 };