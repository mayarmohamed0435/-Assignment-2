// Q1....................................................//
function currentPath() {
    console.log({
        File: __filename,
        Dir: __dirname
    });
}
currentPath();
// Q2......................................................//
const path = require("path");

function getFileName(filePath) {
    return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));
// Q3....................................................//
const path = require("path");

function buildPath(obj) {
    return path.join(obj.dir, obj.name + obj.ext);
}
console.log(
    buildPath({
        dir: "/folder",
        name: "app",
        ext: ".js"
    })
);
// Q4....................................................//
const path = require("path");
function getExtension(filePath) {
    return path.extname(filePath);
}
console.log(getExtension("/docs/readme.md"));
// Q5....................................................//
const path = require("path");
function parseFile(filePath) {
    const file = path.parse(filePath);
    return {
        Name: file.name,
        Ext: file.ext
    };
}
console.log(parseFile("/home/app/main.js"));

// Q6....................................................//

const path = require("path");
function isAbsolutePath(filePath) {
    return path.isAbsolute(filePath);
}
console.log(isAbsolutePath("/home/user/file.txt"));
// Q7....................................................//
const path = require("path");
function joinSegments(...segments) {
    return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));
// Q8....................................................//
const path = require("path");
function resolvePath(relativePath) {
    return path.resolve(relativePath);
}
console.log(resolvePath("./index.js"));
// Q9....................................................//
const path = require("path");
function joinTwoPaths(path1, path2) {
    return path.join(path1, path2);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
// Q10....................................................//
const fs = require("fs");
const path = require("path");
function deleteFile(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) {
            console.log(err.message);
            return;
        }
        console.log(`${path.basename(filePath)} is deleted.`);
    });
}
deleteFile("/path/to/file.txt");
// Q11....................................................//
const fs = require("fs");
function createFolder(folderName) {
    try {
        fs.mkdirSync(folderName);
        console.log("Success");
    } catch (err) {
        console.log(err.message);
    }
}
createFolder("NewFolder");
// Q12....................................................//
const EventEmitter = require("events");
const emitter = new EventEmitter();
emitter.on("start", () => {
    console.log("Welcome event triggered!");
});
emitter.emit("start");
// Q13....................................................//
const EventEmitter = require("events");
const emitter = new EventEmitter();
emitter.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});
emitter.emit("login", "Ahmed");
// Q14....................................................//
const fs = require("fs");
function readFile(filePath) {
    try {
        const data = fs.readFileSync(filePath, "utf8");
        console.log("The file content =>", data);
    } catch (err) {
        console.log(err.message);
    }
}
readFile("./notes.txt");
// Q15....................................................//
const fs = require("fs");
function writeFileAsync(filePath, content) {
    fs.writeFile(filePath, content, (err) => {
        if (err) {
            console.log(err.message);
            return;
        }
        console.log("File saved successfully.");
    });
}
writeFileAsync("./async.txt", "Async save");
// Q16....................................................//
const fs = require("fs");
function checkExists(path) {
    return fs.existsSync(path);
}
console.log(checkExists("./notes.txt"));
// Q17....................................................//
const os = require("os");
function getSystemInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}
console.log(getSystemInfo());
//-------------------------------------------------------//