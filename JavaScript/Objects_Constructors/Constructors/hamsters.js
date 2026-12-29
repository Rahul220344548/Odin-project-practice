let hamster = {
    stomach: [],

    eat(food) {
        this.stomach = [food];
    },
   
};

let speedy = {

};

let lazy = {

};

Object.setPrototypeOf(speedy, hamster);
Object.setPrototypeOf(lazy, hamster);

speedy.eat("apples");
console.log(speedy.stomach);
console.log(lazy.stomach);