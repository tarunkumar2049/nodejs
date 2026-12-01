const os = require("os");

console.log("Architecture : ", os.arch());
// console.log("CPUs : ", os.cpus());
console.log("Free Memory : ", ((os.freemem())*9.3132257461548E-10).toFixed(2), "GB");
console.log("Total Memory : ", ((os.totalmem())*9.3132257461548E-10).toFixed(2), "GB");

console.log("Home Directory : ",os.homedir());
console.log("Hostname : ",os.hostname());
console.log("Machine : ",os.machine());
// console.log("Network Interface : ",os.networkInterfaces());
console.log("Platform : ",os.platform());
console.log("Release version : ",os.release());
console.log("Temp Directory : ",os.tmpdir());
console.log("Type : ",os.type());
console.log("Uptime : ",((os.uptime())/3600).toFixed(2), "hours");
console.log("User Info : ",os.userInfo());
console.log("Version : ",os.version());
