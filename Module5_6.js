// Creating a class
class Student {
    // Constructor: runs when an object is created
    constructor(name, age, grade) {
        this.name = name;     // property
        this.age = age;       // property
        this.grade = grade;   // property
    }

    // Method 1
    introduce() {
        console.log("Hi, I am " + this.name + " and I am " + this.age + " years old.");
    }

    // Method 2
    showGrade() {
        console.log(this.name + "'s grade is: " + this.grade);
    }
}

// Creating objects (instances of the class)
let student1 = new Student("Akshaya", 18, "A");
let student2 = new Student("Rahul", 16, "B");

// Calling methods
student1.introduce();
student1.showGrade();

student2.introduce();
student2.showGrade();
