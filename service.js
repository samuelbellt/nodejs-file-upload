const fs = require("fs");
function saveMeta(file) {
  return { name: file.originalname, size: file.size, path: file.path };
}
module.exports = { saveMeta };
