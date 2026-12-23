function isImage(file) {
  return ["image/png", "image/jpeg", "image/webp"].includes(file.mimetype);
}
module.exports = { isImage };
