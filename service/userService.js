const fs = require('fs');
const path = require('path');
// const db = require('../db.json');
const dbPath = path.join(__dirname, '../db.json');

let users = [];

const addUser = (res, currentUser) => {
    let db ;
    fs.readFile(dbPath, 'utf8', (err, data) => {
        console.log("read file called ", data);
    if (err) {
      return res.json({ message: 'Error reading database' });
    }
    
    console.log("my data ", data);
    if (data) {
        db = data;

    }
    
    let userExists = false;
    if (db.users.find(u => u.email === currentUser.email)) {
        userExists= true;
    }

    if (userExists) {
      return res.status(409).json({ message: 'User already exists' });
    }
    db.users.push( currentUser );
    });
    fs.writeFile(dbPath, JSON.stringify(db, null, 2), err => {

      if (err) {
        return res.status(500).json({ message: 'Error saving user' });
      }
    });
}

module.exports = { addUser };