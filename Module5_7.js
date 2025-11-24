// Parent Class
class Animal {
    constructor(name) {
        this.name = name;
    }

    eat() {
        console.log(this.name + " is eating.");
    }
}

// Child Class (inherits from Animal)
class Dog extends Animal {
    constructor(name, breed) {
        super(name); // calling parent constructor
        this.breed = breed;
    }

    bark() {
        console.log(this.name + " is barking! Woof woof!");
    }
}

// Another Child Class
class Cat extends Animal {
    constructor(name, color) {
        super(name);
        this.color = color;
    }

    meow() {
        console.log(this.name + " says meow!");
    }
}

// Creating objects
let dog1 = new Dog("Bruno", "Labrador");
let cat1 = new Cat("Kitty", "White");

// Calling parent + child methods
dog1.eat();     // from Animal
dog1.bark();    // from Dog

cat1.eat();     // from Animal
cat1.meow();    // from Cat
