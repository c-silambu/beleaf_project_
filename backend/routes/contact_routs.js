const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact_modal');



router.post('/submit', async (req, res) => {
  console.log("Data coming from frontend:", req.body); 
  try {
    const newContact = new Contact(req.body);
    await newContact.save();
    res.status(201).json({ message: "Success" });
  } catch (err) {
    console.error("error", err.message); 
    res.status(500).json({ error: err.message });
  }
});


router.get('/messages', async (req, res) => {
  try {
    const messages = await Contact.find().sort({ date: -1 });
    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.delete('/delete/:id', async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Message deleted!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;