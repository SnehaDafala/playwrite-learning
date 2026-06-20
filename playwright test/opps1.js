class Human {
    constructor() {
        this.name = "";
        this.age = 0;
    }

    talk(content) {
        console.log(this.name, "->", content);
    }
}

const h1 = new Human();
h1.name = "Sid";
h1.talk("Hello All");

const h2 = new Human();
h2.name = "Sneha";
h2.talk("hey hi hello, how are you");