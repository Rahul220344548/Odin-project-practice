function Player(name, marker) {
    if (!new.target)
    {
        throw Error("You must use the 'new' operator to call the constructor");   
    }
    this.name = name;
    this.marker = marker;
    this.sayName = function () {
        console.log(this.name);
    };
}

const player1 = new Player("Rahul", "X");
console.log(player1.name);

function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");   
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.info = function () {
        console.log(`${ title } by ${author} , ${pages} pages, ${read} yet`);
    };
}

Book.prototype.reading = function () {
    return `Book: ${this.title}`;
}

const book1 = new Book("The Hobbit", "J.R.R. Tolkien", "295", "not read");

console.log(book1.reading());




