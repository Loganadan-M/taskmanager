const express= require("express");
const { registerUser, loginUser, getUserProfile, updateUserProfile } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const  router= express.Router();

//Auth Routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);

router.post("/upload-image", upload.single("image"), (req, res) => {
    const file = req.file;
    if (!file) {
        return res.status(400).json({ message: "No image uploaded" });
    };
    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${file.filename}`;

    res.status(200).json({ message: "Image uploaded successfully", imageUrl });
});

module.exports = router;