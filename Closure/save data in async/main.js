function asyncCounter() {
  let count = 0;
  return function () {
    setTimeout(() => {
      count++;
      console.log(`count: ${count}`);
    }, 1000);
  };
}
const counter = asyncCounter();
counter();
counter();
counter();
