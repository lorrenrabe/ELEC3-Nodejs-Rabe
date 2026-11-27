const _ = require("lodash");
const packageInfo = require("./package.json");

console.log("===== N1: PROJECT SETUP AND PACKAGE MANAGEMENT =====");
console.log("Student:", "Lorren D. Rabe");
console.log("Section:", "IV-BSIT A");
console.log("Project Name:", packageInfo.name);
console.log("Version:", packageInfo.version);
console.log("Description:", packageInfo.description);
console.log("Main Entry:", packageInfo.main);
console.log("Lodash Test:", _.capitalize("node.js packages installed successfully"));
console.log("N1 application is running successfully!");
