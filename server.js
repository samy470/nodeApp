const express = require('express');
const cors = require('cors');
const app = express();
const port = 6000;

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

app.use('/users', require('./controllers/userController'));


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});