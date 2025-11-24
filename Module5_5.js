let student = {
    name: "Akshaya",
    age: 18,
    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};

student.greet();  
