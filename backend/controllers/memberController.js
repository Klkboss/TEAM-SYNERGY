const Member = require('../models/Member');

// POST /api/members
exports.createMember = async (req, res) => {
  try {
    const { name, role, email, phone, description } = req.body;

    // Validate required fields
    if (!name || !role || !email) {
      return res.status(400).json({ message: 'Please provide name, role, and email' });
    }

    const newMember = new Member({
      name,
      role,
      email,
      phone,
      description,
      image: req.file ? req.file.filename : null
    });

    const savedMember = await newMember.save();
    return res.status(201).json({ 
      message: 'Member created successfully', 
      member: savedMember 
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// GET /api/members
exports.getAllMembers = async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    return res.status(200).json(members);
  } catch (error) {
    return res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// GET /api/members/:id
exports.getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    
    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }

    return res.status(200).json(member);
  } catch (error) {
    // Handle invalid ObjectId errors gracefully
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid Member ID' });
    }
    return res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
// DELETE /api/members/:id
exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }
    
    // Delete physical image file if exists
    if (member.image) {
      const fs = require('fs');
      const path = require('path');
      const imagePath = path.join(__dirname, '..', 'uploads', member.image);
      fs.unlink(imagePath, (err) => {
        if (err) console.error('Failed to delete image file physically:', err);
      });
    }

    await Member.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: 'Member completely deleted successfully' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid Member UUID' });
    }
    return res.status(500).json({ message: 'Server Deletion Error', error: error.message });
  }
};
