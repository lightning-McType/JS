/**
 * ============================================
 * PRACTICE EXERCISES: 'this' IN JAVASCRIPT
 * ============================================
 * 
 * Try to predict the output before running each exercise.
 * Then uncomment and run to check your answers.
 */

console.log("=== EXERCISE 1: Basic Method Call ===");
const obj1 = {
    name: "Object1",
    getName: function() {
        return this.name;
    }
};
console.log("Expected: Object1");
console.log("Actual:", obj1.getName());


console.log("\n=== EXERCISE 2: Extracted Method ===");
const obj2 = {
    name: "Object2",
    getName: function() {
        return this.name;
    }
};
const getNameFunc = obj2.getName;
console.log("Expected: undefined (or error)");
console.log("Actual:", getNameFunc()); // What happens?


console.log("\n=== EXERCISE 3: Arrow Function as Method ===");
const obj3 = {
    name: "Object3",
    getName: () => {
        return this.name;
    }
};
console.log("Expected: undefined");
console.log("Actual:", obj3.getName());


console.log("\n=== EXERCISE 4: Nested Functions ===");
const obj4 = {
    name: "Object4",
    outer: function() {
        console.log("Outer 'this':", this.name);
        
        function inner() {
            console.log("Inner 'this':", this.name);
        }
        inner();
        
        const innerArrow = () => {
            console.log("Inner arrow 'this':", this.name);
        };
        innerArrow();
    }
};
obj4.outer();


console.log("\n=== EXERCISE 5: setTimeout ===");
const obj5 = {
    name: "Object5",
    delayed: function() {
        setTimeout(function() {
            console.log("setTimeout regular:", this.name);
        }, 100);
        
        setTimeout(() => {
            console.log("setTimeout arrow:", this.name);
        }, 200);
    }
};
obj5.delayed();


console.log("\n=== EXERCISE 6: call() and apply() ===");
function greet(greeting, punctuation) {
    return `${greeting}, I'm ${this.name}${punctuation}`;
}

const person1 = { name: "Alice" };
const person2 = { name: "Bob" };

console.log("call():", greet.call(person1, "Hello", "!"));
console.log("apply():", greet.apply(person2, ["Hi", "?"]));


console.log("\n=== EXERCISE 7: bind() ===");
const obj7 = {
    value: 100,
    multiply: function(factor) {
        return this.value * factor;
    }
};

const boundMultiply = obj7.multiply.bind(obj7);
console.log("Bound function:", boundMultiply(5));

const obj8 = { value: 200 };
const boundToObj8 = obj7.multiply.bind(obj8);
console.log("Bound to different object:", boundToObj8(5));


console.log("\n=== EXERCISE 8: Constructor ===");
function Person(name) {
    this.name = name;
    this.introduce = function() {
        return `I'm ${this.name}`;
    };
}

const person3 = new Person("Charlie");
console.log("Constructor:", person3.introduce());


console.log("\n=== EXERCISE 9: Class Methods ===");
class Counter {
    constructor(count) {
        this.count = count;
    }
    
    increment() {
        this.count++;
        return this.count;
    }
    
    getCount = () => {
        return this.count;
    }
}

const counter = new Counter(10);
console.log("Class method:", counter.increment());
console.log("Arrow method:", counter.getCount());


console.log("\n=== EXERCISE 10: Array Methods ===");
const obj10 = {
    items: [1, 2, 3, 4, 5],
    multiplier: 2,
    multiply: function() {
        return this.items.map(function(item) {
            return item * this.multiplier; // What happens here?
        });
    },
    multiplyArrow: function() {
        return this.items.map((item) => {
            return item * this.multiplier; // What happens here?
        });
    }
};
console.log("Regular map:", obj10.multiply());
console.log("Arrow map:", obj10.multiplyArrow());


console.log("\n=== EXERCISE 11: Chained Methods ===");
const calculator = {
    value: 0,
    add: function(num) {
        this.value += num;
        return this; // Returning 'this' enables chaining
    },
    multiply: function(num) {
        this.value *= num;
        return this;
    },
    getValue: function() {
        return this.value;
    }
};

console.log("Method chaining:", calculator.add(5).multiply(2).getValue());


console.log("\n=== EXERCISE 12: Tricky Case ===");
const obj12 = {
    name: "Original",
    getName: function() {
        return this.name;
    }
};

const obj13 = {
    name: "New",
    getName: obj12.getName
};

console.log("obj12.getName():", obj12.getName());
console.log("obj13.getName():", obj13.getName());


console.log("\n=== EXERCISE 13: Arrow Function in Object Literal ===");
const obj14 = {
    name: "Test",
    regular: function() {
        return () => {
            return this.name;
        };
    },
    arrow: () => {
        return () => {
            return this.name;
        };
    }
};

const regularResult = obj14.regular();
const arrowResult = obj14.arrow();

console.log("Regular returns arrow:", regularResult());
console.log("Arrow returns arrow:", arrowResult());


console.log("\n=== EXERCISE 14: call() with null/undefined ===");
function testThis() {
    return this;
}

console.log("call(null):", testThis.call(null)); // In non-strict: global, strict: null
console.log("call(undefined):", testThis.call(undefined));


console.log("\n=== EXERCISE 15: bind() with new ===");
function Car(brand) {
    this.brand = brand;
}

const BoundCar = Car.bind({ brand: "Default" });
const car1 = new BoundCar("Toyota");
console.log("Bound constructor:", car1.brand);

