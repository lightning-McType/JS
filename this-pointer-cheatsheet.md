# JavaScript 'this' Keyword - Interview Cheat Sheet

## Quick Reference

### The Golden Rule
**'this' is determined at CALL TIME, not definition time!**

---

## 1. Global Context
```javascript
console.log(this); // In browser: window, In Node.js: {} (module scope)
```

**Strict Mode:**
```javascript
'use strict';
function test() {
    console.log(this); // undefined
}
```

---

## 2. Method Call
```javascript
const obj = {
    name: "John",
    greet: function() {
        return this.name; // 'this' = obj
    }
};
obj.greet(); // "John"
```

---

## 3. Regular Function Call
```javascript
function test() {
    return this; // global object (or undefined in strict mode)
}
test();
```

---

## 4. Constructor Call (new)
```javascript
function Person(name) {
    this.name = name; // 'this' = newly created object
}
const person = new Person("Alice");
```

---

## 5. Arrow Functions
**Key Point:** Arrow functions DON'T have their own 'this'. They inherit from lexical scope.

```javascript
const obj = {
    name: "Test",
    regular: function() {
        setTimeout(function() {
            console.log(this.name); // undefined!
        }, 100);
    },
    arrow: function() {
        setTimeout(() => {
            console.log(this.name); // "Test" ✓
        }, 100);
    }
};
```

**⚠️ Warning:** Don't use arrow functions as object methods if you need dynamic 'this':
```javascript
const obj = {
    name: "Test",
    bad: () => {
        return this.name; // undefined! 'this' comes from global scope
    }
};
```

---

## 6. Explicit Binding

### call()
```javascript
function greet() {
    return `Hello, ${this.name}`;
}
greet.call({name: "Alice"}); // "Hello, Alice"
```

### apply()
```javascript
function add(a, b) {
    return this.value + a + b;
}
add.apply({value: 10}, [5, 3]); // 18
```

### bind()
```javascript
const bound = greet.bind({name: "Bob"});
bound(); // "Hello, Bob"
```

---

## 7. Common Interview Questions

### Q: What will this print?
```javascript
const obj = {
    name: "Test",
    getName: function() {
        return this.name;
    }
};
const getName = obj.getName;
getName(); // undefined (lost context)
```

### Q: How to fix it?
```javascript
// Solution 1: bind()
const getName = obj.getName.bind(obj);

// Solution 2: arrow function (if defining new)
const obj2 = {
    name: "Test",
    getName: function() {
        const self = this;
        return function() {
            return self.name;
        };
    }
};
```

### Q: Arrow function vs Regular function
```javascript
const obj = {
    name: "Test",
    regular: function() {
        return this.name; // "Test"
    },
    arrow: () => {
        return this.name; // undefined
    }
};
```

---

## 8. Priority Rules (Order of Precedence)

1. **new binding** - `new` keyword creates new object
2. **Explicit binding** - `call()`, `apply()`, `bind()`
3. **Implicit binding** - Method call on object
4. **Default binding** - Global object (or undefined in strict mode)

---

## 9. Common Pitfalls

### ❌ Pitfall 1: Extracting method
```javascript
const obj = {name: "Test", getName: function() { return this.name; }};
const getName = obj.getName;
getName(); // undefined
```

### ✅ Solution: Use bind()
```javascript
const getName = obj.getName.bind(obj);
```

### ❌ Pitfall 2: Callback functions
```javascript
const obj = {
    items: [1, 2, 3],
    multiplier: 2,
    multiply: function() {
        return this.items.map(function(item) {
            return item * this.multiplier; // undefined!
        });
    }
};
```

### ✅ Solution: Arrow function
```javascript
multiply: function() {
    return this.items.map((item) => {
        return item * this.multiplier; // Works!
    });
}
```

### ❌ Pitfall 3: Nested functions
```javascript
const obj = {
    name: "Test",
    outer: function() {
        function inner() {
            return this.name; // undefined!
        }
        return inner();
    }
};
```

### ✅ Solution: Store 'this' or use arrow
```javascript
outer: function() {
    const self = this;
    function inner() {
        return self.name; // Works!
    }
    return inner();
}
```

---

## 10. Interview Tips

1. **Always ask:** "How is this function being called?"
2. **Remember:** Arrow functions = lexical 'this', Regular functions = dynamic 'this'
3. **Know the difference:** `call()` vs `apply()` vs `bind()`
4. **Practice:** Method extraction, callbacks, nested functions
5. **Understand:** When to use arrow functions vs regular functions

---

## Quick Test Yourself

```javascript
// What does 'this' refer to in each case?

1. function test() { return this; }
   test(); // ?

2. const obj = { test: function() { return this; } };
   obj.test(); // ?

3. const test = obj.test;
   test(); // ?

4. const obj2 = { test: () => { return this; } };
   obj2.test(); // ?

5. function Person() { this.name = "Test"; }
   const p = new Person(); // this in Person = ?

6. function test() { return this; }
   test.call({name: "Alice"}); // ?
```

---

## Key Takeaways for Interview

- **'this' is dynamic** - determined by how function is called
- **Arrow functions preserve lexical 'this'** - use for callbacks
- **Regular functions have dynamic 'this'** - use for methods
- **bind/call/apply** - explicit control over 'this'
- **Common issue** - losing 'this' when extracting methods or in callbacks

