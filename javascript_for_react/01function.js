/// --- JS Functions ---

// -- Syntax 1 --
function DoSomething() {}

// When exporting Syntax 1
export default function DoSomething() {}

// -- Syntax 2 -- (Preferred)
const DoSomething = () => {};

// When export Syntax 2
export const DoSomething = () => {};

/// --- Example component in React ---
const MyComponent = () => {
  return <div>component 1</div>;
};

/// --- Anonymous Function(Function without Name) ---
<div>
  {/* Typical onClick */}
  <div>
    <button onClick={DoSomething /* Usually Function Name Here */}></button>
  </div>
  {/* Anonymous Function */}
  <div>
    <button
      onClick={() => {
        console.log("Button Clicked!");
      }}
    ></button>
  </div>
</div>;
