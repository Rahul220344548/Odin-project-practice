let animal = {
  eats: true,
  walk() {
    console.log("Animal Walk");
  }
};

let rabbit = {
  jumps: true
};



let longEar = {
  earLength: 10,
}

Object.setPrototypeOf(rabbit, animal);
// Object.setPrototypeOf(longEar, rabbit);


for (let prop in rabbit) {
  let isOwn = rabbit.hasOwnProperty(prop);

  if (isOwn) {
    console.log(`Our: ${prop}`);
  } else { 
    console.log(`Inherited: ${prop}`);
  }
}
