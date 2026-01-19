/**
 * ============================================
 * COMPREHENSIVE GUIDE TO 'this' IN JAVASCRIPT
 * ============================================
 * 
 * 'this' is a special keyword that refers to the context in which a function is executed.
 * Its value depends on HOW and WHERE the function is called, not where it's defined.
 */

console.log("=== 1. GLOBAL CONTEXT ===");
// In the global scope (outside any function), 'this' refers to the global object
// In browsers: window object
// In Node.js: global object
console.log("Global 'this':", this); // In Node.js: {} (module scope), in browser: Window object

// In strict mode, global 'this' is undefined
function checkGlobalThis() {
    'use strict';
    console.log("Global 'this' in strict mode:", this); // undefined
}
checkGlobalThis();


console.log("\n=== 2. FUNCTION CONTEXT ===");
// In a regular function, 'this' depends on how the function is called

// Case 1: Regular function call (not as a method)
function regularFunction() {
    console.log("Regular function 'this':", this);
    // In non-strict mode: global object (window/global)
    // In strict mode: undefined
}
regularFunction(); // 'this' is global object or undefined

// Case 2: Function called as a method
const obj = {
    name: "John",
    greet: function() {
        console.log("Method 'this':", this);
        console.log("Hello, I'm", this.name);
    }
};
obj.greet(); // 'this' refers to 'obj'


console.log("\n=== 3. METHOD CONTEXT ===");
const person = {
    firstName: "John",
    lastName: "Doe",
    fullName: function() {
        return this.firstName + " " + this.lastName;
    },
    // Nested function - loses 'this' context!
    introduce: function() {
        console.log("My name is", this.fullName());
        
        // Inner function loses 'this' context
        function innerFunction() {
            console.log("Inner function 'this':", this); // undefined or global
            // console.log(this.firstName); // ERROR!
        }
        innerFunction();
        
        // Solution 1: Store 'this' in a variable
        const self = this;
        function innerFunctionWithSelf() {
            console.log("Using self:", self.firstName);
        }
        innerFunctionWithSelf();
        
        // Solution 2: Use arrow function (preserves 'this')
        const innerArrow = () => {
            console.log("Arrow function preserves 'this':", this.firstName);
        };
        innerArrow();
    }
};
person.introduce();


console.log("\n=== 4. ARROW FUNCTIONS ===");
// Arrow functions DON'T have their own 'this'
// They inherit 'this' from the enclosing lexical scope

const arrowExample = {
    name: "Arrow Example",
    
    // Regular function - 'this' is dynamic
    regularMethod: function() {
        console.log("Regular method 'this':", this.name);
        
        setTimeout(function() {
            console.log("setTimeout with regular function:", this.name); // undefined!
        }, 100);
    },
    
    // Arrow function - 'this' is lexical (from enclosing scope)
    arrowMethod: function() {
        console.log("Arrow method outer 'this':", this.name);
        
        setTimeout(() => {
            console.log("setTimeout with arrow function:", this.name); // Works!
        }, 200);
    },
    
    // Arrow function as method - 'this' comes from global scope!
    badArrowMethod: () => {
        console.log("Arrow as method 'this':", this.name); // undefined!
    }
};
arrowExample.regularMethod();
setTimeout(() => arrowExample.arrowMethod(), 300);
setTimeout(() => arrowExample.badArrowMethod(), 400);


console.log("\n=== 5. CONSTRUCTOR CONTEXT ===");
// When a function is called with 'new', 'this' refers to the newly created object

function Person(name, age) {
    this.name = name;
    this.age = age;
    this.introduce = function() {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old`;
    };
}

const person1 = new Person("Alice", 30);
const person2 = new Person("Bob", 25);
console.log(person1.introduce());
console.log(person2.introduce());

// What happens without 'new'?
const person3 = Person("Charlie", 35); // 'this' is global object!
console.log("Global name:", global.name); // "Charlie" (in Node.js)


console.log("\n=== 6. EXPLICIT BINDING (call, apply, bind) ===");

const car = {
    brand: "Toyota",
    model: "Camry",
    getInfo: function(year, color) {
        return `${this.brand} ${this.model} ${year} - ${color}`;
    }
};

const anotherCar = {
    brand: "Honda",
    model: "Civic"
};

// call() - calls function with specified 'this' and arguments individually
console.log("Using call():", car.getInfo.call(anotherCar, 2023, "Red"));

// apply() - calls function with specified 'this' and arguments as array
console.log("Using apply():", car.getInfo.apply(anotherCar, [2023, "Blue"]));

// bind() - returns a new function with 'this' permanently bound
const boundGetInfo = car.getInfo.bind(anotherCar);
console.log("Using bind():", boundGetInfo(2023, "Green"));

// bind() with partial arguments
const boundWithYear = car.getInfo.bind(anotherCar, 2023);
console.log("Bound with partial args:", boundWithYear("Silver"));


console.log("\n=== 7. CLASS CONTEXT ===");
class Animal {
    constructor(name) {
        this.name = name;
    }
    
    // Regular method - 'this' refers to instance
    speak() {
        return `${this.name} makes a sound`;
    }
    
    // Arrow function property - 'this' is lexical (bound to instance)
    arrowSpeak = () => {
        return `${this.name} makes a sound (arrow)`;
    }
    
    // Method that uses callbacks
    delayedSpeak() {
        setTimeout(function() {
            console.log("Delayed (regular):", this.name); // undefined!
        }, 100);
        
        setTimeout(() => {
            console.log("Delayed (arrow):", this.name); // Works!
        }, 200);
    }
}

const dog = new Animal("Buddy");
console.log(dog.speak());
console.log(dog.arrowSpeak());
dog.delayedSpeak();


console.log("\n=== 8. EVENT HANDLERS ===");
// In DOM event handlers, 'this' refers to the element that triggered the event

// Example (would work in browser):
/*
const button = document.querySelector('button');
button.addEventListener('click', function() {
    console.log(this); // The button element
});

// Arrow function loses 'this' context in event handlers
button.addEventListener('click', () => {
    console.log(this); // window/global, not the button!
});
*/


console.log("\n=== 9. COMMON PITFALLS AND SOLUTIONS ===");

// Pitfall 1: Losing 'this' when extracting method
const calculator = {
    value: 10,
    add: function(num) {
        return this.value + num;
    }
};

const addFunction = calculator.add;
console.log("Extracted method:", addFunction(5)); // NaN (this.value is undefined)

// Solution 1: Use bind()
const boundAdd = calculator.add.bind(calculator);
console.log("Bound method:", boundAdd(5)); // 15

// Solution 2: Call directly
console.log("Direct call:", calculator.add(5)); // 15

// Solution 3: Use arrow function when defining
const calculator2 = {
    value: 10,
    add: (num) => {
        // This won't work! Arrow function doesn't have 'this'
        // return this.value + num; // undefined
    }
};

// Better: Use arrow function in callback
const calculator3 = {
    value: 10,
    add: function(num) {
        return this.value + num;
    },
    addMultiple: function(numbers) {
        return numbers.map(num => this.add(num)); // Arrow preserves 'this'
    }
};
console.log("Using arrow in callback:", calculator3.addMultiple([1, 2, 3]));


console.log("\n=== 10. ADVANCED: 'this' IN PROTOTYPE CHAIN ===");
function Vehicle(type) {
    this.type = type;
}

Vehicle.prototype.getType = function() {
    return this.type;
};

const vehicle = new Vehicle("Car");
console.log("Prototype method:", vehicle.getType()); // 'this' refers to vehicle instance


console.log("\n=== 11. ADVANCED: 'this' WITH GETTERS/SETTERS ===");
const user = {
    firstName: "John",
    lastName: "Doe",
    get fullName() {
        return `${this.firstName} ${this.lastName}`;
    },
    set fullName(name) {
        const parts = name.split(" ");
        this.firstName = parts[0];
        this.lastName = parts[1];
    }
};
console.log("Getter 'this':", user.fullName);
user.fullName = "Jane Smith";
console.log("After setter:", user.firstName, user.lastName);


console.log("\n=== 12. SUMMARY: RULES FOR 'this' ===");
console.log(`
1. Global context: 'this' = global object (or undefined in strict mode)
2. Method call: 'this' = object calling the method
3. Constructor call (new): 'this' = newly created object
4. call/apply/bind: 'this' = explicitly specified object
5. Arrow functions: 'this' = 'this' from enclosing lexical scope
6. Event handlers: 'this' = element that triggered the event

Remember: 'this' is determined at CALL TIME, not definition time!
`);

