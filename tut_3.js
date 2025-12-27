//node js archetecture how it works and what goes around

console.log("starting up");

setTimeout(() => {
  console.log("2 second timer");
}, 2000);

setTimeout(() => {
  console.log("0 second timer");
}, 0);

console.log("finishing up");
