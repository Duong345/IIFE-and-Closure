const counter = (function () {
  let count = 0;
  return function () {
    count++;
    console.log(`Clicked ${count} times`);
  };
})();
document.getElementById("btn").addEventListener("click", counter);
