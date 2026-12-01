const path = require("path");
const path = require("path");

const filePath =
  "C:\Users\tarun\OneDrive\ドキュメント\PracticeCodes\Backend\nodejs\pathModule\index.js";

// console.log("Filename : ",__filename);
// console.log("Directory name : ",__dirname);

// console.log("Basename : ",path.basename(filePath));
// console.log("Resolve", path.resolve(filePath));
// console.log("Resolve", path.sep);
// console.log("Extension", path.extname(filePath));

const parse = path.parse(filePath);
console.log("Parse : ", parse);
console.log("Dir".parse.dir);
console.log("Base".parse.base);
