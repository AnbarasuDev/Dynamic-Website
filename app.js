const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    <h1>My Dynamic Website 🚀</h1>
    <p>Current Time: ${new Date()}</p>
    <p>Version: 1</p>
  `);
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running");
});
