// Name: Mariel Viray
// Section: IV-BSIT B
// Activity: N3 - File Manager
// Date: November 29, 2026

const fs = require("fs");
const path = require("path");

const filesFolder = path.join(__dirname, "files");

if (!fs.existsSync(filesFolder)) {
  fs.mkdirSync(filesFolder);
}

const command = process.argv[2];
const fileName = process.argv[3];
const content = process.argv[4];

console.log(command, fileName, content);