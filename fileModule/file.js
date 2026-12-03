import fs from "fs";

// Create File - fs.writefile
// Read File - fs.readfile
// Update file - fs.appendfile
// Delete File - fs.unlink
// Create Folder - fs.mkdir
// Delete Folder - fs.rmdir
// Rename - fs.rename

// Create File
// Sync

// fs.writeFileSync("notes3.txt","notes page")
// console.log("File is created!");

// Async

// fs.writeFile("notes1.txt", "async notes page", (err)=>{
//     if(err){
//         console.log(error);
//     }else {
//         console.log("File is created!");
//     }
// })

// Read File
// Sync

// const readFile = fs.readFileSync("notes.txt", "utf-8");
// console.log("Data : ", readFile);

// Async

// fs.readFile("notes.txt", "utf-8", (err, result) => {
//   if (err) {
//     console.log("Error", err);
//   } else {
//     console.log("Data : ", result);
//   }
// });

// Update file
// Sync

// const updateFile = fs.appendFileSync("notes.txt", "Updated Data");
// console.log("File is Updated");

// Async
// fs.appendFile("notes.txt", "\n New data added", (err, result) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("File is Updated");
//   }
// });

// Delete File
// Sync

// const deleteFile = fs.unlinkSync("notes.txt");
// console.log("File is deleted");

// Async
// fs.unlink("Github.txt", (err)=>{
//     if(err){
//         console.log("Error",err);
//     }console.log("file is deleted");
// })

// Create Folder
// Sync

// const createFolder = fs.mkdirSync("pathModule")
// console.log("Folder is created");

// const createFolder = fs.mkdirSync("Backend/nodejs", { recursive: true });
// console.log("Folder is created");

// Async

// fs.mkdir("Database", (err) => {
//   if (err) {
//     console.log(err);
//   }
//   console.log("Folder is created");
// });

// fs.mkdir("Folder/Database", { recursive: true }, (err) => {
//   if (err) {
//     console.log(err);
//   }
//   console.log("Folder is created");
// });

// Delete Folder
// Sync

// const delFol = fs.rmdirSync("DATABASE");
// console.log("Folder is deleted");

// Async
// fs.rmdir("Folder", (err) => {
//   if (err) {
//     console.log(err);
//   }
//   console.log("folder is deleted");
// });

// Rename
// Sync

// const rename = fs.renameSync("LOGS.Txt", "Example.txt")
// console.log("File is renamed");

// const rename = fs.renameSync("Frontend", "Backend")
// console.log("Folder is renamed");

// Async

// fs.rename("Backend", "DATABASE", (err) => {
//   if (err) {
//     console.log(err);
//   }
//   console.log("Folder is renamed");
// });

// fs.rename("Example.txt", "LOGS.Txt", (err) => {
//   if (err) {
//     console.log(err);
//   }
//   console.log("Folder is renamed");
// });

// if (fs.existsSync("sum.js")) {
//   console.log("file exists");
// } else {
//   console.log("file does not exists");
// }

// fs.renameSync("add.js","sum-copy.js");

// fs.readdirSync(".")   //read files in a directory
