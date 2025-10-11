/// --- Object Declaration ---
const student = {
  name: "Immanuel",
  age: "21",
  dept: "ECE",
};

// -- Typical assigning Object Values to Variables --
const name = student.name;
const age = student.age;
const dept = student.dept;

// -- Assigning values to variable in React(Efficient) --
const { name1, age1, dept1 } = student;

/// --- Same variable name in Object ---
const subject = "Computer Science";
const marks = 90;

const object2 = {
  subject /* Instead of subject = subject */,
  marks /* Instead of marks = marks */,
};

/// --- Consider two objects with same KEYS but one change in VALUES ---
const person2 = {...student, name: "Jeyam"}; /* Spread Operator is used (...) */

    // -- Can be used in Arrays too --
const names = ["Immanuel", "Antony", "Jeyam"];
const names2 = [...names, "John", "Jane"];
console.log(names);

