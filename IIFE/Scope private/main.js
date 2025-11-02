(function () {
  const apiKey = "Hello inside";
  console.log("API Key trong IIFE:", apiKey);
})();
const apiKey = "Hello outside";
console.log("API Key ngoài IIFE:", apiKey);
