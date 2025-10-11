/// --- Map & Filter Function ---
let names = ["John", "Jane", "Doe"];

// -- Map Function
names.map((e) => {
  console.log(e + "1");
});

// -- Map in React --
names.map((name) => {
  return <h1>{name}</h1>;
});

// -- Filter Function --
names.filter((e) => {
  e !== "Jane" && console.log(e);
});
