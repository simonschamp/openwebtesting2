const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "../packages/server");

fs.readdirSync(dir).forEach((file) => {
  if (file.startsWith("test-") && file.endsWith(".db")) {
    fs.unlinkSync(path.join(dir, file));
    console.log("Deleted:", file);
  }
});
