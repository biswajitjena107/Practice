const express = require('express');
const app = express();
const port = 5000;

// This line allows our server to understand the JSON data 
// sent from the React form
app.use(express.json());

app.post('/save-user', (req, res) => {
    // This is where the magic happens!
    console.log(req.body); // req.body contains the user data
    res.send("Data received!");
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});