function runTests() {

  console.log("Running Debug Tests...");

  // =========================
  // 1. SYNTAX ERROR (FIXED)
  // =========================
  // ❌ Wrong:
  // let a = 10

  // ✅ Fixed:
  let a = 10;
  console.log("Syntax Fix:", a);


  // =========================
  // 2. RUNTIME ERROR (FIXED)
  // =========================
  // ❌ Wrong:
  // console.log(x); // x not defined

  // ✅ Fixed:
  let x = 5;
  console.log("Runtime Fix:", x);


  // =========================
  // 3. LOGIC ERROR (FIXED)
  // =========================
  // ❌ Wrong:
  // if (a = 5)

  // ✅ Fixed:
  if (a === 10) {
    console.log("Logic Fix: Correct condition");
  }


  // =========================
  // 4. FUNCTION ERROR (FIXED)
  // =========================
  // ❌ Wrong:
  // function greet(name {
  
  // ✅ Fixed:
  function greet(name) {
    return "Hello " + name;
  }

  console.log(greet("John"));


  // =========================
  // 5. ARRAY ERROR (FIXED)
  // =========================
  const numbers = [1, 2, 3];

  // ❌ Wrong:
  // numbers.lenght

  // ✅ Fixed:
  console.log("Array Length:", numbers.length);


  // =========================
  // 6. OBJECT ERROR (FIXED)
  // =========================
  const user = {
    name: "Alice"
  };

  // ❌ Wrong:
  // console.log(user.age);

  // ✅ Fixed:
  console.log("Object Name:", user.name);


  console.log("All tests completed.");
}