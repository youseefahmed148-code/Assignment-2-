// yousef ahmed c45 Node.js sun & wed 4 pm assignment 2 _01144316365
// Q 1
// const path=require("node:path");
// function logPath(){
//     console.log({File:__filename,Dir:__dirname});
// }
// logPath();
//===================================================================
// Q 2
//const path=require("node:path");
// function getFileName(path) {
//   return path.split('/').pop();
// }
// console.log(getFileName("/user/files/report.pdf"));
//===================================================================
// Q 3
//const path=require("node:path");
// function buildPath(fileobj){
//     return fileobj.dir+"/"+fileobj.name+fileobj.ext;
// }
// console.log(buildPath({dir:"/folder",name:"app",ext:".js"}));
//===================================================================
// Q 4
//const path=require("node:path");
// function getExtension(path){
//     return "." + path.split('.').pop();
// }
// console.log(getExtension("/docs/readme.md"));
//===================================================================
// Q 5
//===================================================================
// Q 6
//const path=require("node:path");
// function is_Absolute(x){
//     return path.isAbsolute(x)
// }
// console.log(is_Absolute("/home/user/file.txt"));
//===================================================================
// Q 7
//const path=require("node:path");
// function joins(...path){
//     return path.join('/')
// }
// console.log(joins("src","components", "App.js"));
//===================================================================
// Q 8
//const path=require("node:path");
// function resolvePath(relative){
//     return path.resolve(relative);
// }
// console.log(resolvePath("./index.js"));
//===================================================================
// Q 9
//const path=require("node:path");
// function join_Two_Paths(p1,p2) {
//    return `${p1.replace(/\/$/, "")}/${p2.replace(/^\//, "")}`;
// }
// console.log(join_Two_Paths("/folder1", "folder2/file.txt"));
//===================================================================
// Q 10
// const fs = require("fs");
// function deleteFileAsync(filePath) {
//   fs.unlink(filePath, (err) => {
//     if (err) {
//       console.log("Error deleting file:", err.message);
//       return;
//     }
//     const fileName = filePath.split('/').pop();
//     console.log(`The ${fileName} is deleted.`);
//   });
// }
// deleteFileAsync("/path/to/file.txt");
//===================================================================
// Q 11
// const fs = require("fs");
// function createFolderSync(folderPath) {
//   try {
//     fs.mkdirSync(folderPath);
//     return "Success";
//   } catch (err) {
//     return "Failed: " + err.message;
//   }
// }
// console.log(createFolderSync("myFolder"));
//===================================================================
// Q 12
// const EventEmitter = require("events");
// const emitter = new EventEmitter();
// emitter.on("start", () => {
//   console.log("Welcome event triggered!");
// });
// emitter.emit("start");
//===================================================================
// Q 13
// const EventEmitter = require("events");
// const emitter = new EventEmitter();
// emitter.on("login", (username) => {
//   console.log(`User logged in: ${username}`);
// });
// emitter.emit("login", "Yousef");
//===================================================================
// Q 14
// const fs = require("fs");
// function readFileSyncExample(filePath) {
//   try {
//     const data = fs.readFileSync(filePath, "utf8");
//     console.log(`the file content => "${data}"`);
//   } catch (err) {
//     console.log("Error reading file:", err.message);
//   }
// }
// readFileSyncExample("./notes.txt");
//===================================================================
// Q 15
// const fs = require("fs");
// function writeFileAsync(filePath, content) {
//   fs.writeFile(filePath, content, (err) => {
//     if (err) {
//       console.log("Error writing file:", err.message);
//       return;
//     }
//     console.log(`Content successfully written to ${filePath}`);
//   });
// }
// writeFileAsync("./async.txt", "Async save");
//===================================================================
// Q 16
// const fs = require("fs");
// function directoryExists(path) {
//   try {
//     return fs.existsSync(path) && fs.lstatSync(path).isDirectory();
//   } catch (err) {
//     return false;
//   }
// }
// console.log(directoryExists("./notes.txt"));
//===================================================================
// Q 17
// function getSystemInfo() {
//   return {
//     Platform: process.platform,
//     Arch: process.arch
//   };
// }
// console.log(getSystemInfo());

