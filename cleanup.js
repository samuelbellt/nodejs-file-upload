const fs = require("fs");
function deleteFile(path) {
  fs.unlink(path, (err) => {
    if (err) console.error("Delete failed:", err.message);
  });
}
module.exports = { deleteFile };
