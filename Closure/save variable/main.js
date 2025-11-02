function createCounter() {
  let count = 0;
  return function () {
    count++;
    console.log(`Count: ${count}`);
  };
}
const counter = createCounter();
document.getElementById("btn").addEventListener("click", counter);
