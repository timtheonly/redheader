const archiver = require("archiver");
const fs = require("fs");
const path = require("path")

if (!fs.existsSync(path.join(__dirname, "dist"))) {
  console.log("run build first!!")
  process.exit(1)
}

const archive = new archiver.ZipArchive();
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, "dist", "manifest.json"), "utf-8"));
const output = fs.createWriteStream(path.join(__dirname, `redheader-${manifest.version}.zip`));

output.on("close", () => {
  console.log("created archive");
  console.log("total bytes: " + archive.pointer());
});

archive.on("warning", (err) => {
  if (err.code == "ENOENT") {
    console.log(err);
  } else {
    throw err;
  }
});

archive.on("error", (err) => {
  throw err;
});

archive.pipe(output);
archive.directory(path.join(__dirname, "dist"), false);
archive.finalize();
