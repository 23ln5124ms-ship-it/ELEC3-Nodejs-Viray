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

switch (command) {
  case "create": {
    fs.writeFileSync(path.join(filesFolder, fileName), content);
    console.log("Created " + fileName);
    break;
  }
  case "read": {
    const filePath = path.join(filesFolder, fileName);
    if (!fs.existsSync(filePath)) {
      console.log("Error: " + fileName + " does not exist.");
    } else {
      console.log(fs.readFileSync(filePath, "utf8"));
    }
    break;
  }
  case "update": {
    const filePath = path.join(filesFolder, fileName);
    if (!fs.existsSync(filePath)) {
      console.log("Error: " + fileName + " does not exist.");
    } else {
      fs.appendFileSync(filePath, "\n" + content);
      console.log("Updated " + fileName);
    }
    break;
  }
  case "delete": {
    const filePath = path.join(filesFolder, fileName);
    if (!fs.existsSync(filePath)) {
      console.log("Error: " + fileName + " does not exist.");
    } else {
      fs.unlinkSync(filePath);
      console.log("Deleted " + fileName);
    }
    break;
  }
  case "list": {
    const names = fs.readdirSync(filesFolder);
    for (const name of names) {
      const filePath = path.join(filesFolder, name);
      console.log("Full path: " + filePath);
      console.log("File name: " + path.basename(filePath));
      console.log("Extension: " + path.extname(filePath));
      console.log("Contents: " + fs.readFileSync(filePath, "utf8"));
      console.log("---");
    }
    break;
  }
  default:
    console.log("Unknown command. Use: create, read, update, delete, list");
}