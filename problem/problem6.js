// A buyer is interested in seeing only BMW and Audi cars within the inventory.  Execute a function and return an array that only contains BMW and Audi cars.  Once you have the BMWAndAudi array, use JSON.stringify() to show the results of the array in the console.

import { inventory } from "../data.js";

function problem6() {
  let result = [];
  for (let i = 0; i < inventory.length; i++) {
    let car = inventory[i];
    if (car.car_make === "BMW" || car.car_make === "Audi") {
      result.push(car);
    }
  }
  return result;
}
export{problem6};
