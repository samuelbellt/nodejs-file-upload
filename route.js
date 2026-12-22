const upload = require("./config");
app.post("/upload", upload.single("file"), (req, res) => {
  res.json({ filename: req.file.filename });
});
