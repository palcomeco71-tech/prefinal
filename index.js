const express = require('express');
const app = express();
const PORT = 3005;

app.get('/', (req, res) => {
  res.send('Server is running on port 3005');
});

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
