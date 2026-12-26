const upload = require("./config");
app.post("/upload-many", upload.array("files", 5), (req, res) => {
  res.json({ files: req.files.map((f) => f.filename) });
});
