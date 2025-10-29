const cp = require("child_process");

console.log('Open any application');

// Execute the command to open the calculator application
cp.execSync("calc");
console.log('Calculator opened');

//Reading a file
let out=cp.execSync("node abc.js")//This gives u the output of abc.js file
