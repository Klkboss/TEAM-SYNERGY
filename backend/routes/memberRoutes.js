const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { createMember, getAllMembers, getMemberById, deleteMember } = require('../controllers/memberController');

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

// File filter to accept only images
const fileFilter = (req, file, cb) => {
  const allowedFileTypes = /jpeg|jpg|png/;
  const extname = allowedFileTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedFileTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only image files are allowed! (jpg, jpeg, png)'), false);
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter
});

// Post a new member. Using a wrapper for `upload.single` to handle multer errors natively
router.post('/', (req, res, next) => {
  const uploadSingle = upload.single('image');
  uploadSingle(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }
    next();
  });
}, createMember);

router.get('/', getAllMembers);
router.get('/:id', getMemberById);
router.delete('/:id', deleteMember);

module.exports = router;
