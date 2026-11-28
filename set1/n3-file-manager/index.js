const fs = require("fs");
const path = require("path");

const filesFolder = path.join(__dirname, "files");
if (!fs.existsSync(filesFolder)) {
    fs.mkdirSync(filesFolder, { recursive: true });
}

const [command, fileName, ...contentParts] = process.argv.slice(2);
const safeName = fileName ? path.basename(fileName) : "";
const filePath = safeName ? path.join(filesFolder, safeName) : "";

function showHelp() {
    console.log("Commands:");
    console.log('node index.js create notes.txt "Hello"');
    console.log("node index.js read notes.txt");
    console.log('node index.js update notes.txt " More text"');
    console.log("node index.js delete notes.txt");
    console.log("node index.js list");
}

console.log("===== N3: FILE MANAGER WITH FS AND PATH =====");
console.log("Student: Lorren D. Rabe");
console.log("Section: IV-BSIT A");

try {
    switch (command) {
        case "create":
            if (!safeName || !contentParts.length) {
                throw new Error("Provide a filename and file content.");
            }
            fs.writeFileSync(filePath, contentParts.join(" "), "utf8");
            console.log(`File created: ${path.basename(filePath)}`);
            break;

        case "read":
            if (!safeName) throw new Error("Provide a filename.");
            if (!fs.existsSync(filePath)) throw new Error("File does not exist.");
            console.log("File Content:", fs.readFileSync(filePath, "utf8"));
            break;

        case "update":
            if (!safeName || !contentParts.length) {
                throw new Error("Provide a filename and text to append.");
            }
            if (!fs.existsSync(filePath)) throw new Error("File does not exist.");
            fs.appendFileSync(filePath, contentParts.join(" "), "utf8");
            console.log(`File updated: ${path.basename(filePath)}`);
            break;

        case "delete":
            if (!safeName) throw new Error("Provide a filename.");
            if (!fs.existsSync(filePath)) throw new Error("File does not exist.");
            fs.unlinkSync(filePath);
            console.log(`File deleted: ${path.basename(filePath)}`);
            break;

        case "list": {
            const names = fs.readdirSync(filesFolder);
            if (!names.length) {
                console.log("No files found.");
                break;
            }

            names.forEach(name => {
                const currentPath = path.join(filesFolder, name);
                if (fs.statSync(currentPath).isFile()) {
                    console.log("\nFull Path:", currentPath);
                    console.log("File Name:", path.basename(currentPath));
                    console.log("Extension:", path.extname(currentPath));
                    console.log("Contents:", fs.readFileSync(currentPath, "utf8"));
                }
            });
            break;
        }

        default:
            showHelp();
    }
} catch (error) {
    console.log("Error:", error.message);
    process.exitCode = 1;
}
