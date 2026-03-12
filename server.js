const express = require('express');
const path = require('path');
const app = express();
const PORT = 3458;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/tasks', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'tasks.html'));
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`EmployStar running at http://localhost:${PORT}`);
});
