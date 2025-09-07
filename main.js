import HashMap from "./hash-map.js";

const test = new HashMap();
test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

//---Overwrite nodes---
test.set("hat", "cyan");
test.set("dog", "darkbrown");
// console.log(test.length());
// console.log(test.capacity);


//--- Resize array---
test.set("moon", "silver");
console.log(test.length());
console.log(test.capacity);

// // Overwrite
// test.set("jacket", "darkblue");
// console.log(test.get("jacket"));

// // found, true
// console.log(test.has("lion"));
// // not found, false
// console.log(test.has("zebra"));

// // Remove found, true
// console.log(test.remove("dog"));
// // not found, false
// console.log(test.remove("cat"));
// console.log(test.length());

// Clear all entries
// test.clear();
// console.log(test.capacity);
// console.log(test.length());

// console.log(test.keys());
// console.log(test.values());
console.log(test.entries());