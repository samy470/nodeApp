const router = require('express').Router();
const userService = require('../service/userService');

router.post('/', (req, res) => {
  const { username, email, password } = req.body;

    if (!username || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
    }
    userService.addUser(res, { username, email, password });
    
  // Here you would typically add code to save the user to a database
  return res.status(201).json({ message: 'User created' });
});

module.exports = router;