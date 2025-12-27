const fs = require("fs");
const path = require("path");
const dirPath = path.join(__dirname, "crud");
const filePath = `${dirPath}/apple.txt`;

//fs.writeFileSync(filePath, "this is a simple test file indeed");

// fs.readFile(filePath, "utf-8", (err, item) => {
//   console.log(item);
// });

// fs.appendFile(filePath, "this is a new line", (err) => {
//   if (!err) console.log("file is updated");
// });

// fs.rename(filePath, `${dirPath}/fruit.txt`, (err) => {
//   if (!err) console.log("file is renamed");
// });

fs.unlinkSync(`${dirPath}/fruit.txt`);
